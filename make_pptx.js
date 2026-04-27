const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.title = "AI Chain Explorer";

// Color palette
const C = {
  bg:       "0D1117",
  bgCard:   "161B22",
  bgLight:  "1A2332",
  green:    "00E676",
  teal:     "0891B2",
  orange:   "FFAA00",
  purple:   "8844FF",
  red:      "FF4444",
  text:     "E6EDF3",
  muted:    "8B949E",
  white:    "FFFFFF",
};

const makeShadow = () => ({ type: "outer", blur: 8, offset: 3, angle: 135, color: "000000", opacity: 0.3 });

// ─────────────────────────────────────────────
// SLIDE 1 — Title
// ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.bg };

  // Top accent bar
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.08, fill: { color: C.green }, line: { color: C.green } });

  // Decorative side block
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.08, w: 0.5, h: 5.545, fill: { color: C.bgCard }, line: { color: C.bgCard } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 0.08, w: 0.06, h: 5.545, fill: { color: C.green }, line: { color: C.green } });

  // Main title
  s.addText("AI Chain Explorer", {
    x: 1.2, y: 1.4, w: 7.5, h: 1.2,
    fontSize: 52, bold: true, color: C.white, fontFace: "Calibri",
    margin: 0,
  });

  // Subtitle
  s.addText("A Fully Local AI-Powered Ethereum Blockchain Explorer", {
    x: 1.2, y: 2.7, w: 7.5, h: 0.6,
    fontSize: 18, color: C.green, fontFace: "Calibri", margin: 0,
  });

  // Description
  s.addText("No external APIs  ·  No cloud services  ·  No real money  ·  100% local", {
    x: 1.2, y: 3.4, w: 7.5, h: 0.4,
    fontSize: 13, color: C.muted, fontFace: "Calibri", margin: 0,
  });

  // Three tags
  const tags = [
    { label: "Machine Learning", color: C.teal },
    { label: "Ethereum / Geth", color: C.orange },
    { label: "Real-Time Dashboard", color: C.purple },
  ];
  tags.forEach((t, i) => {
    s.addShape(pres.shapes.RECTANGLE, {
      x: 1.2 + i * 2.5, y: 4.1, w: 2.2, h: 0.42,
      fill: { color: t.color, transparency: 75 },
      line: { color: t.color, width: 1 },
    });
    s.addText(t.label, {
      x: 1.2 + i * 2.5, y: 4.1, w: 2.2, h: 0.42,
      fontSize: 11, color: t.color, align: "center", valign: "middle", fontFace: "Calibri", margin: 0,
    });
  });

  // Bottom accent
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.545, w: 10, h: 0.08, fill: { color: C.bgCard }, line: { color: C.bgCard } });
}

// ─────────────────────────────────────────────
// SLIDE 2 — What It Does
// ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.08, fill: { color: C.green }, line: { color: C.green } });

  s.addText("What It Does", {
    x: 0.5, y: 0.25, w: 9, h: 0.6,
    fontSize: 28, bold: true, color: C.white, fontFace: "Calibri", margin: 0,
  });

  // 3 feature cards
  const cards = [
    {
      icon: "⛓",
      title: "Local Ethereum Chain",
      body: "Runs go-ethereum (Geth) in developer mode — a private blockchain that produces a new block every 2 seconds with no real ETH required.",
      color: C.orange,
    },
    {
      icon: "🤖",
      title: "AI Transaction Classifier",
      body: "Every transaction is classified in real time by a scikit-learn Random Forest model trained on 500 synthetic transactions at startup.",
      color: C.green,
    },
    {
      icon: "📊",
      title: "Live Explorer Dashboard",
      body: "A React frontend connects via WebSocket and HTTP to display live blocks, transaction feeds, AI labels, and network health metrics.",
      color: C.teal,
    },
  ];

  cards.forEach((c, i) => {
    const x = 0.3 + i * 3.2;
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: 1.05, w: 3.0, h: 3.9,
      fill: { color: C.bgCard }, line: { color: c.color, width: 1 },
      shadow: makeShadow(),
    });
    // Top accent bar on card
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: 1.05, w: 3.0, h: 0.07,
      fill: { color: c.color }, line: { color: c.color },
    });
    s.addText(c.icon, {
      x: x + 0.15, y: 1.25, w: 2.7, h: 0.6,
      fontSize: 28, align: "left", margin: 0,
    });
    s.addText(c.title, {
      x: x + 0.15, y: 1.9, w: 2.7, h: 0.5,
      fontSize: 14, bold: true, color: c.color, fontFace: "Calibri", margin: 0,
    });
    s.addText(c.body, {
      x: x + 0.15, y: 2.48, w: 2.72, h: 2.2,
      fontSize: 11, color: C.text, fontFace: "Calibri", wrap: true, valign: "top", margin: 0,
    });
  });
}

