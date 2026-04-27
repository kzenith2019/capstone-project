#!/usr/bin/env bash
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"
echo "Starting frontend on port 5173..."
npm run dev -- --host 0.0.0.0 --port 5173 &
echo $! > "$SCRIPT_DIR/frontend.pid"
echo "Frontend PID: $(cat "$SCRIPT_DIR/frontend.pid")"
