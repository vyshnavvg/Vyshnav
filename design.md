# J.A.R.V.I.S. HUD Personal Assistant - Project Design

This document contains the complete system architecture, design specifications, and source files for the J.A.R.V.I.S. HUD Personal Assistant, designed for the Gemma 4 Hackathon.

---

## 1. System Architecture Overview

The assistant is structured as a high-fidelity, single-page web dashboard using standard web technologies. It is divided into three key layout modules:

1. **Diagnostics & Telemetry (Left Panel):** Monitors simulated core metrics (CPU, RAM, GPU Temperature, reserve battery levels) and manages visual theme override states.
2. **Central Reactor & Cognitive Console (Center Panel):** Houses the animated Arc Reactor visualizer (reacts to user states) and the AI Command Console.
3. **Execution Trackers & Event logs (Right Panel):** Houses an SVG-based hackathon countdown clock, interactive diagnostics task manager, and a scrolling system command terminal log.

---

## 2. Design System & Aesthetic Details

- **Typography:** Display headings use *Orbitron*, labels use *Rajdhani*, and logs/numeric data use *Share Tech Mono*.
- **Visual Styles:** Built around glassmorphism panels featuring semi-transparent dark backgrounds, blurred backdrops, and custom glowing neon borders.
- **Themes:** Controlled dynamically by modifying the body class (`theme-cyan`, `theme-red`, `theme-amber`, `theme-stealth`), which updates standard HSL glow properties.

---

## 3. Implementation Source Files

### File: `index.html`
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>JARVIS HUD - Personal Assistant OS</title>
  <link rel="stylesheet" href="style.css">
