from app.database import SessionLocal
from app.models.master.ledger_account import LedgerAccount
from app.models.master.trial_balance_group import TrialBalanceGroup

ACCOUNTS = [
    {"account_name": "CASH IN HAND",           "group_name": "CASH"},
    {"account_name": "SBI CURRENT A/C",        "group_name": "BANK BALANCE"},
    {"account_name": "HDFC CURRENT A/C",       "group_name": "BANK BALANCE"},
    {"account_name": "ICICI SAVINGS A/C",      "group_name": "BANK BALANCE"},
    {"account_name": "CAPITAL A/C",            "group_name": "CAPITAL A/C"},
    {"account_name": "RENT EXPENSE",           "group_name": "EXPENSES"},
    {"account_name": "SALARY EXPENSE",         "group_name": "EXPENSES"},
    {"account_name": "ELECTRICITY EXPENSE",    "group_name": "EXPENSES"},
    {"account_name": "TELEPHONE EXPENSE",      "group_name": "EXPENSES"},
    {"account_name": "STATIONERY EXPENSE",     "group_name": "MISCELLANEOUS EXPENSES"},
    {"account_name": "SALES A/C",              "group_name": "SALES"},
    {"account_name": "PURCHASE A/C",           "group_name": "PURCHASES"},
    {"account_name": "CGST INPUT",             "group_name": "DUTIES AND TAXES"},
    {"account_name": "SGST INPUT",             "group_name": "DUTIES AND TAXES"},
    {"account_name": "CGST OUTPUT",            "group_name": "DUTIES AND TAXES"},
    {"account_name": "SGST OUTPUT",            "group_name": "DUTIES AND TAXES"},
    {"account_name": "DISCOUNT ALLOWED A/C",   "group_name": "DISCOUNT ALLOWED"},
    {"account_name": "DISCOUNT RECEIVED A/C",  "group_name": "DISCOUNT RECEIVED"},
    {"account_name": "SCHEME COLLECTION A/C",  "group_name": "SUNDRY CREDITORS"},
    {"account_name": "SCHEME GIFT A/C",        "group_name": "EXPENSES"},
]


def seed():
    db = SessionLocal()
    count = 0

    # Build group name -> id map
    groups = db.query(TrialBalanceGroup).filter(
        TrialBalanceGroup.is_deleted == False
    ).all()
    group_map = {g.group_name: g.id for g in groups}

    for a in ACCOUNTS:
        existing = db.query(LedgerAccount).filter(
            LedgerAccount.account_name == a["account_name"]
        ).first()
        if not existing:
            group_id = group_map.get(a["group_name"])
            db.add(LedgerAccount(
                account_name=a["account_name"],
                trial_balance_group_id=group_id
            ))
            count += 1

    db.commit()
    db.close()
    print(f"Seeded {count} ledger accounts")


if __name__ == "__main__":
    seed()
