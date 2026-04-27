#!/usr/bin/env bash
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DATA_DIR="$SCRIPT_DIR/data"
GETH="$SCRIPT_DIR/geth.exe"

mkdir -p "$DATA_DIR"

echo "Starting geth in dev mode..."
"$GETH" \
  --dev \
  --dev.period 2 \
  --datadir "$DATA_DIR" \
  --http \
  --http.addr 0.0.0.0 \
  --http.port 8545 \
  --http.api eth,net,web3,debug \
  --http.corsdomain "*" \
  --ws \
  --ws.addr 0.0.0.0 \
  --ws.port 8546 \
  --ws.api eth,net,web3,debug \
  --ws.origins "*" \
  --verbosity 1 \
  &

echo $! > "$SCRIPT_DIR/geth.pid"
echo "Geth PID: $(cat "$SCRIPT_DIR/geth.pid")"