</head>
<body class="theme-cyan">
  <!-- Dynamic glow effect based on alert/active states -->
  <div class="hud-vignette" id="hudVignette"></div>

  <div class="hud-container">
    <!-- --- HEADER --- -->
    <header>
      <div class="hud-title-wrap">
        <div class="hud-logo">J.A.R.V.I.S.</div>
        <div class="system-status-indicator">
          <div class="status-dot" id="statusDot"></div>
          <span id="statusLabel">System Standby</span>
        </div>
      </div>
      <div class="hud-meta-info">
        <div id="hudDate">-- / -- / ----</div>
        <div id="hudTime">00:00:00</div>
      </div>
    </header>

    <!-- --- LEFT SIDEBAR: DIAGNOSTICS & SYSTEM CONTROLS --- -->
    <aside class="left-sidebar">
      <!-- System Metrics Panel -->
      <section class="hud-panel">
        <div class="panel-header">Diagnostics</div>
        <div class="panel-body">
          <!-- CPU Load -->
          <div class="metric-row">
            <div class="metric-label">
              <span>CPU Core Load</span>
              <span class="metric-value" id="cpuVal">0%</span>
            </div>
            <div class="progress-bar-bg">
              <div class="progress-bar-fill" id="cpuProgress" style="width: 0%;"></div>
            </div>
          </div>
          
          <!-- Memory Allocation -->
          <div class="metric-row">
            <div class="metric-label">
              <span>Memory Usage</span>
              <span class="metric-value" id="ramVal">0.0 GB</span>
            </div>
            <div class="progress-bar-bg">
              <div class="progress-bar-fill" id="ramProgress" style="width: 0%;"></div>
            </div>
          </div>
          
          <!-- Core Temperature -->
          <div class="metric-row">
            <div class="metric-label">
              <span>Core Temp (GPU)</span>
              <span class="metric-value" id="tempVal">0°C</span>
            </div>
            <div class="progress-bar-bg">
              <div class="progress-bar-fill" id="tempProgress" style="width: 0%;"></div>
            </div>
          </div>

          <!-- Battery Charge -->
          <div class="metric-row">
            <div class="metric-label">
              <span>Reserve Power</span>
              <span class="metric-value" id="batteryVal">Detecting...</span>
            </div>
            <div class="progress-bar-bg">
              <div class="progress-bar-fill" id="batteryProgress" style="width: 0%;"></div>
            </div>
          </div>
        </div>
      </section>

      <!-- System Grid Card -->
      <section class="hud-panel">
        <div class="panel-header">Core Status</div>
        <div class="panel-body">
          <div class="core-grid">
            <div class="core-card">
              <div class="core-num" id="networkLatency">-- ms</div>
              <div class="core-label">Ping</div>
            </div>
            <div class="core-card">
              <div class="core-num" id="uptimeCounter">00:00</div>
              <div class="core-label">Uptime</div>
            </div>
            <div class="core-card">
              <div class="core-num">ACTIVE</div>
              <div class="core-label">GEMMA 4</div>
            </div>
            <div class="core-card">
              <div class="core-num" id="fpsCounter">60</div>
              <div class="core-label">HUD FPS</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Protocol Override Controls -->
      <section class="hud-panel">
        <div class="panel-header">Control Protocols</div>
        <div class="panel-body" style="gap: 10px;">
          <button class="action-btn" id="btnDiagnose">Run Diagnostics</button>
          <button class="action-btn" id="btnAlert">Red Alert</button>
          <button class="action-btn" id="btnStealth">Stealth Protocol</button>
        </div>
      </section>
    </aside>

    <!-- --- CENTER PANEL: ARC REACTOR & CHAT --- -->
    <main class="center-hud">
      <!-- Arc Reactor Visualizer -->
      <section class="hud-panel arc-container-card">
        <!-- Floating HUD Holo Labels -->
        <div class="hologram-element hologram-top-left">
          OS: MARK-II v4.2<br>
          LOC: SECURE_NET_PORT
        </div>
        <div class="hologram-element hologram-top-right">
          SYS_SEC: ACTIVE<br>
          ENCRYPT: AES-256
        </div>
        <div class="hologram-element hologram-bottom-left">
          CORES: 8x STARK-V2<br>
          REACTION: STABLE
        </div>
        <div class="hologram-element hologram-bottom-right">
          INTELLIGENCE: ONLINE<br>
          WAKE_WORD: "JARVIS"
        </div>

        <!-- Concentric Arc Rings -->
        <div class="arc-reactor-outer" id="arcReactor">
          <div class="arc-reactor-ring ring-outer-most"></div>
          <div class="arc-reactor-ring ring-outer-solid"></div>
          <div class="arc-reactor-ring ring-ticks"></div>
          <div class="arc-reactor-ring ring-hexagons"></div>
          <div class="arc-reactor-ring ring-segments"></div>
          <div class="arc-reactor-ring ring-inner-glow"></div>
          <div class="arc-core">JARVIS</div>
        </div>

        <div class="arc-status-text" id="arcReactorStatus">STANDBY</div>
      </section>

      <!-- Theme & Protocol Selectors -->
      <section class="hud-panel theme-selector-panel">
        <span style="font-family: var(--font-display); font-size: 0.8rem; color: var(--theme-color); letter-spacing: 1px;">THEME PROTOCOLS:</span>
        <div class="theme-chip chip-cyan active" data-theme="cyan" title="Standard Cyan"></div>
        <div class="theme-chip chip-red" data-theme="red" title="Red Alert (Mark 85)"></div>
        <div class="theme-chip chip-amber" data-theme="amber" title="House Party Protocol (Gold)"></div>
        <div class="theme-chip chip-stealth" data-theme="stealth" title="Stealth Protocol"></div>
      </section>

      <!-- Interactive AI Chat Hub -->
      <section class="hud-panel chat-panel">
        <div class="panel-header">AI Command Console</div>
        <div class="chat-messages" id="chatMessages">
          <div class="message jarvis">
            Diagnostics complete, sir. I am currently monitoring all system grids. How can I assist you with your hackathon development?
          </div>
        </div>
        <div class="chat-input-area">
          <input type="text" class="chat-input" id="chatInput" placeholder="Command JARVIS or ask a question..." autocomplete="off">
          <button class="send-btn" id="sendBtn">Send</button>
        </div>
      </section>
    </main>

    <!-- --- RIGHT SIDEBAR: TIMER, TASKS & TERMINAL LOGS --- -->
    <aside class="right-sidebar">
      <!-- Countdown Widget -->
      <section class="hud-panel">
        <div class="panel-header">Hackathon Clock</div>
        <div class="panel-body countdown-box">
          <div class="timer-circle">
            <svg width="90" height="90">
              <circle class="timer-bg-circle" cx="45" cy="45" r="40"></circle>
              <circle class="timer-fill-circle" id="timerFill" cx="45" cy="45" r="40"></circle>
            </svg>
            <div class="timer-text" id="timerPercent">100%</div>
          </div>
          <div class="countdown-labels">
            <div class="time-digit" id="timerRemaining">02:00:00</div>
            <div class="time-label">Time Remaining</div>
          </div>
        </div>
      </section>

      <!-- Task Checklist (Iron Man Suit Diagnostics Style) -->
      <section class="hud-panel" style="flex: 1; max-height: 280px;">
        <div class="panel-header">Suit Systems Checklist</div>
        <div class="panel-body">
          <div class="task-list" id="taskList">
            <div class="task-item" data-id="1">
              <div class="task-checkbox"></div>
              <div class="task-text">Design HUD Grid Dashboard</div>
            </div>
            <div class="task-item" data-id="2">
              <div class="task-checkbox"></div>
              <div class="task-text">Create Concentric Arc Reactor UI</div>
            </div>
            <div class="task-item" data-id="3">
              <div class="task-checkbox"></div>
              <div class="task-text">Code Simulated Metric Monitors</div>
            </div>
            <div class="task-item" data-id="4">
              <div class="task-checkbox"></div>
              <div class="task-text">Implement Speech Hooks for Teammate</div>
            </div>
          </div>
          <div class="add-task-row">
            <input type="text" class="add-task-input" id="newTaskInput" placeholder="New diagnostic checkpoint...">
            <button class="add-task-btn" id="addTaskBtn">+</button>
          </div>
        </div>
      </section>

      <!-- Live Terminal Outputs -->
      <section class="hud-panel terminal-panel">
        <div class="panel-header">System Event Console</div>
        <div class="panel-body" style="padding: 5px;">
          <div class="terminal-output" id="terminalOutput"></div>
        </div>
      </section>
    </aside>
  </div>

  <script src="app.js"></script>
</body>
</html>
```

### File: `style.css`
```css
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;700;900&family=Rajdhani:wght@400;500;600;700&family=Share+Tech+Mono&display=swap');

/* --- CUSTOM PROPERTIES --- */
:root {
  /* Default Cyan Theme (Mark 2) */
  --theme-hue: 185;
  --theme-sat: 100%;
  --theme-light: 50%;
  
  --theme-color: hsl(var(--theme-hue), var(--theme-sat), var(--theme-light));
  --theme-color-rgb: 0, 242, 254;
  --theme-color-glow: hsla(var(--theme-hue), var(--theme-sat), var(--theme-light), 0.3);
  --theme-color-muted: hsla(var(--theme-hue), var(--theme-sat), var(--theme-light), 0.15);
  --theme-color-dim: hsla(var(--theme-hue), var(--theme-sat), var(--theme-light), 0.05);

  --bg-dark: hsl(220, 40%, 4%);
  --bg-panel: hsla(220, 35%, 8%, 0.6);
  --bg-panel-solid: hsl(220, 35%, 8%);
  
  --font-display: 'Orbitron', sans-serif;
  --font-body: 'Rajdhani', sans-serif;
  --font-mono: 'Share Tech Mono', monospace;

  --transition-speed: 0.3s;
}