// ─────────────────────────────────────────────
// SLIDE 3 — Architecture
// ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.08, fill: { color: C.teal }, line: { color: C.teal } });

  s.addText("System Architecture", {
    x: 0.5, y: 0.2, w: 9, h: 0.6,
    fontSize: 28, bold: true, color: C.white, fontFace: "Calibri", margin: 0,
  });

  const layers = [
    { label: "Geth (go-ethereum)", sub: "--dev mode", port1: "Port 8545  HTTP JSON-RPC", port2: "Port 8546  WebSocket", color: C.orange, x: 0.3 },
    { label: "Python AI Service", sub: "FastAPI + uvicorn", port1: "Port 8000  REST API", port2: "/classify  /summary  /rules", color: C.green, x: 3.55 },
    { label: "React Frontend", sub: "Vite + TypeScript", port1: "Port 5173  Browser UI", port2: "WebSocket + HTTP polling", color: C.teal, x: 6.8 },
  ];

  layers.forEach((l) => {
    s.addShape(pres.shapes.RECTANGLE, {
      x: l.x, y: 1.0, w: 2.9, h: 3.5,
      fill: { color: C.bgCard }, line: { color: l.color, width: 1.5 },
      shadow: makeShadow(),
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: l.x, y: 1.0, w: 2.9, h: 0.07,
      fill: { color: l.color }, line: { color: l.color },
    });
    s.addText(l.label, {
      x: l.x + 0.1, y: 1.18, w: 2.7, h: 0.45,
      fontSize: 14, bold: true, color: l.color, fontFace: "Calibri", margin: 0,
    });
    s.addText(l.sub, {
      x: l.x + 0.1, y: 1.62, w: 2.7, h: 0.3,
      fontSize: 10, color: C.muted, fontFace: "Calibri", italic: true, margin: 0,
    });
    // Divider
    s.addShape(pres.shapes.LINE, {
      x: l.x + 0.1, y: 2.0, w: 2.7, h: 0,
      line: { color: "2D3748", width: 0.5 },
    });
    s.addText(l.port1, {
      x: l.x + 0.1, y: 2.1, w: 2.7, h: 0.35,
      fontSize: 10, color: C.text, fontFace: "Consolas", margin: 0,
    });
    s.addText(l.port2, {
      x: l.x + 0.1, y: 2.48, w: 2.7, h: 0.35,
      fontSize: 10, color: C.text, fontFace: "Consolas", margin: 0,
    });
  });

  // Arrows between boxes
  const arrowOpts = { line: { color: C.muted, width: 1.5, endArrowType: "arrow" } };
  s.addShape(pres.shapes.LINE, { x: 3.2, y: 2.6, w: 0.35, h: 0, ...arrowOpts });
  s.addShape(pres.shapes.LINE, { x: 6.45, y: 2.6, w: 0.35, h: 0, ...arrowOpts });

  // Data flow labels
  s.addText("RPC calls", {
    x: 3.2, y: 2.65, w: 0.35, h: 0.25,
    fontSize: 7, color: C.muted, align: "center", fontFace: "Calibri", margin: 0,
  });
  s.addText("HTTP + WS", {
    x: 6.45, y: 2.65, w: 0.35, h: 0.25,
    fontSize: 7, color: C.muted, align: "center", fontFace: "Calibri", margin: 0,
  });

  s.addText("Data Flow: Browser → AI Service → Geth → AI Service → Browser", {
    x: 0.5, y: 4.8, w: 9, h: 0.35,
    fontSize: 11, color: C.muted, align: "center", fontFace: "Calibri", italic: true, margin: 0,
  });
}

