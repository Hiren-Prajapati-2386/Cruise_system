# Odysseus Solutions - Cruise Booking System

A comprehensive, full-stack Cruise Booking System built as part of the Odysseus Solutions Technical Assessment.

## Application Screenshots

<table>
  <tr>
    <td><img src="public/Screenshot%202026-08-18%20195017.png" alt="Cruise Dashboard View 1"/></td>
    <td><img src="public/Screenshot%202026-08-18%20195029.png" alt="Cruise Dashboard View 2"/></td>
  </tr>
  <tr>
    <td><img src="public/Screenshot%202026-08-18%20195120.png" alt="Booking Configuration Form"/></td>
    <td><img src="public/Screenshot%202026-08-18%20195130.png" alt="Checkout Confirmation"/></td>
  </tr>
</table>


## Project Architecture & Tech Stack

This project uses a decoupled Client-Server architecture:

### Backend
- **Framework:** FastAPI (Python 3.12+)
- **Database:** PostgreSQL
- **ORM:** SQLAlchemy with Alembic for migrations
- **Data Validation:** Pydantic

*Architectural highlights:* The backend separates routing concerns (`app/api/routes`) from complex business logic. A dedicated, stateless `pricing_engine.py` service handles all the intricate mathematical rules (child fare brackets, group discounts, promo code logic). Database models are designed to be historically immutable; actual prices charged at the time of checkout are explicitly saved to the database, ensuring financial records are preserved even if base prices change in the future.

### Frontend
- **Framework:** React + Vite
- **Styling:** Tailwind CSS v4
- **Architecture:** Component-based UI with a clean, professional white aesthetic.

*Architectural highlights:* The frontend fetches live pricing data dynamically from a dedicated `/api/bookings/price` endpoint before any data is committed to the database. This guarantees the price shown to the user is exactly the price they will be charged.

---

## Getting Started

### 1. Database Setup
1. Ensure PostgreSQL is installed and running on your machine.
2. Create a database named `cruise_booking_db`.

### 2. Backend Setup
1. Navigate to the `backend` folder: `cd backend`
2. Activate your virtual environment: `.\venv\Scripts\Activate` (Windows)
3. Ensure your `.env` file contains your database connection string:
   `DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/cruise_booking_db`
4. Run migrations to create the tables:
   `alembic upgrade head`
5. Seed the database with the required assessment data:
   `python -m app.seed`
6. Start the FastAPI server:
   `uvicorn app.main:app --reload`
   *The backend will run on http://127.0.0.1:8000*

### 3. Frontend Setup
1. Open a new terminal and navigate to the `frontend` folder: `cd frontend`
2. Install dependencies:
   `npm install`
3. Start the Vite development server:
   `npm run dev`
   *The frontend will run on http://localhost:5173*

---

## Required Documentation
As per Section 3 of the brief, the following documents are included in the root directory:
1. `BusinessRequirements.md`: My understanding of the brief, assumptions, and gaps.
2. `TechnicalApproach.md`: The data model, architecture, and stretch goal planning.
3. `UnitTestCases.md`: Positive, negative, and boundary test scenarios.

## Running Tests
To execute the automated Pytest suite (which runs against an isolated SQLite memory database to avoid polluting the Postgres DB):
```bash
cd backend
python -m pytest -v
```