/* Theme Classes */
.theme-cyan {
  --theme-hue: 185;
  --theme-sat: 100%;
  --theme-light: 50%;
  --theme-color-rgb: 0, 242, 254;
}

.theme-red {
  /* Red Alert Theme (Mark 85) */
  --theme-hue: 0;
  --theme-sat: 100%;
  --theme-light: 55%;
  --theme-color-rgb: 255, 26, 26;
}

.theme-amber {
  /* Protocol Gold Theme (Mark 42) */
  --theme-hue: 38;
  --theme-sat: 100%;
  --theme-light: 50%;
  --theme-color-rgb: 255, 162, 0;
}

.theme-stealth {
  /* Stealth Mode Grey-Blue Theme */
  --theme-hue: 210;
  --theme-sat: 25%;
  --theme-light: 45%;
  --theme-color-rgb: 86, 116, 143;
}

/* --- RESET & BASICS --- */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  user-select: none;
}

body {
  background-color: var(--bg-dark);
  color: #e2e8f0;
  font-family: var(--font-body);
  font-size: 16px;
  overflow: hidden;
  height: 100vh;
  width: 100vw;
  position: relative;
}

/* --- HUD GRID BACKGROUND --- */
body::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: 
    linear-gradient(rgba(18, 24, 38, 0.98), rgba(18, 24, 38, 0.98)),
    linear-gradient(90deg, rgba(255,255,255,0.01) 1px, transparent 1px),
    linear-gradient(rgba(255,255,255,0.01) 1px, transparent 1px);
  background-size: 100% 100%, 40px 40px, 40px 40px;
  z-index: -2;
}

body::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%);
  background-size: 100% 4px;
  z-index: 100;
  pointer-events: none;
  opacity: 0.3;
}

.hud-vignette {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle, transparent 50%, rgba(0, 0, 0, 0.8) 100%);
  box-shadow: inset 0 0 100px rgba(var(--theme-color-rgb), 0.15);
  z-index: -1;
  pointer-events: none;
  transition: box-shadow var(--transition-speed) ease;
}

/* --- MAIN DASHBOARD LAYOUT --- */
.hud-container {
  display: grid;
  grid-template-columns: 320px 1fr 340px;
  grid-template-rows: 60px 1fr;
  height: 100vh;
  padding: 15px;
  gap: 15px;
  z-index: 10;
  position: relative;
}

/* --- TOP HEADER NAVIGATION --- */
header {
  grid-column: 1 / span 3;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid var(--theme-color-muted);
  background: var(--bg-panel);
  backdrop-filter: blur(10px);
  padding: 0 20px;
  border-radius: 8px;
  box-shadow: 0 4px 20px var(--theme-color-dim);
  text-shadow: 0 0 8px var(--theme-color-glow);
  transition: border var(--transition-speed) ease, box-shadow var(--transition-speed) ease;
}

.hud-title-wrap {
  display: flex;
  align-items: center;
  gap: 15px;
}

.hud-logo {
  font-family: var(--font-display);
  font-weight: 900;
  font-size: 1.5rem;
  letter-spacing: 2px;
  color: var(--theme-color);
  text-shadow: 0 0 10px var(--theme-color-glow);
  transition: color var(--transition-speed) ease;
}

.system-status-indicator {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  text-transform: uppercase;
  color: var(--theme-color);
  opacity: 0.8;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--theme-color);
  box-shadow: 0 0 8px var(--theme-color);
  animation: pulse-dot 1.5s infinite ease-in-out;
}

.hud-meta-info {
  display: flex;
  gap: 30px;
  font-family: var(--font-mono);
  font-size: 0.9rem;
  color: var(--theme-color);
}

/* --- GLASSMORPHIC PANELS --- */
.hud-panel {
  background: var(--bg-panel);
  border: 1px solid var(--theme-color-muted);
  backdrop-filter: blur(12px);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3);
  transition: border var(--transition-speed) ease, box-shadow var(--transition-speed) ease;
}

.hud-panel:hover {
  border-color: rgba(var(--theme-color-rgb), 0.4);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.4), 0 0 15px var(--theme-color-dim);
}

.panel-header {
  padding: 10px 15px;
  border-bottom: 1px solid var(--theme-color-muted);
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--theme-color);
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: hsla(var(--theme-hue), var(--theme-sat), var(--theme-light), 0.04);
}

.panel-header::after {
  content: "";
  display: block;
  width: 40px;
  height: 2px;
  background: var(--theme-color);
  box-shadow: 0 0 8px var(--theme-color);
}

.panel-body {
  padding: 15px;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 15px;
  overflow-y: auto;
}

.panel-body::-webkit-scrollbar, 
.terminal-output::-webkit-scrollbar,
.chat-messages::-webkit-scrollbar {
  width: 4px;
}
.panel-body::-webkit-scrollbar-thumb,
.terminal-output::-webkit-scrollbar-thumb,
.chat-messages::-webkit-scrollbar-thumb {
  background: var(--theme-color-muted);
  border-radius: 2px;
}

/* --- LEFT SIDEBAR --- */
.left-sidebar {
  grid-column: 1;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.metric-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.metric-label {
  display: flex;
  justify-content: space-between;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  text-transform: uppercase;
  color: #94a3b8;
}

.metric-value {
  color: var(--theme-color);
  font-weight: bold;
}

.progress-bar-bg {
  height: 8px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid rgba(var(--theme-color-rgb), 0.1);
}

.progress-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, rgba(var(--theme-color-rgb), 0.5), var(--theme-color));
  box-shadow: 0 0 10px var(--theme-color-glow);
  width: 0%;
  border-radius: 4px;
  transition: width 0.5s cubic-bezier(0.1, 0.8, 0.2, 1);
}

