from datetime import date
from app.db.database import SessionLocal
from app.models import models

def seed_database():
    db = SessionLocal()
    
    try:
        # Check if we already have data to prevent duplicate seeding
        if db.query(models.Cruise).first():
            print("Database is already seeded. Skipping...")
            return

        print("Seeding database with Odysseus assessment data...")

        # 1. Add Dummy Customers (Needed to test bookings)
        customers = [
            models.Customer(first_name="Alice", last_name="Johnson", email="alice@example.com"),
            models.Customer(first_name="Bob", last_name="Smith", email="bob@example.com")
        ]
        db.add_all(customers)

        # 2. Add Cruise Seed Data (From Section 6.2)
        cruises = [
            models.Cruise(cruise_line="Royal Caribbean", ship="Wonder of the Seas", destination="Caribbean", nights=7, adult_fare=1200.0, capacity_left=12),
            models.Cruise(cruise_line="Celebrity Cruises", ship="Celebrity Beyond", destination="Mediterranean", nights=10, adult_fare=1850.0, capacity_left=4),
            models.Cruise(cruise_line="Norwegian Cruise Line", ship="Norwegian Prima", destination="Alaska", nights=5, adult_fare=950.0, capacity_left=20),
            models.Cruise(cruise_line="Princess Cruises", ship="Sky Princess", destination="Northern Europe", nights=12, adult_fare=2100.0, capacity_left=2),
            models.Cruise(cruise_line="MSC Cruises", ship="MSC Seascape", destination="Bahamas", nights=4, adult_fare=700.0, capacity_left=0)
        ]
        db.add_all(cruises)

        # 3. Add Promotional Code Seed Data (From Section 6.3)
        promo_codes = [
            models.PromoCode(
                code="SUMMER10", discount_type="percentage", value=10.0, 
                valid_from=date(2026, 6, 1), valid_to=date(2026, 8, 31), 
                max_uses=100, max_uses_per_customer=1, min_spend=1000.0
            ),
            models.PromoCode(
                code="FIRST150", discount_type="fixed", value=150.0, 
                valid_from=date(2026, 1, 1), valid_to=date(2026, 12, 31), 
                max_uses=500, max_uses_per_customer=1, min_spend=2000.0
            ),
            models.PromoCode(
                code="CREW25", discount_type="percentage", value=25.0, 
                valid_from=date(2026, 1, 1), valid_to=date(2026, 12, 31), 
                max_uses=3, max_uses_per_customer=3, min_spend=None
            ),
            models.PromoCode(
                code="WINTER5", discount_type="percentage", value=5.0, 
                valid_from=date(2025, 1, 1), valid_to=date(2025, 3, 31), 
                max_uses=1000, max_uses_per_customer=5, min_spend=None
            )
        ]
        db.add_all(promo_codes)

        # Commit the transaction to save to PostgreSQL
        db.commit()
        print("Successfully seeded the database!")

    except Exception as e:
        print(f"An error occurred during seeding: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()