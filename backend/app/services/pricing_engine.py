from datetime import date
from typing import List, Optional, Tuple, Dict
from fastapi import HTTPException
from app.models.models import Cruise, PromoCode
from app.schemas.schemas import PassengerCreate

def calculate_fares(passengers: List[PassengerCreate], base_fare: float) -> Tuple[float, List[Dict]]:
    total_base_fare = 0.0
    passenger_breakdown = []
    adult_count = 0

    for pax in passengers:
        fare = 0.0
        if pax.age >= 18:
            fare = base_fare
            adult_count += 1
        elif 12 <= pax.age <= 17:
            fare = base_fare * 0.75
        elif 5 <= pax.age <= 11:
            fare = base_fare * 0.50
        elif 0 <= pax.age <= 4:
            fare = 0.0
        
        total_base_fare += fare
        passenger_breakdown.append({"age": pax.age, "fare_charged": fare})

    if adult_count < 1:
        raise HTTPException(status_code=400, detail="At least one adult is required per booking.")
    if len(passengers) > 6:
        raise HTTPException(status_code=400, detail="Maximum 6 passengers allowed per booking.")

    return total_base_fare, passenger_breakdown

def apply_group_discount(total_base_fare: float, num_passengers: int) -> float:
    discount_rate = 0.0
    if 3 <= num_passengers <= 4:
        discount_rate = 0.05
    elif 5 <= num_passengers <= 6:
        discount_rate = 0.10
    
    return total_base_fare * (1 - discount_rate)

def validate_and_apply_promo(
    fare: float, 
    promo: Optional[PromoCode], 
    customer_past_uses: int
) -> float:
    if not promo:
        return fare

    today = date.today()
    
    if not (promo.valid_from <= today <= promo.valid_to):
        raise HTTPException(status_code=400, detail="Promotional code is expired or not yet valid.")
    
    if promo.current_uses >= promo.max_uses:
        raise HTTPException(status_code=400, detail="Promotional code has reached its maximum usage limit.")
        
    if customer_past_uses >= promo.max_uses_per_customer:
        raise HTTPException(status_code=400, detail="You have exceeded the usage limit for this promotional code.")
        
    if promo.min_spend and fare < promo.min_spend:
        raise HTTPException(status_code=400, detail=f"Minimum spend of ${promo.min_spend} not met for this promo code.")

    discounted_fare = fare
    if promo.discount_type == "percentage":
        discounted_fare -= (fare * (promo.value / 100))
    elif promo.discount_type == "fixed":
        discounted_fare -= promo.value

    return max(0.0, discounted_fare)

def calculate_optional_services(
    num_passengers: int, 
    nights: int, 
    wants_insurance: bool, 
    wants_wifi: bool, 
    wants_excursion: bool
) -> float:
    total_services = 0.0
    if wants_insurance:
        total_services += (80.0 * num_passengers)
    if wants_wifi:
        total_services += (15.0 * num_passengers * nights)
    if wants_excursion:
        total_services += (120.0 * num_passengers)
    
    return total_services