# AI Chain Explorer

A fully local AI-powered Ethereum blockchain explorer. No external APIs, no paid services, no hosting required.

## What It Does

- Runs a local Ethereum dev chain (go-ethereum in `--dev` mode)
- Classifies every transaction using a scikit-learn Random Forest trained on synthetic data
- Shows a live, dark-themed dashboard with real-time block and transaction feeds

## Architecture

```
Geth (--dev mode)          Python AI Service          React Frontend
  Port 8545 (RPC)    →    Port 8000 (FastAPI)    →    Port 5173 (Vite)
  Port 8546 (WS)                                       ↑
                    ←─────────────────────────────────┘
                         WebSocket + HTTP polling
```

## Prerequisites

Install these before running:

| Tool | Version | Download |
|------|---------|----------|
| Go | 1.21+ | https://go.dev/dl/ |
| Python | 3.10+ | https://python.org |
| Node.js | 18+ | https://nodejs.org |
| Git Bash (Windows) | any | https://gitforwindows.org |

## First-Time Setup

These steps only need to be done once.

### 1. Build geth

```bash
git clone https://github.com/ethereum/go-ethereum aichain/blockchain/go-ethereum
cd aichain/blockchain/go-ethereum
go build -o ../geth.exe ./cmd/geth
cd ../../..
```

### 2. Set up Python environment

```bash
cd aichain/ai_service
python -m venv .venv
source .venv/Scripts/activate   # Windows Git Bash
pip install -r requirements.txt
cd ../..
```

### 3. Install frontend dependencies

```bash
cd aichain/frontend
npm install
cd ../..
```

## Running

```bash
bash aichain/start_all.sh
```

Open **http://localhost:5173** in your browser.

## Stopping

```bash
bash aichain/stop_all.sh
```

## Ports

| Service | Port | Protocol |
|---------|------|----------|
| Geth JSON-RPC | 8545 | HTTP |
| Geth WebSocket | 8546 | WS |
| AI Classifier | 8000 | HTTP |
| Explorer Frontend | 5173 | HTTP |

## Dev Account

A prefunded account is available in the dev chain:

- **Address:** `0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266`
- **Balance:** 10,000 ETH
- **Chain ID:** 1337

You can import this into MetaMask for local testing.

## AI Classifier

The classifier uses a scikit-learn Random Forest trained on 500 synthetic transactions at startup. It requires no internet connection and no API keys. Transaction labels:

| Label | Description |
|-------|-------------|
| `normal` | Standard low-value transfer |
| `spam` | Zero-value tx with data, low gas price |
| `whale` | High-value transfer (> 50 ETH) |
| `contract` | Contract deployment (null `to` field) |

## API Endpoints (AI Service)

```
POST http://localhost:8000/classify   # Classify a transaction
GET  http://localhost:8000/summary    # AI summary of last 20 blocks
GET  http://localhost:8000/rules      # Active consensus rules
```

## Troubleshooting

**Frontend shows "CLOSED" / no blocks:**
- Confirm geth is running: `curl http://localhost:8545`
- The frontend will auto-reconnect with exponential backoff (up to 30s delay)

**AI service not responding:**
- Confirm uvicorn started: `curl http://localhost:8000/rules`
- Check `aichain/ai_service/` for error output

**Geth fails to start:**
- Delete `aichain/blockchain/data/` and re-run `start_all.sh` to reinitialize the chain
- Confirm geth.exe was built: `./aichain/blockchain/geth.exe version`

**Port already in use:**
- Run `bash aichain/stop_all.sh` to kill all managed processes
- Or find the process: `netstat -ano | grep 8545`