.core-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.core-card {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(var(--theme-color-rgb), 0.1);
  padding: 10px;
  border-radius: 6px;
  text-align: center;
  transition: all 0.3s;
}

.core-card:hover {
  background: rgba(var(--theme-color-rgb), 0.03);
  border-color: var(--theme-color-muted);
}

.core-num {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--theme-color);
}

.core-label {
  font-size: 0.7rem;
  text-transform: uppercase;
  color: #64748b;
  margin-top: 4px;
}

.action-btn {
  background: rgba(var(--theme-color-rgb), 0.05);
  border: 1px solid var(--theme-color-muted);
  color: var(--theme-color);
  font-family: var(--font-display);
  font-weight: bold;
  padding: 10px;
  border-radius: 4px;
  cursor: pointer;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-size: 0.8rem;
  transition: all 0.2s ease;
}

.action-btn:hover {
  background: rgba(var(--theme-color-rgb), 0.15);
  box-shadow: 0 0 10px var(--theme-color-glow);
  border-color: var(--theme-color);
}

.action-btn.active {
  background: var(--theme-color);
  color: var(--bg-dark);
  box-shadow: 0 0 15px var(--theme-color);
}

/* --- CENTER PANEL: ARC REACTOR & CHAT --- */
.center-hud {
  grid-column: 2;
  display: flex;
  flex-direction: column;
  gap: 15px;
  height: 100%;
}

.arc-container-card {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  min-height: 380px;
}

.hologram-element {
  position: absolute;
  pointer-events: none;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--theme-color);
  opacity: 0.4;
}

.hologram-top-left { top: 20px; left: 20px; text-align: left; }
.hologram-top-right { top: 20px; right: 20px; text-align: right; }
.hologram-bottom-left { bottom: 20px; left: 20px; text-align: left; }
.hologram-bottom-right { bottom: 20px; right: 20px; text-align: right; }

.arc-reactor-outer {
  width: 260px;
  height: 260px;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
}

.arc-reactor-ring {
  position: absolute;
  border-radius: 50%;
  border: 1px solid var(--theme-color-muted);
  transition: border-color var(--transition-speed) ease;
}

.ring-outer-most {
  width: 260px;
  height: 260px;
  border: 2px dashed var(--theme-color-muted);
  animation: rotate-clockwise 30s linear infinite;
}

.ring-outer-solid {
  width: 240px;
  height: 240px;
  border: 1px solid rgba(var(--theme-color-rgb), 0.2);
  box-shadow: inset 0 0 15px rgba(var(--theme-color-rgb), 0.1);
}

.ring-ticks {
  width: 220px;
  height: 220px;
  border: 8px dotted var(--theme-color);
  opacity: 0.5;
  animation: rotate-counter-clockwise 20s linear infinite;
}

.ring-hexagons {
  width: 190px;
  height: 190px;
  border: 3px double var(--theme-color-muted);
  animation: rotate-clockwise 15s linear infinite;
}

.ring-segments {
  width: 160px;
  height: 160px;
  border: 4px solid transparent;
  border-top-color: var(--theme-color);
  border-bottom-color: var(--theme-color);
  animation: rotate-counter-clockwise 8s ease-in-out infinite;
}

.ring-inner-glow {
  width: 120px;
  height: 120px;
  border: 2px solid var(--theme-color);
  box-shadow: 0 0 20px var(--theme-color), inset 0 0 20px var(--theme-color);
  background: rgba(var(--theme-color-rgb), 0.05);
  animation: pulse-ring 2s infinite ease-in-out;
}

.arc-core {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: radial-gradient(circle, #ffffff 30%, var(--theme-color) 70%);
  box-shadow: 0 0 35px 5px var(--theme-color), 0 0 15px #fff;
  z-index: 5;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: var(--font-display);
  font-weight: 900;
  font-size: 0.7rem;
  color: var(--bg-dark);
  text-shadow: 0 0 2px #fff;
  transition: all 0.3s ease;
}

.arc-reactor-outer:hover .arc-core {
  box-shadow: 0 0 45px 10px var(--theme-color), 0 0 20px #fff;
  transform: scale(1.05);
}

.arc-status-text {
  margin-top: 25px;
  font-family: var(--font-display);
  font-size: 1.1rem;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--theme-color);
  text-shadow: 0 0 10px var(--theme-color-glow);
  height: 25px;
}

.theme-selector-panel {
  padding: 10px 15px;
  display: flex;
  justify-content: center;
  gap: 15px;
  align-items: center;
}

.theme-chip {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  cursor: pointer;
  border: 2px solid transparent;
  transition: all 0.2s;
  position: relative;
}

.theme-chip::after {
  content: "";
  display: none;
  position: absolute;
  top: -5px;
  left: -5px;
  right: -5px;
  bottom: -5px;
  border: 1px solid var(--theme-color);
  border-radius: 50%;
}

.theme-chip.active::after {
  display: block;
}

.chip-cyan { background-color: hsl(185, 100%, 50%); }
.chip-red { background-color: hsl(0, 100%, 55%); }
.chip-amber { background-color: hsl(38, 100%, 50%); }
.chip-stealth { background-color: hsl(210, 25%, 45%); }

.chat-panel {
  flex: 0 0 220px;
  display: flex;
  flex-direction: column;
  height: 220px;
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.message {
  max-width: 85%;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 0.95rem;
  line-height: 1.4;
  word-wrap: break-word;
}

.message.jarvis {
  align-self: flex-start;
  background: rgba(var(--theme-color-rgb), 0.08);
  border-left: 3px solid var(--theme-color);
  color: #f1f5f9;
}

.message.user {
  align-self: flex-end;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #cbd5e1;
}

.chat-input-area {
  display: flex;
  padding: 8px;
  border-top: 1px solid var(--theme-color-muted);
  gap: 8px;
  background: rgba(0, 0, 0, 0.2);
}

.chat-input {
  flex: 1;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--theme-color-muted);
  border-radius: 4px;
  color: #fff;
  padding: 8px 12px;
  font-family: var(--font-body);
  font-size: 0.95rem;
  outline: none;
}

