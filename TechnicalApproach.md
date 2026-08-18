# Technical Approach

## Architecture & Technology Stack
The system follows a modern, decoupled client-server architecture.

**Backend:**
- **FastAPI (Python):** Chosen for its extreme performance, built-in asynchronous support, and automatic OpenAPI documentation generation (which is excellent for frontend integration).
- **SQLAlchemy (ORM) & Alembic:** Chosen for robust database modeling, transaction safety, and automatic schema migrations. 
- **PostgreSQL:** A highly reliable relational database perfectly suited for financial transactions and strict foreign key constraints.
- **Pydantic:** Used for strict request/response data validation.

**Frontend:**
- **React & Vite:** Chosen for lightning-fast module replacement during development and a highly component-driven UI architecture.
- **Tailwind CSS:** Used for professional, rapid, utility-first styling to ensure a clean aesthetic without the overhead of heavy CSS frameworks.

## Data Model & Reasoning
To satisfy the requirement that "Amount charged for any booking must be fully reconstructable from stored data at any point in the future," the data model is structured as follows:

1. `Cruise`: Stores the current master data (`adult_fare`, `capacity_left`).
2. `PromoCode`: Stores valid codes, usages, and limits.
3. `Customer`: Stores customer details.
4. `Booking`: Links a Customer to a Cruise. **Crucially, it stores `total_amount` and `tax_amount` as snapshots at the exact time of checkout.**
5. `BookingPassenger`: Links individual passengers to a `Booking`. **It stores `age` and `fare_charged` at the exact time of checkout.**

*Reasoning:* If a cruise's `adult_fare` changes in the `Cruise` table next month, previous bookings remain intact and historically accurate because the *actual* amount charged was snapshotted into `Booking` and `BookingPassenger`.

## Core Logic Separation
All complex pricing logic (calculating child percentages, group discounts, promo validations) is decoupled from the API routers and placed in a pure service layer (`app/services/pricing_engine.py`). 
*Reasoning:* This makes the logic incredibly easy to unit test without requiring a database connection, and it allows the frontend to hit a `/price` endpoint to preview costs using the exact same logic that processes the final checkout.

## Future / Stretch Goals Implementation
If time permitted to implement the stretch goals:
* **Admin Capability:** I would create a React Admin Dashboard interacting with `PUT/POST /api/cruises` and `/api/promocodes` endpoints to modify data without touching the DB directly.
* **Roles & Auth:** I would implement JWT (JSON Web Tokens) via FastAPI's `OAuth2PasswordBearer`. The token payload would contain a `role` claim (`Admin`, `Agent`, `Customer`). Endpoints would use FastAPI `Depends()` to check role authorizations before executing logic.
* **Rate Limiting:** I would use Redis and the `slowapi` library to throttle requests to the checkout and pricing endpoints to prevent brute-force attacks on promo codes.
