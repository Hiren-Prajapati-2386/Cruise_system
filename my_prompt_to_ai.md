# Project Prompt History: Cruise Booking System API

---

## Phase 1: Architecture & System Design
**Directive:** 
Review the provided technical assessment documents for a Cruise Booking System. Generate a comprehensive architecture and design document outlining the optimal technology stack, database entity-relationship model, and core pricing logic equations. Ensure the design satisfies all functional requirements, including historical price immutability and strict capacity constraints, using Python for the backend and a React-based framework for the frontend.

## Phase 2: Environment & Database Initialization
**Directive:** 
Provide the terminal commands and setup instructions to initialize a Python virtual environment and install necessary backend dependencies (FastAPI, Uvicorn, SQLAlchemy, Psycopg2, and Pydantic). Following the setup, provide the Python code to establish a secure PostgreSQL database connection using environment variables and SQLAlchemy.

## Phase 3: Data Modeling & Schema Validation
**Directive:** 
Adhering to a modular backend directory structure (e.g., `app/models/`, `app/schemas/`), translate the proposed Entity-Relationship diagram into SQLAlchemy ORM models. Ensure foreign key relationships are explicitly defined to track cruises, customers, promo codes, and immutable booking records. Concurrently, define the corresponding Pydantic schemas required for API request validation and response formatting.

## Phase 4: Database Migrations
**Directive:** 
Outline the procedural steps to initialize and configure Alembic for automatic database migrations. Provide the necessary configuration modifications within the `env.py` file to link Alembic with the SQLAlchemy metadata and environment variables. Include the terminal commands to auto-generate the initial migration script and apply the schema to the PostgreSQL database. Set up the root FastAPI application entry point in `main.py`.

## Phase 5: Business Logic & API Endpoints
**Directive:** 
Implement the core pricing engine logic as an isolated service module to calculate complex fares based on passenger age tiers, group sizes, optional services, promotional codes, and tax rates as defined in the business rules. Following this, develop the FastAPI route handlers (`GET /api/cruises` and `POST /api/bookings`). The booking endpoint must enforce database transaction integrity, validate capacities, process the pricing engine calculations, and safely commit the historical data.

## Phase 6: Database Seeding
**Directive:** 
Develop a Python seeding script (`seed.py`) to populate the PostgreSQL database with the initial cruise inventory and promotional code data provided in Section 6 of the assessment brief. Ensure the script includes conditional checks to prevent duplicate data insertion upon multiple executions and includes placeholder customer records for immediate API testing.

## Phase 7: Automated Unit Testing
**Directive:** 
Establish a comprehensive Pytest suite utilizing a localized SQLite database and the FastAPI `TestClient` to ensure testing isolation. Write unit tests to verify the database connection, validate the retrieval of cruise inventory, and thoroughly test the booking endpoint. The booking tests must assert the accuracy of the pricing engine's calculated totals (taxes, discounts, and historical passenger fares) and include negative test cases for boundary conditions, such as exceeding maximum cruise capacity.