.chat-input:focus {
  border-color: var(--theme-color);
  box-shadow: 0 0 10px var(--theme-color-glow);
}

.send-btn {
  background: var(--theme-color);
  color: var(--bg-dark);
  border: none;
  font-family: var(--font-display);
  font-weight: bold;
  font-size: 0.8rem;
  padding: 0 15px;
  border-radius: 4px;
  cursor: pointer;
}

/* --- RIGHT SIDEBAR --- */
.right-sidebar {
  grid-column: 3;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.countdown-box {
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 5px 0;
}

.timer-circle {
  width: 90px;
  height: 90px;
  position: relative;
}

.timer-circle svg {
  transform: rotate(-90deg);
}

.timer-circle circle {
  fill: none;
  stroke-width: 6;
}

.timer-bg-circle {
  stroke: rgba(255, 255, 255, 0.05);
}

.timer-fill-circle {
  stroke: var(--theme-color);
  stroke-dasharray: 251.2;
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 1s linear, stroke var(--transition-speed) ease;
}

.timer-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1rem;
  color: var(--theme-color);
}

.countdown-labels {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.time-digit {
  font-family: var(--font-display);
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--theme-color);
  text-shadow: 0 0 10px var(--theme-color-glow);
}

.time-label {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  text-transform: uppercase;
  color: #64748b;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.task-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.01);
  border: 1px solid rgba(var(--theme-color-rgb), 0.05);
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s;
}

.task-item:hover {
  border-color: rgba(var(--theme-color-rgb), 0.2);
}

.task-checkbox {
  width: 14px;
  height: 14px;
  border: 1px solid var(--theme-color);
  border-radius: 2px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.task-item.completed .task-checkbox {
  background: var(--theme-color);
}

.task-item.completed .task-checkbox::after {
  content: "✓";
  color: var(--bg-dark);
  font-size: 9px;
  font-weight: bold;
}

.task-text {
  flex: 1;
  color: #cbd5e1;
}

.task-item.completed .task-text {
  text-decoration: line-through;
  color: #475569;
}

.add-task-row {
  display: flex;
  gap: 6px;
  margin-top: 5px;
}

.add-task-input {
  flex: 1;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--theme-color-muted);
  border-radius: 3px;
  padding: 6px 10px;
  color: #fff;
  font-size: 0.85rem;
  outline: none;
}

.add-task-btn {
  background: rgba(var(--theme-color-rgb), 0.1);
  border: 1px solid var(--theme-color-muted);
  color: var(--theme-color);
  padding: 0 10px;
  border-radius: 3px;
  cursor: pointer;
}

.terminal-panel {
  flex: 1;
  min-height: 180px;
}

