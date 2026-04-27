from web3 import Web3

class GethNotReachableError(Exception):
    pass

class GethClient:
    def __init__(self, rpc_url: str = "http://localhost:8545"):
        self._w3 = Web3(Web3.HTTPProvider(rpc_url))

    def _check_connection(self):
        if not self._w3.is_connected():
            raise GethNotReachableError("Cannot connect to geth at the configured RPC URL")

    def get_latest_blocks(self, count: int = 20) -> list:
        self._check_connection()
        latest = self._w3.eth.block_number
        blocks = []
        for num in range(max(0, latest - count + 1), latest + 1):
            block = self._w3.eth.get_block(num, full_transactions=True)
            blocks.append(dict(block))
        return blocks

    def get_tx(self, tx_hash: str) -> dict | None:
        self._check_connection()
        try:
            tx = self._w3.eth.get_transaction(tx_hash)
            return dict(tx) if tx else None
        except (ValueError, KeyError):
            return None
        except Exception as e:
            if "not found" in str(e).lower() or "unknown" in str(e).lower():
                return None
            raise GethNotReachableError(f"Error fetching transaction: {e}") from e

    def get_to_address_counts(self, blocks: list) -> dict:
        counts: dict[str, int] = {}
        for block in blocks:
            for tx in block.get("transactions", []):
                to = tx.get("to")
                if to:
                    counts[to] = counts.get(to, 0) + 1
        return counts
