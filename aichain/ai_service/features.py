import numpy as np

FEATURE_NAMES = [
    "value_eth", "gas_price_gwei", "gas_limit",
    "input_data_length", "to_address_reuse_count", "is_contract_creation"
]

def extract_features(tx: dict, to_address_count: dict) -> np.ndarray:
    def safe_hex_int(v, default: int = 0) -> int:
        if v is None:
            return default
        if isinstance(v, int):
            return v
        try:
            return int(v, 16)
        except (ValueError, TypeError):
            return default

    value_eth = safe_hex_int(tx.get("value"), 0) / 1e18
    gas_price_gwei = safe_hex_int(tx.get("gasPrice"), 0) / 1e9
    gas_limit = safe_hex_int(tx.get("gas"), 21000)
    input_bytes = tx.get("input", "0x") or "0x"
    if isinstance(input_bytes, bytes):
        input_data_length = len(input_bytes)
    else:
        input_data_length = (len(input_bytes) - 2) // 2 if input_bytes and input_bytes != "0x" else 0
    to = tx.get("to")
    to_address_reuse_count = to_address_count.get(to, 0) if to else 0
    is_contract_creation = 1 if to is None else 0
    return np.array([value_eth, gas_price_gwei, gas_limit,
                     input_data_length, to_address_reuse_count, is_contract_creation],
                    dtype=float)