// ─────────────────────────────────────────────
// SLIDE 4 — AI Classifier
// ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.08, fill: { color: C.purple }, line: { color: C.purple } });

  s.addText("AI Transaction Classifier", {
    x: 0.5, y: 0.2, w: 9, h: 0.6,
    fontSize: 28, bold: true, color: C.white, fontFace: "Calibri", margin: 0,
  });

  // Model info box
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.3, y: 0.95, w: 4.2, h: 1.3,
    fill: { color: C.bgCard }, line: { color: C.purple, width: 1 },
    shadow: makeShadow(),
  });
  s.addText([
    { text: "Model: ", options: { bold: true, color: C.purple } },
    { text: "Random Forest (100 trees)", options: { color: C.text } },
    { text: "\nTraining: ", options: { bold: true, color: C.purple } },
    { text: "500 synthetic transactions", options: { color: C.text } },
    { text: "\nFeatures: ", options: { bold: true, color: C.purple } },
    { text: "6 engineered per transaction", options: { color: C.text } },
    { text: "\nOutput: ", options: { bold: true, color: C.purple } },
    { text: "Label + Confidence + Top 2 signals", options: { color: C.text } },
  ], { x: 0.45, y: 1.05, w: 3.95, h: 1.1, fontSize: 11, fontFace: "Calibri", margin: 0 });

  // Transaction types
  const types = [
    { label: "NORMAL", desc: "Standard low-value ETH transfer\n0.001–1 ETH · Standard gas (1–10 gwei)\nNo input data", color: C.green, pct: "40%", count: "200 samples" },
    { label: "SPAM", desc: "Zero-value tx with data payload\n0 ETH · Very low gas (0.1–0.5 gwei)\n4–68 bytes of input data", color: C.red, pct: "30%", count: "150 samples" },
    { label: "WHALE", desc: "Large value transfer\n50–1000+ ETH · Normal gas\nHigh-value wallet activity", color: C.orange, pct: "20%", count: "100 samples" },
    { label: "CONTRACT", desc: "Smart contract deployment\nNull `to` field · Large gas limit\n200–10k bytes of bytecode", color: C.purple, pct: "10%", count: "50 samples" },
  ];

  types.forEach((t, i) => {
    const x = 0.3 + i * 2.37;
    const y = 2.5;
    s.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 2.2, h: 2.8,
      fill: { color: C.bgCard }, line: { color: t.color, width: 1 },
      shadow: makeShadow(),
    });
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 2.2, h: 0.06, fill: { color: t.color }, line: { color: t.color } });
    s.addText(t.label, {
      x: x + 0.1, y: y + 0.12, w: 2.0, h: 0.38,
      fontSize: 13, bold: true, color: t.color, fontFace: "Calibri", margin: 0,
    });
    s.addText(t.pct + " of training data", {
      x: x + 0.1, y: y + 0.52, w: 2.0, h: 0.28,
      fontSize: 9, color: C.muted, fontFace: "Calibri", margin: 0,
    });
    s.addShape(pres.shapes.LINE, { x: x + 0.1, y: y + 0.85, w: 2.0, h: 0, line: { color: "2D3748", width: 0.5 } });
    s.addText(t.desc, {
      x: x + 0.1, y: y + 0.95, w: 2.0, h: 1.75,
      fontSize: 10, color: C.text, fontFace: "Calibri", wrap: true, valign: "top", margin: 0,
    });
  });
}

