#!/usr/bin/env bash
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo ""
echo "Stopping AI Chain Explorer services..."

stop_pid() {
  local pidfile="$ROOT/$1" name=$2
  if [ -f "$pidfile" ]; then
    local pid
    pid=$(cat "$pidfile")
    if kill "$pid" 2>/dev/null; then
      echo "  Stopped $name (PID $pid)"
    else
      echo "  $name already stopped (PID $pid not found)"
    fi
    rm -f "$pidfile"
  else
    echo "  No PID file for $name"
  fi
}

stop_pid "frontend/frontend.pid" "Frontend (Vite)"
stop_pid "ai_service/ai.pid"     "AI service (uvicorn)"
stop_pid "blockchain/geth.pid"   "Geth"

echo ""
echo "Done. All services stopped."
echo ""
