def generate_summary(blocks: list, label_breakdown: dict) -> str:
    if not blocks:
        return "No blocks available for analysis."
    nums = [int(b.get("number", 0)) for b in blocks]
    start_num, end_num = min(nums), max(nums)
    timestamps = [int(b.get("timestamp", 0)) for b in blocks]
    duration = max(timestamps) - min(timestamps) if len(timestamps) > 1 else 0
    total = sum(label_breakdown.values())
    spam = label_breakdown.get("spam", 0)
    spam_pct = round(spam / total * 100) if total else 0
    gas_prices = []
    for b in blocks:
        for tx in b.get("transactions", []):
            gp = tx.get("gasPrice")
            if gp:
                gas_prices.append(int(gp) / 1e9)
    avg_gas = round(sum(gas_prices) / len(gas_prices), 2) if gas_prices else 0
    return (
        f"Blocks {start_num}-{end_num} processed {total} transactions over {duration} seconds. "
        f"Spam accounted for {spam_pct}% of activity with {label_breakdown.get('whale', 0)} whale moves detected. "
        f"Average gas price was {avg_gas} gwei."
    )
