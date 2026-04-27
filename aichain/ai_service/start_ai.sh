#!/usr/bin/env bash
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "win32" ]]; then
  source "$SCRIPT_DIR/.venv/Scripts/activate"
else
  source "$SCRIPT_DIR/.venv/bin/activate"
fi

cd "$SCRIPT_DIR"
echo "Starting AI service on port 8000..."
uvicorn main:app --host 0.0.0.0 --port 8000 &
echo $! > "$SCRIPT_DIR/ai.pid"
echo "AI service PID: $(cat "$SCRIPT_DIR/ai.pid")"
