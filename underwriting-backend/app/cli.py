import argparse

from app.bots.system_a import SystemAScraper
from app.db.session import SessionLocal
from app.services.db_seed import seed_database
from app.services.task_import import import_system_a_records


def seed() -> None:
    with SessionLocal() as db:
        seed_database(db)
    print("Database seeded")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("command", choices=["seed", "bot1"], nargs="?", default="seed")
    parser.add_argument("--from-date", dest="from_date")
    parser.add_argument("--to-date", dest="to_date")
    args = parser.parse_args()

    if args.command == "seed":
        seed()
    elif args.command == "bot1":
        records = SystemAScraper().fetch_risk_notes(
            from_date=args.from_date,
            to_date=args.to_date,
        )
        with SessionLocal() as db:
            imported = import_system_a_records(db, records)
        print(f"Bot 1 imported {imported} records")
