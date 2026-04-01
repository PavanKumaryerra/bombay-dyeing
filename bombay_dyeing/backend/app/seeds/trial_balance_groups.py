from app.database import SessionLocal
from app.models.master.trial_balance_group import TrialBalanceGroup

GROUPS = [
    {"group_name": "BANK BALANCE",          "group_type": "Credit"},
    {"group_name": "CAPITAL A/C",           "group_type": "Bank"},
    {"group_name": "CASH",                  "group_type": "Liability"},
    {"group_name": "CLOSING STOCK",         "group_type": "Asset"},
    {"group_name": "DEPOSITS",              "group_type": "Asset"},
    {"group_name": "DISCOUNT ALLOWED",      "group_type": "Asset"},
    {"group_name": "DISCOUNT RECEIVED",     "group_type": "Debit"},
    {"group_name": "DRAWINGS",              "group_type": "Credit"},
    {"group_name": "DUTIES AND TAXES",      "group_type": "Debit"},
    {"group_name": "EMD",                   "group_type": "Liability"},
    {"group_name": "EXPENSES",              "group_type": "Asset"},
    {"group_name": "EXPENSES PAYABLE A/C",  "group_type": "Debit"},
    {"group_name": "FIXED ASSETS",          "group_type": "Liability"},
    {"group_name": "FREIGHT & TRANSPORT",   "group_type": "Asset"},
    {"group_name": "INTEREST RECEIVED",     "group_type": "Debit"},
    {"group_name": "INVESTMENTS",           "group_type": "Credit"},
    {"group_name": "LOANS & ADVANCES",      "group_type": "Asset"},
    {"group_name": "MISCELLANEOUS EXPENSES","group_type": "Asset"},
    {"group_name": "OPENING STOCK",         "group_type": "Debit"},
    {"group_name": "OTHER INCOME",          "group_type": "Debit"},
    {"group_name": "PROVISIONS",            "group_type": "Credit"},
    {"group_name": "PURCHASES",             "group_type": "Credit"},
    {"group_name": "SALES",                 "group_type": "Debit"},
    {"group_name": "SECURED DEPOSITS",      "group_type": "Credit"},
    {"group_name": "SECURED LOANS",         "group_type": "Asset"},
    {"group_name": "STAFF ADVANCES",        "group_type": "Liability"},
    {"group_name": "STOCK",                 "group_type": "Asset"},
    {"group_name": "SUNDRY CREDITORS",      "group_type": "Asset"},
    {"group_name": "SUNDRY DEBTORS",        "group_type": "Liability"},
    {"group_name": "TAXES & LICENCES",      "group_type": "Asset"},
]


def seed():
    db = SessionLocal()
    count = 0
    for g in GROUPS:
        existing = db.query(TrialBalanceGroup).filter(
            TrialBalanceGroup.group_name == g["group_name"]
        ).first()
        if not existing:
            db.add(TrialBalanceGroup(**g))
            count += 1
    db.commit()
    db.close()
    print(f"Seeded {count} trial balance groups")


if __name__ == "__main__":
    seed()
