from sqlalchemy import Column, Integer, String, Float, Date, ForeignKey
from sqlalchemy.orm import relationship
from app.db.database import Base

class Cruise(Base):
    __tablename__ = "cruises"
    
    id = Column(Integer, primary_key=True, index=True)
    cruise_line = Column(String, index=True)
    ship = Column(String)
    destination = Column(String)
    nights = Column(Integer)
    adult_fare = Column(Float)
    capacity_left = Column(Integer)

    bookings = relationship("Booking", back_populates="cruise")


class Customer(Base):
    __tablename__ = "customers"
    
    id = Column(Integer, primary_key=True, index=True)
    first_name = Column(String)
    last_name = Column(String)
    email = Column(String, unique=True, index=True)

    bookings = relationship("Booking", back_populates="customer")


class PromoCode(Base):
    __tablename__ = "promo_codes"
    
    code = Column(String, primary_key=True, index=True)
    discount_type = Column(String)  # 'percentage' or 'fixed'
    value = Column(Float)
    valid_from = Column(Date)
    valid_to = Column(Date)
    max_uses = Column(Integer)
    current_uses = Column(Integer, default=0)
    max_uses_per_customer = Column(Integer)
    min_spend = Column(Float, nullable=True)


class Booking(Base):
    __tablename__ = "bookings"
    
    id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(Integer, ForeignKey("customers.id"))
    cruise_id = Column(Integer, ForeignKey("cruises.id"))
    promo_code = Column(String, ForeignKey("promo_codes.code"), nullable=True)
    
    # Storing exact prices at checkout to preserve historical accuracy
    total_amount = Column(Float)
    tax_amount = Column(Float)
    booking_date = Column(Date)

    customer = relationship("Customer", back_populates="bookings")
    cruise = relationship("Cruise", back_populates="bookings")
    passengers = relationship("BookingPassenger", back_populates="booking")


class BookingPassenger(Base):
    __tablename__ = "booking_passengers"
    
    id = Column(Integer, primary_key=True, index=True)
    booking_id = Column(Integer, ForeignKey("bookings.id"))
    age = Column(Integer)
    fare_charged = Column(Float)  # Fare charged based on age tier at checkout

    booking = relationship("Booking", back_populates="passengers")