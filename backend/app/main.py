from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Initialize the FastAPI app
app = FastAPI(
    title="Cruise Booking System API",
    description="Backend for the Odysseus Solutions Technical Assessment",
    version="1.0.0"
)

# Setup CORS so your React frontend can talk to this backend
origins = [
    "http://localhost:3000", # Default React/Next.js port
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# A simple root check
@app.get("/")
def read_root():
    return {"message": "Cruise Booking API is running successfully!"}