// ─────────────────────────────────────────────
// SLIDE 5 — Feature Engineering
// ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.08, fill: { color: C.orange }, line: { color: C.orange } });

  s.addText("Feature Engineering", {
    x: 0.5, y: 0.2, w: 6, h: 0.6,
    fontSize: 28, bold: true, color: C.white, fontFace: "Calibri", margin: 0,
  });
  s.addText("6 features extracted from every transaction", {
    x: 0.5, y: 0.75, w: 6, h: 0.35,
    fontSize: 12, color: C.muted, fontFace: "Calibri", italic: true, margin: 0,
  });

  const features = [
    { name: "value_eth", desc: "Transaction value in ETH (from wei). High = whale, Zero = spam.", key: "Whale / Spam detection" },
    { name: "gas_price_gwei", desc: "Gas price in gwei. Very low price signals spam transactions.", key: "Spam detection" },
    { name: "gas_limit", desc: "Max gas allowed. 21k = simple transfer, 100k–3M = contract.", key: "Contract detection" },
    { name: "input_data_length", desc: "Bytes in the data payload. Zero = transfer, large = contract.", key: "Contract / Spam" },
    { name: "to_address_reuse_count", desc: "How often the recipient appeared in last 5 blocks.", key: "Pattern analysis" },
    { name: "is_contract_creation", desc: "Binary flag: `to` field is null = contract deployment.", key: "Contract detection" },
  ];

  features.forEach((f, i) => {
    const y = 1.2 + i * 0.7;
    // Number circle
    s.addShape(pres.shapes.OVAL, {
      x: 0.3, y: y + 0.04, w: 0.38, h: 0.38,
      fill: { color: C.orange, transparency: 20 }, line: { color: C.orange, width: 1 },
    });
    s.addText(String(i + 1), {
      x: 0.3, y: y + 0.04, w: 0.38, h: 0.38,
      fontSize: 11, bold: true, color: C.orange, align: "center", valign: "middle", fontFace: "Calibri", margin: 0,
    });
    // Feature name
    s.addText(f.name, {
      x: 0.8, y, w: 2.2, h: 0.42,
      fontSize: 12, bold: true, color: C.text, fontFace: "Consolas", margin: 0,
    });
    // Description
    s.addText(f.desc, {
      x: 3.1, y: y + 0.04, w: 4.5, h: 0.5,
      fontSize: 10, color: C.muted, fontFace: "Calibri", wrap: true, valign: "top", margin: 0,
    });
    // Tag
    s.addShape(pres.shapes.RECTANGLE, {
      x: 7.7, y: y + 0.06, w: 2.0, h: 0.32,
      fill: { color: C.orange, transparency: 80 }, line: { color: C.orange, width: 1 },
    });
    s.addText(f.key, {
      x: 7.7, y: y + 0.06, w: 2.0, h: 0.32,
      fontSize: 9, color: C.orange, align: "center", valign: "middle", fontFace: "Calibri", margin: 0,
    });
  });
}

// ─────────────────────────────────────────────
// SLIDE 6 — Dashboard
// ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.08, fill: { color: C.teal }, line: { color: C.teal } });

  s.addText("Live Explorer Dashboard", {
    x: 0.5, y: 0.2, w: 9, h: 0.6,
    fontSize: 28, bold: true, color: C.white, fontFace: "Calibri", margin: 0,
  });

  const components = [
    { name: "Metrics Bar", desc: "Block number, spam rate, network health, avg gas fee, TPS — updates every new block", color: C.green },
    { name: "Live Tx Feed", desc: "Real-time stream of classified transactions with hash, value, label, and confidence score", color: C.teal },
    { name: "Recent Blocks", desc: "Last 10 blocks with timestamp, tx count, gas usage percentage bar, and miner address", color: C.orange },
    { name: "AI Summary", desc: "English-language narrative generated every 15s by the AI service — block range, spam %, whale count", color: C.purple },
    { name: "TX Classification Chart", desc: "Bar chart showing counts of normal / spam / whale / contract labels across all seen blocks", color: C.red },
    { name: "Consensus Rules", desc: "Advisory rules panel showing active thresholds (e.g. gas < 500 gwei = spam) — display only", color: C.muted },
  ];

  components.forEach((c, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.3 + col * 4.9;
    const y = 1.05 + row * 1.45;

    s.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 4.55, h: 1.28,
      fill: { color: C.bgCard }, line: { color: c.color, width: 1 },
      shadow: makeShadow(),
    });
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.06, h: 1.28, fill: { color: c.color }, line: { color: c.color } });
    s.addText(c.name, {
      x: x + 0.18, y: y + 0.1, w: 4.2, h: 0.35,
      fontSize: 13, bold: true, color: c.color, fontFace: "Calibri", margin: 0,
    });
    s.addText(c.desc, {
      x: x + 0.18, y: y + 0.48, w: 4.2, h: 0.72,
      fontSize: 10, color: C.text, fontFace: "Calibri", wrap: true, valign: "top", margin: 0,
    });
  });
}

