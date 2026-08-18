from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import date
from app.db.database import get_db
from app.models import models
from app.schemas import schemas
from app.services.pricing_engine import (
    calculate_fares, 
    apply_group_discount, 
    validate_and_apply_promo, 
    calculate_optional_services
)

router = APIRouter()

@router.post("/", response_model=schemas.BookingResponse)
def create_booking(booking_data: schemas.BookingCreate, db: Session = Depends(get_db)):
    num_passengers = len(booking_data.passengers)

    # 1. Fetch Cruise and verify capacity
    cruise = db.query(models.Cruise).filter(models.Cruise.id == booking_data.cruise_id).first()
    if not cruise:
        raise HTTPException(status_code=404, detail="Cruise not found")
    if num_passengers > cruise.capacity_left:
        raise HTTPException(status_code=400, detail=f"Cannot book. Only {cruise.capacity_left} seats remaining.")

    # 2. Calculate Base Fares
    total_base_fare, passenger_breakdown = calculate_fares(booking_data.passengers, cruise.adult_fare)

    # 3. Apply Group Discount (applies to cruise fare only)
    discounted_fare = apply_group_discount(total_base_fare, num_passengers)

    # 4. Handle Promotional Code
    promo_db = None
    if booking_data.promo_code:
        promo_db = db.query(models.PromoCode).filter(models.PromoCode.code == booking_data.promo_code).first()
        if not promo_db:
            raise HTTPException(status_code=404, detail="Promotional code not found")
        
        # Calculate how many times this specific customer used this code
        past_uses = db.query(models.Booking).filter(
            models.Booking.customer_id == booking_data.customer_id,
            models.Booking.promo_code == booking_data.promo_code
        ).count()
        
        discounted_fare = validate_and_apply_promo(discounted_fare, promo_db, past_uses)

    # 5. Add Optional Services
    services_total = calculate_optional_services(
        num_passengers=num_passengers,
        nights=cruise.nights,
        wants_insurance=booking_data.wants_insurance,
        wants_wifi=booking_data.wants_wifi,
        wants_excursion=booking_data.wants_excursion
    )

    # 6. Apply Tax (12% to the final subtotal)
    subtotal = discounted_fare + services_total
    tax_amount = subtotal * 0.12
    final_total = subtotal + tax_amount

    # 7. Database Transaction (Save everything)
    new_booking = models.Booking(
        customer_id=booking_data.customer_id,
        cruise_id=cruise.id,
        promo_code=booking_data.promo_code if promo_db else None,
        total_amount=final_total,
        tax_amount=tax_amount,
        booking_date=date.today()
    )
    db.add(new_booking)
    db.flush() # Flushes to get the new_booking.id without committing yet

    # Save historical passenger prices
    for p_data in passenger_breakdown:
        new_pax = models.BookingPassenger(
            booking_id=new_booking.id,
            age=p_data["age"],
            fare_charged=p_data["fare_charged"]
        )
        db.add(new_pax)

    # Update capacities and usages
    cruise.capacity_left -= num_passengers
    if promo_db:
        promo_db.current_uses += 1

    db.commit()
    db.refresh(new_booking)

    return new_booking

@router.post("/price", response_model=schemas.PriceResponse)
def get_price_breakdown(booking_data: schemas.BookingPriceRequest, db: Session = Depends(get_db)):
    num_passengers = len(booking_data.passengers)

    cruise = db.query(models.Cruise).filter(models.Cruise.id == booking_data.cruise_id).first()
    if not cruise:
        raise HTTPException(status_code=404, detail="Cruise not found")
    if num_passengers > cruise.capacity_left:
        raise HTTPException(status_code=400, detail=f"Cannot book. Only {cruise.capacity_left} seats remaining.")

    total_base_fare, passenger_breakdown = calculate_fares(booking_data.passengers, cruise.adult_fare)
    discounted_fare = apply_group_discount(total_base_fare, num_passengers)
    discount_from_group = total_base_fare - discounted_fare

    promo_db = None
    promo_discount = 0.0
    if booking_data.promo_code:
        promo_db = db.query(models.PromoCode).filter(models.PromoCode.code == booking_data.promo_code).first()
        if not promo_db:
            raise HTTPException(status_code=404, detail="Promotional code not found")
        
        past_uses = 0
        if booking_data.customer_id:
            past_uses = db.query(models.Booking).filter(
                models.Booking.customer_id == booking_data.customer_id,
                models.Booking.promo_code == booking_data.promo_code
            ).count()
        
        final_discounted_fare = validate_and_apply_promo(discounted_fare, promo_db, past_uses)
        promo_discount = discounted_fare - final_discounted_fare
        discounted_fare = final_discounted_fare

    services_total = calculate_optional_services(
        num_passengers=num_passengers,
        nights=cruise.nights,
        wants_insurance=booking_data.wants_insurance,
        wants_wifi=booking_data.wants_wifi,
        wants_excursion=booking_data.wants_excursion
    )

    subtotal = discounted_fare + services_total
    tax_amount = subtotal * 0.12
    final_total = subtotal + tax_amount

    return {
        "base_fare_total": total_base_fare,
        "discount_amount": discount_from_group + promo_discount,
        "services_total": services_total,
        "subtotal": subtotal,
        "tax_amount": tax_amount,
        "final_total": final_total,
        "passenger_breakdown": passenger_breakdown
    }