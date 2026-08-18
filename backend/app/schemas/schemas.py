from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import date

# --- CRUISE SCHEMAS ---
class CruiseBase(BaseModel):
    cruise_line: str
    ship: str
    destination: str
    nights: int
    adult_fare: float
    capacity_left: int

class CruiseResponse(CruiseBase):
    id: int
    class Config:
        orm_mode = True

# --- CUSTOMER SCHEMAS ---
class CustomerBase(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr

class CustomerResponse(CustomerBase):
    id: int
    class Config:
        orm_mode = True

# --- BOOKING PASSENGER SCHEMAS ---
class PassengerCreate(BaseModel):
    age: int

class PassengerResponse(BaseModel):
    id: int
    age: int
    fare_charged: float
    class Config:
        orm_mode = True

# --- BOOKING SCHEMAS ---
class BookingCreate(BaseModel):
    customer_id: int
    cruise_id: int
    promo_code: Optional[str] = None
    passengers: List[PassengerCreate]
    wants_insurance: bool = False
    wants_wifi: bool = False
    wants_excursion: bool = False

class BookingResponse(BaseModel):
    id: int
    customer_id: int
    cruise_id: int
    promo_code: Optional[str]
    total_amount: float
    tax_amount: float
    booking_date: date
    passengers: List[PassengerResponse]
    
    class Config:
        orm_mode = True