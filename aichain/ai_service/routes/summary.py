from fastapi import APIRouter, HTTPException
from web3_client import GethClient, GethNotReachableError
from summarizer import generate_summary

router = APIRouter()
_client = GethClient()

@router.get("/summary")
async def summary():
    from main import classifier
    from features import extract_features

    try:
        blocks = _client.get_latest_blocks(20)
        addr_counts = _client.get_to_address_counts(blocks)
    except GethNotReachableError as e:
        raise HTTPException(status_code=503, detail=str(e))

    def hex_field(v):
        if isinstance(v, int): return hex(v)
        if isinstance(v, bytes): return "0x" + v.hex()
        return v

    label_breakdown = {"normal": 0, "spam": 0, "whale": 0, "contract": 0}
    all_gas = []
    total_txs = 0
    for block in blocks:
        for tx in block.get("transactions", []):
            tx_hex = {k: hex_field(v) for k, v in tx.items()}
            try:
                features = extract_features(tx_hex, addr_counts)
                result = classifier.predict(features)
                label_breakdown[result["label"]] += 1
            except Exception:
                label_breakdown["normal"] += 1
            gp = tx.get("gasPrice")
            if gp:
                all_gas.append(int(gp) / 1e9)
            total_txs += 1

    block_nums = [int(b.get("number", 0)) for b in blocks]
    avg_gas = round(sum(all_gas) / len(all_gas), 4) if all_gas else 0

    return {
        "block_range": {"from": min(block_nums) if block_nums else 0, "to": max(block_nums) if block_nums else 0},
        "total_txs": total_txs,
        "label_breakdown": label_breakdown,
        "avg_gas_price_gwei": avg_gas,
        "narrative": generate_summary(blocks, label_breakdown),
    }