.terminal-output {
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(var(--theme-color-rgb), 0.1);
  border-radius: 4px;
  padding: 10px;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: #38bdf8;
  height: 100%;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.log-line {
  line-height: 1.3;
}

.log-time {
  color: #64748b;
  margin-right: 6px;
}

.log-info { color: #38bdf8; }
.log-warn { color: #fbbf24; }
.log-err { color: #f87171; }
.log-success { color: #34d399; }

/* --- KEYFRAME ANIMATIONS --- */
@keyframes rotate-clockwise {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes rotate-counter-clockwise {
  from { transform: rotate(360deg); }
  to { transform: rotate(0deg); }
}

@keyframes pulse-ring {
  0% { transform: scale(1); opacity: 0.7; }
  50% { transform: scale(1.03); opacity: 1; }
  100% { transform: scale(1); opacity: 0.7; }
}

@keyframes pulse-dot {
  0% { opacity: 0.4; transform: scale(0.9); }
  50% { opacity: 1; transform: scale(1.15); }
  100% { opacity: 0.4; transform: scale(0.9); }
}

/* Audio Speaking Animation */
.speaking-anim .ring-inner-glow {
  animation: pulse-ring-rapid 0.4s infinite alternate ease-in-out;
}
.speaking-anim .ring-segments {
  animation: rotate-counter-clockwise 3s linear infinite;
}

@keyframes pulse-ring-rapid {
  0% { transform: scale(0.98); }
  100% { transform: scale(1.08); }
}

/* Listening Pulse */
.listening-anim .ring-ticks {
  animation: rotate-counter-clockwise 5s linear infinite;
  opacity: 0.9;
}

.red-alert-flash {
  animation: alert-flash-glow 1s infinite alternate ease-in-out;
}

@keyframes alert-flash-glow {
  0% { box-shadow: inset 0 0 30px rgba(255, 0, 0, 0.1); }
  100% { box-shadow: inset 0 0 100px rgba(255, 0, 0, 0.4); }
}

@media (max-width: 1024px) {
  .hud-container {
    grid-template-columns: 260px 1fr 280px;
  }
}
```

### File: `app.js`
```javascript
/**
 * J.A.R.V.I.S. HUD Core Controller
 * Hackathon Edition
 */

document.addEventListener("DOMContentLoaded", () => {
  // --- DOM ELEMENTS ---
  const body = document.body;
  const hudVignette = document.getElementById("hudVignette");
  const statusDot = document.getElementById("statusDot");
  const statusLabel = document.getElementById("statusLabel");
  const hudDate = document.getElementById("hudDate");
  const hudTime = document.getElementById("hudTime");

  // Metrics
  const cpuVal = document.getElementById("cpuVal");
  const cpuProgress = document.getElementById("cpuProgress");
  const ramVal = document.getElementById("ramVal");
  const ramProgress = document.getElementById("ramProgress");
  const tempVal = document.getElementById("tempVal");
  const tempProgress = document.getElementById("tempProgress");
  const batteryVal = document.getElementById("batteryVal");
  const batteryProgress = document.getElementById("batteryProgress");

  const networkLatency = document.getElementById("networkLatency");
  const uptimeCounter = document.getElementById("uptimeCounter");
  const fpsCounter = document.getElementById("fpsCounter");

  // Controls
  const btnDiagnose = document.getElementById("btnDiagnose");
  const btnAlert = document.getElementById("btnAlert");
  const btnStealth = document.getElementById("btnStealth");

  // Arc Reactor
  const arcReactor = document.getElementById("arcReactor");
  const arcReactorStatus = document.getElementById("arcReactorStatus");

  // Themes
  const themeChips = document.querySelectorAll(".theme-chip");

  // Chat
  const chatMessages = document.getElementById("chatMessages");
  const chatInput = document.getElementById("chatInput");
  const sendBtn = document.getElementById("sendBtn");

  // Timer
  const timerFill = document.getElementById("timerFill");
  const timerPercent = document.getElementById("timerPercent");
  const timerRemaining = document.getElementById("timerRemaining");

  // Tasks
  const taskList = document.getElementById("taskList");
  const newTaskInput = document.getElementById("newTaskInput");
  const addTaskBtn = document.getElementById("addTaskBtn");

  // Terminal
  const terminalOutput = document.getElementById("terminalOutput");

  // --- STATE ---
  let isDiagnosticsRunning = false;
  let activeTheme = "cyan";
  let uptimeSeconds = 0;
  let hackathonTimeLeft = 120 * 60; // 2 Hours in seconds
  const totalHackathonTime = 120 * 60; 
  let currentReactorState = "standby";

  // --- 1. SYSTEM INITIALIZATION & LOGS ---
  const bootLogs = [
    { type: "info", text: "Initializing J.A.R.V.I.S. Core Protocol..." },
    { type: "info", text: "Establishing secure neural interface connection..." },
    { type: "success", text: "Link established. Port SECURE_NET_PORT secured." },
    { type: "info", text: "Loading Gemma 4 Integration Modules..." },
    { type: "success", text: "Gemma 4 model nodes mapped successfully." },
    { type: "info", text: "Configuring audio and speech hooks..." },
    { type: "warn", text: "Audio engine: Wait state active (Awaiting Teammate Audio Module integration)." },
    { type: "info", text: "Bootstrapping holographic dashboard widgets..." },
    { type: "success", text: "Diagnostics online. Core Reactor active. Standby for instructions, Sir." }
  ];

  function addTerminalLog(type, text) {
    const now = new Date();
    const timeStr = now.toTimeString().split(" ")[0];
    
    const line = document.createElement("div");
    line.className = "log-line";
    line.innerHTML = `<span class="log-time">[${timeStr}]</span> <span class="log-${type}">[${type.toUpperCase()}] ${text}</span>`;
    
    terminalOutput.appendChild(line);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function playBootSequence() {
    bootLogs.forEach((log, index) => {
      setTimeout(() => {
        addTerminalLog(log.type, log.text);
      }, (index + 1) * 350);
    });
  }
  
  playBootSequence();

  // --- 2. TIME & DATE TICKER ---
  function updateTime() {
    const now = new Date();
    
    // Format Date
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    hudDate.textContent = `${day} / ${month} / ${year}`;
    
    // Format Time
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    hudTime.textContent = `${hours}:${minutes}:${seconds}`;

    // Update Uptime
    uptimeSeconds++;
    const uptimeMin = Math.floor(uptimeSeconds / 60);
    const uptimeSec = uptimeSeconds % 60;
    uptimeCounter.textContent = `${String(uptimeMin).padStart(2, '0')}:${String(uptimeSec).padStart(2, '0')}`;
  }
  setInterval(updateTime, 1000);
  updateTime();

  // --- 3. SIMULATED SYSTEM METRICS ---
  let baseCpu = 15;
  let baseRam = 3.2;
  let baseTemp = 42;

  function updateMetrics() {
    if (isDiagnosticsRunning) return;

    const cpuValNum = Math.min(100, Math.max(0, Math.floor(baseCpu + (Math.random() * 12 - 6))));
    const ramValNum = Math.min(16.0, Math.max(0, (baseRam + (Math.random() * 0.4 - 0.2)))).toFixed(1);
    const tempValNum = Math.min(90, Math.max(0, Math.floor(baseTemp + (Math.random() * 4 - 2))));
    
    cpuVal.textContent = `${cpuValNum}%`;
    cpuProgress.style.width = `${cpuValNum}%`;

    ramVal.textContent = `${ramValNum} GB`;
    const ramPercent = (ramValNum / 16.0) * 100;
    ramProgress.style.width = `${ramPercent}%`;

    tempVal.textContent = `${tempValNum}°C`;
    const tempPercent = (tempValNum / 90) * 100;
    tempProgress.style.width = `${tempPercent}%`;

    const ping = Math.floor(20 + Math.random() * 15);
    networkLatency.textContent = `${ping} ms`;

    const fps = Math.floor(58 + Math.random() * 3);
    fpsCounter.textContent = fps;
  }
  setInterval(updateMetrics, 2000);
  updateMetrics();

  function setupBatteryMonitor() {
    if (navigator.getBattery) {
      navigator.getBattery().then(battery => {
        function updateBatteryInfo() {
          const pct = Math.round(battery.level * 100);
          batteryVal.textContent = `${pct}%`;
          batteryProgress.style.width = `${pct}%`;
          if (battery.charging) batteryVal.textContent += " (⚡)";
        }
        updateBatteryInfo();
        battery.addEventListener("levelchange", updateBatteryInfo);
        battery.addEventListener("chargingchange", updateBatteryInfo);
      });
    } else {
      batteryVal.textContent = "100% (AC)";
      batteryProgress.style.width = "100%";
    }
  }
  setupBatteryMonitor();

  // --- 4. HACKATHON COUNTDOWN TIMER ---
  function updateCountdown() {
    if (hackathonTimeLeft <= 0) {
      timerRemaining.textContent = "00:00:00";
      timerPercent.textContent = "0%";
      timerFill.style.strokeDashoffset = 251.2;
      return;
    }
    hackathonTimeLeft--;
    const hrs = Math.floor(hackathonTimeLeft / 3600);
    const mins = Math.floor((hackathonTimeLeft % 3600) / 60);
    const secs = hackathonTimeLeft % 60;
    timerRemaining.textContent = `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    const fraction = hackathonTimeLeft / totalHackathonTime;
    timerPercent.textContent = `${Math.round(fraction * 100)}%`;
    timerFill.style.strokeDashoffset = 251.2 * (1 - fraction);
  }
  setInterval(updateCountdown, 1000);
  updateCountdown();

  // --- 5. THEME PROTOCOLS ---
  themeChips.forEach(chip => {
    chip.addEventListener("click", () => {
      changeTheme(chip.getAttribute("data-theme"));
    });
  });

  function changeTheme(themeName) {
    body.classList.remove("theme-cyan", "theme-red", "theme-amber", "theme-stealth");
    hudVignette.classList.remove("red-alert-flash");
    body.classList.add(`theme-${themeName}`);
    activeTheme = themeName;

    themeChips.forEach(c => c.classList.remove("active"));
    document.querySelector(`.chip-${themeName}`).classList.add("active");

    if (themeName === "cyan") {
      updateReactorState("standby");
      statusLabel.textContent = "System Standby";
      addTerminalLog("info", "Standard Cyan grid online. Mark-II operating parameters active.");
    } else if (themeName === "red") {
      updateReactorState("alert");
      statusLabel.textContent = "RED ALERT ACTIVE";
      hudVignette.classList.add("red-alert-flash");
      addTerminalLog("warn", "OVERRIDE ENGAGED: Tactical Red Alert Grid activated.");
    } else if (themeName === "amber") {
      updateReactorState("processing");
      statusLabel.textContent = "House Party Protocol";
      addTerminalLog("success", "SECURITY OVERRIDE: Protocol 'House Party' initialized.");
    } else if (themeName === "stealth") {
      updateReactorState("stealth");
      statusLabel.textContent = "Stealth Mode Engaged";
      addTerminalLog("info", "GRID SILENT: Thermal dissipation active.");
    }
  }

  // --- 6. ACTION CONTROLS & DIAGNOSTICS RUN ---
  btnDiagnose.addEventListener("click", () => {
    if (isDiagnosticsRunning) return;
    runDiagnosticProtocol();
  });

  btnAlert.addEventListener("click", () => { changeTheme("red"); });
  btnStealth.addEventListener("click", () => { changeTheme("stealth"); });

  function runDiagnosticProtocol() {
    isDiagnosticsRunning = true;
    btnDiagnose.classList.add("active");
    updateReactorState("processing");
    statusLabel.textContent = "Running Diagnostics...";
    addTerminalLog("info", "Diagnostic protocol initialized. Scanning modular system blocks...");

    const phases = [
      { t: 800, log: "Core power supply: STABLE. Output 1.21 GW.", cpu: 34, ram: 4.8, temp: 45 },
      { t: 1600, log: "Holographic grid buffer: Checked. Refresh locked to 60fps.", cpu: 67, ram: 7.2, temp: 53 },
      { t: 2400, log: "AI Cognitive Core (Gemma 4): Weights fully verified.", cpu: 94, ram: 11.8, temp: 72 },
      { t: 3200, log: "Speech subsystem: Voice link status FLOATING.", cpu: 45, ram: 8.5, temp: 64 },
      { t: 4000, log: "Suit diagnostics checklist: Checked.", cpu: 22, ram: 5.1, temp: 50 }
    ];

    phases.forEach(phase => {
      setTimeout(() => {
        addTerminalLog("success", `Diag Check: ${phase.log}`);
        cpuVal.textContent = `${phase.cpu}%`;
        cpuProgress.style.width = `${phase.cpu}%`;
        ramVal.textContent = `${phase.ram} GB`;
        ramProgress.style.width = `${(phase.ram / 16) * 100}%`;
        tempVal.textContent = `${phase.temp}°C`;
        tempProgress.style.width = `${(phase.temp / 90) * 100}%`;
      }, phase.t);
    });

    setTimeout(() => {
      isDiagnosticsRunning = false;
      btnDiagnose.classList.remove("active");
      changeTheme(activeTheme);
      addTerminalLog("success", "Diagnostics COMPLETE. System nominal.");
    }, 4500);
  }

  // --- 7. SUIT CHECKLIST ---
  function initTaskList() {
    taskList.querySelectorAll(".task-item").forEach(item => {
      item.addEventListener("click", () => toggleTask(item));
    });
  }

  function toggleTask(taskElement) {
    taskElement.classList.toggle("completed");
    const taskName = taskElement.querySelector(".task-text").textContent;
    if (taskElement.classList.contains("completed")) {
      addTerminalLog("success", `Checkpoint COMPLETED: "${taskName}" verified.`);
    } else {
      addTerminalLog("info", `Checkpoint PENDING: "${taskName}".`);
    }
  }

  function addNewTask() {
    const text = newTaskInput.value.trim();
    if (!text) return;
    const id = Date.now();
    const item = document.createElement("div");
    item.className = "task-item";
    item.setAttribute("data-id", id);
    item.innerHTML = `<div class="task-checkbox"></div><div class="task-text">${text}</div>`;
    item.addEventListener("click", () => toggleTask(item));
    taskList.appendChild(item);
    addTerminalLog("info", `New Suit Checkpoint registered: "${text}"`);
    newTaskInput.value = "";
  }
  addTaskBtn.addEventListener("click", addNewTask);
  newTaskInput.addEventListener("keydown", (e) => { if (e.key === "Enter") addNewTask(); });
  initTaskList();

  // --- 8. ARC REACTOR STATES ---
  arcReactor.addEventListener("click", () => {
    if (currentReactorState === "standby") {
      updateReactorState("listening");
      addTerminalLog("info", "Wake word detected. Listening...");
      setTimeout(() => {
        if (currentReactorState === "listening") {
          simulateJarvisReply("Voice inputs will appear here once speech-to-text is integrated by your partner, sir. In the meantime, I am fully accessible via the keyboard.");
        }
      }, 3500);
    } else if (currentReactorState === "listening" || currentReactorState === "speaking") {
      updateReactorState("standby");
    }
  });

  function updateReactorState(state) {
    currentReactorState = state;
    arcReactor.classList.remove("speaking-anim", "listening-anim");
    if (state === "standby") arcReactorStatus.textContent = "STANDBY";
    else if (state === "listening") { arcReactor.classList.add("listening-anim"); arcReactorStatus.textContent = "LISTENING"; }
    else if (state === "speaking") { arcReactor.classList.add("speaking-anim"); arcReactorStatus.textContent = "TRANSMITTING"; }
    else if (state === "alert") arcReactorStatus.textContent = "RED ALERT";
    else if (state === "stealth") arcReactorStatus.textContent = "STEALTH";
    else if (state === "processing") arcReactorStatus.textContent = "PROCESSING";
  }

  // --- 9. CONVERSATIONAL CORE ---
  function appendChatMessage(sender, text) {
    const msg = document.createElement("div");
    msg.className = `message ${sender}`;
    msg.textContent = text;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    addTerminalLog(sender === "user" ? "info" : "success", sender === "user" ? `User Query: "${text}"` : "JARVIS response transmitted.");
  }

  function simulateJarvisReply(text) {
    updateReactorState("speaking");
    JarvisSpeech.speak(text);
    const delay = Math.max(1000, text.split(" ").length * 120);
    setTimeout(() => {
      appendChatMessage("jarvis", text);
      setTimeout(() => { if (currentReactorState === "speaking") updateReactorState("standby"); }, 500);
    }, delay);
  }

  function handleUserCommand() {
    const text = chatInput.value.trim();
    if (!text) return;
    appendChatMessage("user", text);
    chatInput.value = "";
    parseCommand(text);
  }

  function parseCommand(cmd) {
    const cleanCmd = cmd.toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()?]/g,"").trim();
    if (cleanCmd === "help") {
      simulateJarvisReply("Available protocols: 'diagnose', 'alert', 'stealth', 'cyan', 'clear', or type regular text to discuss the hackathon.");
    } else if (cleanCmd === "diagnose" || cleanCmd === "run diagnostics") {
      simulateJarvisReply("Initializing diagnostic checks immediately.");
      runDiagnosticProtocol();
    } else if (cleanCmd === "alert" || cleanCmd === "red alert") {
      changeTheme("red");
      simulateJarvisReply("Tactical Red Alert Grid activated.");
    } else if (cleanCmd === "stealth" || cleanCmd === "stealth protocol") {
      changeTheme("stealth");
      simulateJarvisReply("Engaging stealth protocol.");
    } else if (cleanCmd === "cyan" || cleanCmd === "standard mode") {
      changeTheme("cyan");
      simulateJarvisReply("Reverting systems to nominal Cyan configuration.");
    } else if (cleanCmd === "clear") {
      terminalOutput.innerHTML = "";
      addTerminalLog("success", "Console feed cleared.");
      simulateJarvisReply("Terminal log cleared, sir.");
    } else if (cleanCmd === "uptime") {
      simulateJarvisReply(`We have been operational for ${Math.floor(uptimeSeconds / 60)}m ${uptimeSeconds % 60}s, sir.`);
    } else if (cleanCmd.includes("self destruct")) {
      changeTheme("red");
      simulateJarvisReply("Self destruct protocol initiated. Just joking, sir.");
    } else {
      generateGemmaResponse(cmd);
    }
  }

  const gemmaReplies = [
    "I've analyzed your hackathon codebase. If you need helper modules, I can generate structure blueprints.",
    "A fine approach, sir. Would you like me to construct an optimized API integration wrapper for our project?",
    "Fascinating problem, sir. I recommend reviewing your async callbacks, as they seem to have a minor bottleneck.",
    "I'm keeping tracking of the clock. We have ample time left, provided we focus on core features first."
  ];

  function generateGemmaResponse() {
    updateReactorState("processing");
    setTimeout(() => {
      simulateJarvisReply(gemmaReplies[Math.floor(Math.random() * gemmaReplies.length)]);
    }, 1500);
  }

  sendBtn.addEventListener("click", handleUserCommand);
  chatInput.addEventListener("keydown", (e) => { if (e.key === "Enter") handleUserCommand(); });

  // --- TEAMMATES SPEECH INTEGRATION HOOKS ---
  window.JarvisSpeech = {
    speak: function(text) {
      console.log(`[SPEECH OUT] speak: "${text}"`);
    },
    onStartListening: function() {
      updateReactorState("listening");
      addTerminalLog("info", "Voice input engine: Listening state active.");
    },
    onReceivedVoiceInput: function(finalTranscript) {
      updateReactorState("standby");
      appendChatMessage("user", finalTranscript);
      parseCommand(finalTranscript);
    },
    onStartSpeaking: function() { updateReactorState("speaking"); },
    onStopSpeaking: function() { if (currentReactorState === "speaking") updateReactorState("standby"); }
  };
});
```
