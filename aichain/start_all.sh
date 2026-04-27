#!/usr/bin/env bash
set -e
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

wait_for_port() {
  local port=$1 name=$2 retries=20
  echo "  Waiting for $name on port $port..."
  for i in $(seq 1 $retries); do
    if curl -s "http://localhost:$port" > /dev/null 2>&1; then
      echo "  $name is up."
      return 0
    fi
    sleep 1
  done
  echo "  WARNING: $name did not respond on port $port after ${retries}s — continuing anyway"
  return 0
}

echo ""
echo "╔══════════════════════════════════╗"
echo "║    AI Chain Explorer — Startup   ║"
echo "╚══════════════════════════════════╝"
echo ""

# Check for existing processes on required ports
for port in 8545 8546 8000 5173; do
  if curl -s "http://localhost:$port" > /dev/null 2>&1; then
    echo "WARNING: Port $port already in use. Run stop_all.sh first if needed."
  fi
done

echo "[1/3] Starting geth (chainId 1337, ports 8545/8546)..."
bash "$ROOT/blockchain/start_chain.sh"
wait_for_port 8545 "geth"

echo ""
echo "[2/3] Starting AI classifier service (port 8000)..."
bash "$ROOT/ai_service/start_ai.sh"
wait_for_port 8000 "AI service"

echo ""
echo "[3/3] Starting React explorer (port 5173)..."
bash "$ROOT/frontend/start_frontend.sh"
sleep 3

echo ""
echo "════════════════════════════════════"
echo "  All services started:"
echo "  Geth RPC:   http://localhost:8545"
echo "  Geth WS:    ws://localhost:8546"
echo "  AI API:     http://localhost:8000"
echo "  Explorer:   http://localhost:5173"
echo ""
echo "  Stop with: bash stop_all.sh"
echo "════════════════════════════════════"
echo ""
