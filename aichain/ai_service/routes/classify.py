from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Union
from features import extract_features
from web3_client import GethClient, GethNotReachableError

router = APIRouter()
_client = GethClient()

class TxHashRequest(BaseModel):
    tx_hash: str

class TxObjectRequest(BaseModel):
    tx: dict

def _hex_encode_tx(tx: dict) -> dict:
    def to_hex(v):
        if isinstance(v, int):
            return hex(v)
        if isinstance(v, bytes):
            return "0x" + v.hex()
        return v
    return {k: to_hex(v) for k, v in tx.items()}

@router.post("/classify")
async def classify(body: Union[TxHashRequest, TxObjectRequest]):
    from main import classifier
    if isinstance(body, TxHashRequest):
        try:
            raw = _client.get_tx(body.tx_hash)
        except GethNotReachableError as e:
            raise HTTPException(status_code=503, detail=str(e))
        if raw is None:
            raise HTTPException(status_code=404, detail="Transaction not found")
        tx = _hex_encode_tx(raw)
    else:
        tx = body.tx

    try:
        recent = _client.get_latest_blocks(5)
        addr_counts = _client.get_to_address_counts(recent)
    except GethNotReachableError:
        addr_counts = {}

    features = extract_features(tx, addr_counts)
    result = classifier.predict(features)
    top = result["top_features"]
    if len(top) >= 2:
        signals = f"{top[0]['name']} ({top[0]['importance']:.2f}), {top[1]['name']} ({top[1]['importance']:.2f})"
    elif len(top) == 1:
        signals = f"{top[0]['name']} ({top[0]['importance']:.2f})"
    else:
        signals = "insufficient data"
    explanation_str = (
        f"Classified as {result['label']} ({result['confidence']*100:.0f}% confidence). "
        f"Top signals: {signals}."
    )
    return {
        "label": result["label"],
        "confidence": result["confidence"],
        "explanation": explanation_str,
        "details": {
            "top_features": result["top_features"],
            "rule_triggered": None,
        },
    }