// ─────────────────────────────────────────────
// SLIDE 7 — Tech Stack
// ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.08, fill: { color: C.green }, line: { color: C.green } });

  s.addText("Tech Stack", {
    x: 0.5, y: 0.2, w: 9, h: 0.6,
    fontSize: 28, bold: true, color: C.white, fontFace: "Calibri", margin: 0,
  });

  const layers = [
    {
      title: "Blockchain Layer",
      color: C.orange,
      items: ["go-ethereum (Geth) compiled from source", "JSON-RPC HTTP API (port 8545)", "WebSocket API — eth_subscribe (port 8546)", "Dev mode: 2-second block time, pre-funded account"],
    },
    {
      title: "AI Service Layer",
      color: C.green,
      items: ["Python 3.13  ·  FastAPI  ·  uvicorn", "scikit-learn Random Forest (100 trees)", "web3.py for Ethereum RPC calls", "Pydantic data validation  ·  pytest"],
    },
    {
      title: "Frontend Layer",
      color: C.teal,
      items: ["React 18 + TypeScript  ·  Vite", "Recharts for bar chart visualization", "WebSocket + HTTP fetch for data", "JetBrains Mono + Inter typography"],
    },
  ];

  layers.forEach((l, i) => {
    const x = 0.3 + i * 3.2;
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: 1.0, w: 3.0, h: 4.2,
      fill: { color: C.bgCard }, line: { color: l.color, width: 1 },
      shadow: makeShadow(),
    });
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.0, w: 3.0, h: 0.07, fill: { color: l.color }, line: { color: l.color } });
    s.addText(l.title, {
      x: x + 0.12, y: 1.15, w: 2.76, h: 0.4,
      fontSize: 13, bold: true, color: l.color, fontFace: "Calibri", margin: 0,
    });
    s.addText(l.items.map(item => ({ text: item, options: { bullet: true, breakLine: true, color: C.text } }))
      .map((o, idx, arr) => idx === arr.length - 1 ? { ...o, options: { ...o.options, breakLine: false } } : o),
    {
      x: x + 0.12, y: 1.65, w: 2.76, h: 3.3,
      fontSize: 10.5, fontFace: "Calibri", valign: "top", margin: 0,
    });
  });
}

// ─────────────────────────────────────────────
// SLIDE 8 — Key Innovations
// ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.bg };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.08, fill: { color: C.purple }, line: { color: C.purple } });

  s.addText("Key Innovations", {
    x: 0.5, y: 0.2, w: 9, h: 0.6,
    fontSize: 28, bold: true, color: C.white, fontFace: "Calibri", margin: 0,
  });

  const points = [
    { icon: "🔒", title: "Zero External Dependencies", desc: "No cloud APIs, no API keys, no real ETH. Everything runs on one machine — fully private and offline.", color: C.green },
    { icon: "🧬", title: "Synthetic Training Data", desc: "The ML model learns transaction patterns from 500 generated samples — no historical blockchain data needed.", color: C.teal },
    { icon: "⚡", title: "Real-Time Classification", desc: "Transactions are classified the moment their block is mined — not batched or delayed — via WebSocket notifications.", color: C.orange },
    { icon: "🧠", title: "Explainable AI", desc: "Every prediction returns the top 2 most influential features (e.g. value_eth, gas_price_gwei) so results are interpretable.", color: C.purple },
    { icon: "📡", title: "Direct Blockchain Integration", desc: "Frontend connects directly to Geth via WebSocket using eth_subscribe — no middleware or indexer needed.", color: C.red },
    { icon: "🛡", title: "Graceful Degradation", desc: "Frontend continues working if the AI service is down. WebSocket auto-reconnects with exponential backoff.", color: C.muted },
  ];

  points.forEach((p, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.3 + col * 4.9;
    const y = 1.05 + row * 1.45;

    s.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 4.55, h: 1.28,
      fill: { color: C.bgCard }, line: { color: p.color, width: 1 },
      shadow: makeShadow(),
    });
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.06, h: 1.28, fill: { color: p.color }, line: { color: p.color } });
    s.addText(p.icon + "  " + p.title, {
      x: x + 0.18, y: y + 0.1, w: 4.2, h: 0.38,
      fontSize: 13, bold: true, color: p.color, fontFace: "Calibri", margin: 0,
    });
    s.addText(p.desc, {
      x: x + 0.18, y: y + 0.5, w: 4.2, h: 0.7,
      fontSize: 10, color: C.text, fontFace: "Calibri", wrap: true, valign: "top", margin: 0,
    });
  });
}

// ─────────────────────────────────────────────
// Write file
// ─────────────────────────────────────────────
pres.writeFile({ fileName: "AI_Chain_Explorer.pptx" }).then(() => {
  console.log("Done: AI_Chain_Explorer.pptx");
});
