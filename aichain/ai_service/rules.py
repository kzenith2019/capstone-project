# Rules are advisory-only: they define the system's classification policy
# but are not currently applied to override ML predictions.
# The /classify endpoint returns rule_triggered=None; rules are surfaced
# via /rules for frontend display only.
RULES = [
    {
        "id": "rule_001",
        "name": "High Gas Spam Filter",
        "description": "Transactions with gasPrice > 500 gwei are auto-labeled spam",
        "active": True,
        "threshold": 500,
    },
    {
        "id": "rule_002",
        "name": "Whale Detection",
        "description": "Transactions transferring more than 10 ETH are flagged as whale",
        "active": True,
        "threshold": 10,
    },
    {
        "id": "rule_003",
        "name": "Contract Creation Guard",
        "description": "Transactions with null 'to' field and large input are classified as contract",
        "active": True,
        "threshold": 100,
    },
]

def get_rules() -> list:
    return RULES

def get_rule_by_id(rule_id: str) -> dict | None:
    return next((r for r in RULES if r["id"] == rule_id), None)
