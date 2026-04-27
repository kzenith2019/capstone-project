import sys, os
import pytest
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
from fastapi.testclient import TestClient
from main import app

@pytest.fixture(scope="module")
def client():
    with TestClient(app) as c:
        yield c

def test_rules_returns_list(client):
    r = client.get("/rules")
    assert r.status_code == 200
    data = r.json()
    assert "rules" in data
    assert len(data["rules"]) > 0

def test_rules_entry_structure(client):
    r = client.get("/rules")
    rule = r.json()["rules"][0]
    assert all(k in rule for k in ("id", "name", "description", "active", "threshold"))

def test_classify_with_tx_object(client):
    tx = {
        "value": "0x0",
        "gas": "0x5208",
        "gasPrice": "0x3B9ACA00",
        "input": "0x",
        "to": "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266",
        "hash": "0xabc",
        "from": "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266",
    }
    r = client.post("/classify", json={"tx": tx})
    assert r.status_code == 200
    data = r.json()
    assert data["label"] in ("normal", "spam", "whale", "contract")
    assert 0 <= data["confidence"] <= 1

def test_classify_missing_tx_returns_422(client):
    r = client.post("/classify", json={})
    assert r.status_code == 422

from unittest.mock import patch

def test_classify_with_tx_hash_not_found(client):
    with patch("routes.classify._client.get_tx", return_value=None):
        r = client.post("/classify", json={"tx_hash": "0xdeadbeef"})
    assert r.status_code == 404

def test_classify_with_tx_hash_found(client):
    mock_tx = {
        "value": 0,
        "gas": 21000,
        "gasPrice": 1000000000,
        "input": b"",
        "to": "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266",
        "hash": "0xdeadbeef",
        "from": "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266",
    }
    with patch("routes.classify._client.get_tx", return_value=mock_tx), \
         patch("routes.classify._client.get_latest_blocks", return_value=[]), \
         patch("routes.classify._client.get_to_address_counts", return_value={}):
        r = client.post("/classify", json={"tx_hash": "0xdeadbeef"})
    assert r.status_code == 200
    data = r.json()
    assert data["label"] in ("normal", "spam", "whale", "contract")
    assert isinstance(data["explanation"], str)

def test_summary_returns_structure(client):
    mock_blocks = [
        {
            "number": 1,
            "timestamp": 1700000010,
            "transactions": [
                {
                    "value": 0,
                    "gas": 21000,
                    "gasPrice": 1000000000,
                    "input": b"",
                    "to": "0xabc",
                    "hash": "0x111",
                    "from": "0xabc",
                }
            ]
        },
        {
            "number": 0,
            "timestamp": 1700000000,
            "transactions": []
        }
    ]
    with patch("routes.summary._client.get_latest_blocks", return_value=mock_blocks), \
         patch("routes.summary._client.get_to_address_counts", return_value={}):
        r = client.get("/summary")
    assert r.status_code == 200
    data = r.json()
    assert "block_range" in data
    assert "total_txs" in data
    assert "label_breakdown" in data
    assert "narrative" in data
    assert isinstance(data["narrative"], str)
