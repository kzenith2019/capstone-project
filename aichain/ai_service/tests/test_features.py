import numpy as np
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
from features import extract_features

def make_tx(value_hex="0x0", gas_hex="0x5208", gas_price_hex="0x3B9ACA00",
            input_hex="0x", to="0xabc"):
    return {"value": value_hex, "gas": gas_hex, "gasPrice": gas_price_hex,
            "input": input_hex, "to": to}

def test_zero_value():
    f = extract_features(make_tx(value_hex="0x0"), {})
    assert f[0] == 0.0

def test_value_1_eth():
    f = extract_features(make_tx(value_hex="0xDE0B6B3A7640000"), {})
    assert abs(f[0] - 1.0) < 1e-9

def test_contract_creation():
    tx = make_tx(to=None)
    f = extract_features(tx, {})
    assert f[5] == 1

def test_non_contract():
    f = extract_features(make_tx(to="0xabc"), {})
    assert f[5] == 0

def test_to_address_reuse():
    f = extract_features(make_tx(to="0xabc"), {"0xabc": 7})
    assert f[4] == 7

def test_gas_price_gwei():
    # 1 gwei = 1e9 wei = 0x3B9ACA00
    f = extract_features(make_tx(gas_price_hex="0x3B9ACA00"), {})
    assert abs(f[1] - 1.0) < 1e-6

def test_input_data_length():
    f = extract_features(make_tx(input_hex="0x" + "ab" * 68), {})
    assert f[3] == 68

def test_output_shape():
    f = extract_features(make_tx(), {})
    assert f.shape == (6,)
