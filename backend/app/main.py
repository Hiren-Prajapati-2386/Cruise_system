from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import cruises, bookings

app = FastAPI(
    title="Cruise Booking System API",
    description="Backend for the Odysseus Solutions Technical Assessment",
    version="1.0.0"
)

origins = [
    "http://localhost:3000", 
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Include Routers Here ---
app.include_router(cruises.router, prefix="/api/cruises", tags=["Cruises"])
app.include_router(bookings.router, prefix="/api/bookings", tags=["Bookings"])

@app.get("/")
def read_root():
    return {"message": "Cruise Booking API is running successfully!"}