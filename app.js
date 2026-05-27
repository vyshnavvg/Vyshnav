/**
 * J.A.R.V.I.S. HUD Core Controller
 * Hackathon Edition
 */

// --- RADIAL PARTICLE SYSTEM (Google Antigravity style) ---
class RadialPixel {
  constructor(canvas) {
    this.canvas = canvas;
    this.reset(true);
  }

  reset(init = false) {
    // Start at a random radius from center
    this.r = init ? Math.random() * Math.max(this.canvas.width, this.canvas.height) * 0.7 : Math.random() * 40 + 10;
    this.theta = Math.random() * Math.PI * 2;
    
    this.size = Math.random() * 1.5 + 1.2; // pixel width
    this.length = Math.random() * 6 + 3; // pixel dash length
    
    // Orbit parameters: speed decreases with distance
    this.orbitSpeed = (Math.random() * 0.08 + 0.03) / (this.r * 0.005 + 1); 
    this.radialSpeed = Math.random() * 0.3 + 0.15; // slow drift outwards
    
    this.alpha = init ? Math.random() * 0.4 + 0.1 : 0.01;
    this.maxAlpha = Math.random() * 0.5 + 0.2;
    this.fadeSpeed = Math.random() * 0.004 + 0.002;
    this.angleOffset = (Math.random() - 0.5) * 0.25; 
    
    const colors = [
      'rgba(0, 191, 255, ',  // Deep Sky Blue
      'rgba(0, 242, 254, ',  // Cyan/Blue
      'rgba(30, 144, 255, ', // Dodger Blue
      'rgba(56, 189, 248, ', // Sky Light Blue
      'rgba(99, 102, 241, '  // Indigo
    ];
    this.baseColor = colors[Math.floor(Math.random() * colors.length)];
  }

  update() {
    this.theta += this.orbitSpeed;
    this.r += this.radialSpeed;
    
    // Fade in
    if (this.alpha < this.maxAlpha) {
      this.alpha += this.fadeSpeed;
    }
    
    // Boundary fade out and recycle
    const maxRadius = Math.max(this.canvas.width, this.canvas.height) * 0.75;
    if (this.r > maxRadius) {
      this.alpha -= 0.015;
      if (this.alpha <= 0) {
        this.reset(false);
      }
    }
  }

  draw(ctx) {
    const centerX = this.canvas.width / 2;
    const centerY = this.canvas.height / 2;
    
    const x = centerX + Math.cos(this.theta) * this.r;
    const y = centerY + Math.sin(this.theta) * this.r;
    
    if (x < -50 || x > this.canvas.width + 50 || y < -50 || y > this.canvas.height + 50) {
      return;
    }
    
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(this.theta + Math.PI / 2 + this.angleOffset);
    ctx.fillStyle = this.baseColor + Math.max(0, Math.min(1, this.alpha)) + ')';
    ctx.fillRect(-this.size / 2, -this.length / 2, this.size, this.length);
    ctx.restore();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Initialize particles
  initPixelParticles();

  function initPixelParticles() {
    const canvas = document.getElementById("pixelCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let particles = [];
    const maxParticles = 140;

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (particles.length === 0) {
        for (let i = 0; i < maxParticles; i++) {
          particles.push(new RadialPixel(canvas));
        }
      }
    }

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        p.update();
        p.draw(ctx);
      });
      
      requestAnimationFrame(animate);
    }
    animate();
  }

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
  let speechSpeakingActive = false;
  let currentReactorState = "standby"; // standby, listening, speaking, alert, stealth, processing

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
    if (isDiagnosticsRunning) return; // Diagnostics override controls metrics during execution

    // Generate natural fluctuations
    const cpuValNum = Math.min(100, Math.max(0, Math.floor(baseCpu + (Math.random() * 12 - 6))));
    const ramValNum = Math.min(16.0, Math.max(0, (baseRam + (Math.random() * 0.4 - 0.2)))).toFixed(1);
    const tempValNum = Math.min(90, Math.max(0, Math.floor(baseTemp + (Math.random() * 4 - 2))));
    
    // Update CPU DOM
    cpuVal.textContent = `${cpuValNum}%`;
    cpuProgress.style.width = `${cpuValNum}%`;

    // Update RAM DOM (Max 16GB)
    ramVal.textContent = `${ramValNum} GB`;
    const ramPercent = (ramValNum / 16.0) * 100;
    ramProgress.style.width = `${ramPercent}%`;

    // Update Temp DOM
    tempVal.textContent = `${tempValNum}°C`;
    const tempPercent = (tempValNum / 90) * 100;
    tempProgress.style.width = `${tempPercent}%`;

    // Network Ping Simulated
    const ping = Math.floor(20 + Math.random() * 15);
    networkLatency.textContent = `${ping} ms`;

    // FPS Counter Subtle Fluctuation
    const fps = Math.floor(58 + Math.random() * 3);
    fpsCounter.textContent = fps;
  }
  setInterval(updateMetrics, 2000);
  updateMetrics();

  // HTML5 Battery API Integration
  function setupBatteryMonitor() {
    if (navigator.getBattery) {
      navigator.getBattery().then(battery => {
        function updateBatteryInfo() {
          const pct = Math.round(battery.level * 100);
          batteryVal.textContent = `${pct}%`;
          batteryProgress.style.width = `${pct}%`;
          
          if (battery.charging) {
            batteryVal.textContent += " (⚡)";
          }
        }
        updateBatteryInfo();
        battery.addEventListener("levelchange", updateBatteryInfo);
        battery.addEventListener("chargingchange", updateBatteryInfo);
      });
    } else {
      // Fallback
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
      timerFill.style.strokeDashoffset = 251.2; // Full stroke offset
      return;
    }

    hackathonTimeLeft--;
    
    const hrs = Math.floor(hackathonTimeLeft / 3600);
    const mins = Math.floor((hackathonTimeLeft % 3600) / 60);
    const secs = hackathonTimeLeft % 60;
    
    timerRemaining.textContent = `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    
    // Circle progress calculation
    const fraction = hackathonTimeLeft / totalHackathonTime;
    const pct = Math.round(fraction * 100);
    timerPercent.textContent = `${pct}%`;
    
    // SVG stroke-dashoffset goes from 0 (100% full) to 251.2 (0% empty)
    const offset = 251.2 * (1 - fraction);
    timerFill.style.strokeDashoffset = offset;
  }
  setInterval(updateCountdown, 1000);
  updateCountdown();

  // --- 5. THEME PROTOCOLS ---
  themeChips.forEach(chip => {
    chip.addEventListener("click", () => {
      const theme = chip.getAttribute("data-theme");
      changeTheme(theme);
    });
  });

  function changeTheme(themeName) {
    // Remove previous themes
    body.classList.remove("theme-cyan", "theme-red", "theme-amber", "theme-stealth");
    hudVignette.classList.remove("red-alert-flash");
    
    // Add new theme
    body.classList.add(`theme-${themeName}`);
    activeTheme = themeName;

    // Adjust chips visual state
    themeChips.forEach(c => c.classList.remove("active"));
    document.querySelector(`.chip-${themeName}`).classList.add("active");

    // Clear alert classes if changing away from alert
    if (themeName !== "red") {
      statusDot.style.backgroundColor = "";
      statusDot.style.boxShadow = "";
    }

    // Diagnostics & logs matching protocols
    if (themeName === "cyan") {
      updateReactorState("standby");
      statusLabel.textContent = "System Standby";
      addTerminalLog("info", "Standard Cyan grid online. Mark-II operating parameters active.");
    } else if (themeName === "red") {
      updateReactorState("alert");
      statusLabel.textContent = "RED ALERT ACTIVE";
      hudVignette.classList.add("red-alert-flash");
      addTerminalLog("warn", "OVERRIDE ENGAGED: Tactical Red Alert Grid activated. Safety limitations bypassed.");
    } else if (themeName === "amber") {
      updateReactorState("processing");
      statusLabel.textContent = "House Party Protocol";
      addTerminalLog("success", "SECURITY OVERRIDE: Protocol 'House Party' initialized. Autonomous units ready.");
    } else if (themeName === "stealth") {
      updateReactorState("stealth");
      statusLabel.textContent = "Stealth Mode Engaged";
      addTerminalLog("info", "GRID SILENT: Thermal dissipation active. Emitter signature minimized.");
    }
  }

  // --- 6. ACTION CONTROLS & DIAGNOSTICS RUN ---
  btnDiagnose.addEventListener("click", () => {
    if (isDiagnosticsRunning) return;
    runDiagnosticProtocol();
  });

  btnAlert.addEventListener("click", () => {
    changeTheme("red");
  });

  btnStealth.addEventListener("click", () => {
    changeTheme("stealth");
  });

  function runDiagnosticProtocol() {
    isDiagnosticsRunning = true;
    btnDiagnose.classList.add("active");
    updateReactorState("processing");
    statusLabel.textContent = "Running Diagnostics...";
    addTerminalLog("info", "Diagnostic protocol initialized. Scanning modular system blocks...");

    // Diagnostic phase intervals (Simulating testing suite checks)
    const phases = [
      { t: 800, log: "Core power supply: STABLE. Output 1.21 Gigawatts.", cpu: 34, ram: 4.8, temp: 45 },
      { t: 1600, log: "Holographic grid buffer: Checked. Rendering refresh locked to 60fps.", cpu: 67, ram: 7.2, temp: 53 },
      { t: 2400, log: "AI Cognitive Core (Gemma 4): Synaptic weights fully loaded and verified.", cpu: 94, ram: 11.8, temp: 72 },
      { t: 3200, log: "Awaiting speech subsystem. Voice link connection status: FLOATING.", cpu: 45, ram: 8.5, temp: 64 },
      { t: 4000, log: "Suit diagnostics checklist: Checked. All tasks indexed correctly.", cpu: 22, ram: 5.1, temp: 50 }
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
      changeTheme(activeTheme); // revert back to active theme status
      addTerminalLog("success", "Full System Integrity Diagnostics COMPLETE. Status: nominal.");
    }, 4500);
  }

  // --- 7. SUIT SYSTEMS CHECKLIST (TASK MANAGER) ---
  function initTaskList() {
    // Add event listener to exist items
    const items = taskList.querySelectorAll(".task-item");
    items.forEach(item => {
      item.addEventListener("click", () => toggleTask(item));
    });
  }

  function toggleTask(taskElement) {
    taskElement.classList.toggle("completed");
    const taskName = taskElement.querySelector(".task-text").textContent;
    const isCompleted = taskElement.classList.contains("completed");
    
    if (isCompleted) {
      addTerminalLog("success", `Checkpoint COMPLETED: "${taskName}" verified.`);
    } else {
      addTerminalLog("info", `Checkpoint PENDING: "${taskName}" reassigned.`);
    }
  }

  function addNewTask() {
    const text = newTaskInput.value.trim();
    if (!text) return;

    const id = Date.now();
    const item = document.createElement("div");
    item.className = "task-item";
    item.setAttribute("data-id", id);
    item.innerHTML = `
      <div class="task-checkbox"></div>
      <div class="task-text">${text}</div>
    `;

    item.addEventListener("click", () => toggleTask(item));
    taskList.appendChild(item);
    
    addTerminalLog("info", `New Suit Checkpoint registered: "${text}"`);
    newTaskInput.value = "";
  }

  addTaskBtn.addEventListener("click", addNewTask);
  newTaskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addNewTask();
  });
  initTaskList();

  // --- 8. ARC REACTOR INTERACTIVE STATES & ANIMATIONS ---
  arcReactor.addEventListener("click", () => {
    // Trigger "Listening" simulation toggle
    if (currentReactorState === "standby") {
      updateReactorState("listening");
      addTerminalLog("info", "Wake word detected. Listening for user vocal command...");
      
      // Simulate Jarvis hearing something after 3 seconds, responding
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
    
    // Clear anim classes
    arcReactor.classList.remove("speaking-anim", "listening-anim");
    
    if (state === "standby") {
      arcReactorStatus.textContent = "STANDBY";
    } else if (state === "listening") {
      arcReactor.classList.add("listening-anim");
      arcReactorStatus.textContent = "LISTENING";
    } else if (state === "speaking") {
      arcReactor.classList.add("speaking-anim");
      arcReactorStatus.textContent = "TRANSMITTING";
    } else if (state === "alert") {
      arcReactorStatus.textContent = "RED ALERT";
    } else if (state === "stealth") {
      arcReactorStatus.textContent = "STEALTH";
    } else if (state === "processing") {
      arcReactorStatus.textContent = "PROCESSING";
    }
  }

  // --- 9. CONVERSATIONAL CORE (CHAT HUB & COMMAND PARSER) ---
  function appendChatMessage(sender, text) {
    const msg = document.createElement("div");
    msg.className = `message ${sender}`;
    msg.textContent = text;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Log user inputs
    if (sender === "user") {
      addTerminalLog("info", `User Query: "${text}"`);
    } else if (sender === "jarvis") {
      addTerminalLog("success", "JARVIS output transmitted.");
    }
  }

  function simulateJarvisReply(text) {
    updateReactorState("speaking");
    
    // Teammate Speech Hook: TTS Output
    window.JarvisSpeech.speak(text);

    // Simulate typing delay based on word count
    const words = text.split(" ").length;
    const delay = Math.max(1000, words * 120);

    setTimeout(() => {
      appendChatMessage("jarvis", text);
      
      // Stop speaking state visualizer after a short buffer
      setTimeout(() => {
        if (currentReactorState === "speaking") {
          updateReactorState("standby");
        }
      }, 500);
    }, delay);
  }

  async function handleUserCommand() {
    const text = chatInput.value.trim();
    if (!text) return;

    appendChatMessage("user", text);
    chatInput.value = "";

    // Parse commands locally or route to Ollama model
    await parseCommand(text);
  }

  async function parseCommand(cmd) {
    const cleanCmd = cmd.toLowerCase().replace(/[.,\/#!$%^&*;:{}=\-_`~()?]/g, "").trim();

    // Jarvis specific Easter Eggs / Control mappings
    if (cleanCmd === "help") {
      simulateJarvisReply("Available protocols: 'diagnose' to run diagnostics, 'alert' to trigger red alert, 'stealth' for silent running, 'cyan' to revert to standard configuration, 'clear' to empty this feed, or type regular text to discuss the hackathon.");
    } else if (cleanCmd === "diagnose" || cleanCmd === "run diagnostics") {
      simulateJarvisReply("Understood. Initializing diagnostic checks immediately.");
      runDiagnosticProtocol();
    } else if (cleanCmd === "alert" || cleanCmd === "red alert") {
      changeTheme("red");
      simulateJarvisReply("Security perimeter breached. Bypassing safety regulations. Red Alert protocol engaged.");
    } else if (cleanCmd === "stealth" || cleanCmd === "stealth protocol" || cleanCmd === "stealth mode") {
      changeTheme("stealth");
      simulateJarvisReply("Engaging stealth protocol. Dimming system telemetry. Scanning signatures restricted.");
    } else if (cleanCmd === "cyan" || cleanCmd === "standard mode") {
      changeTheme("cyan");
      simulateJarvisReply("Reverting systems to nominal Cyan configuration. Grid stabilized.");
    } else if (cleanCmd === "clear" || cleanCmd === "clear terminal" || cleanCmd === "clear log") {
      terminalOutput.innerHTML = "";
      addTerminalLog("success", "Console feed cleared by administrative override.");
      simulateJarvisReply("Terminal log cleared, sir.");
    } else if (cleanCmd === "uptime") {
      simulateJarvisReply(`We have been operational for ${Math.floor(uptimeSeconds / 60)} minutes and ${uptimeSeconds % 60} seconds, sir.`);
    } else if (cleanCmd.includes("self destruct")) {
      changeTheme("red");
      simulateJarvisReply("Self destruct protocol initiated. Just joking, sir. Though I suggest not testing that boundary during a live hackathon.");
    } else if (cleanCmd.includes("weather") || cleanCmd.includes("temperature outside")) {
      simulateJarvisReply("Local satellite scans indicate pleasant hackathon weather, though I suspect the temperature inside the coding arena is rising, sir.");
    } else if (cleanCmd.includes("iron man") || cleanCmd.includes("tony stark") || cleanCmd.includes("stark")) {
      simulateJarvisReply("Mr. Stark is currently unavailable. He left instructions for you to build outstanding code for the Gemma 4 competition.");
    } else {
      // Use local Ollama model for general queries
      await generateGemmaResponse(cmd);
    }
  }

  // Fetch response from local Ollama model
  async function generateGemmaResponse(prompt) {
    updateReactorState("processing");
    try {
      const response = await fetch("http://localhost:11434/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: "gamma-4-eb2", prompt })
      });
      if (!response.ok) throw new Error(`Ollama API error: ${response.status}`);
      const data = await response.json();
      // Ollama returns { response: "..." }
      const reply = data.response || data.output || "";
      simulateJarvisReply(reply.trim());
    } catch (err) {
      console.error(err);
      simulateJarvisReply("Sorry, I couldn't reach the local AI model.");
    }
  }

  sendBtn.addEventListener("click", handleUserCommand);
  chatInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleUserCommand();
  });


  // ==========================================
  // --- TEAMMATES SPEECH INTEGRATION HOOKS ---
  // ==========================================
  
  /**
   * These hooks are exposed globally so that your teammate
   * can easily plug their Web Speech API or voice engines
   * into your beautiful dashboard elements!
   */
  window.JarvisSpeech = {
    /**
     * Triggered by Jarvis whenever he outputs text.
     * Teammate should put their Text-to-Speech logic here.
     * @param {string} text - The speech output text.
     */
    speak: function(text) {
      console.log(`[SPEECH INTERFACE OUT] Jarvis wants to speak: "${text}"`);
      
      // --- EXAMPLE SPEECH SYNTHESIS IMPLEMENTATION ---
      // Your teammate can uncomment and enhance this block:
      /*
      if ('speechSynthesis' in window) {
        // Cancel any active speech
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Find a British voice if possible to sound like Paul Bettany's Jarvis
        const voices = window.speechSynthesis.getVoices();
        const britishVoice = voices.find(v => v.lang.includes("GB") || v.name.includes("British") || v.name.includes("UK"));
        if (britishVoice) {
          utterance.voice = britishVoice;
        }
        
        utterance.rate = 1.0;  // Normal speed
        utterance.pitch = 0.95; // Slightly lower pitch for robotic refinement
        
        // Synced dashboard animations!
        utterance.onstart = () => {
          window.JarvisSpeech.onStartSpeaking();
        };
        utterance.onend = () => {
          window.JarvisSpeech.onStopSpeaking();
        };
        
        window.speechSynthesis.speak(utterance);
      }
      */
    },

    /**
     * Call this function when Speech-to-Text hears the word "Jarvis" or when
     * user triggers listening mode. This sets the Arc Reactor to active glow state.
     */
    onStartListening: function() {
      updateReactorState("listening");
      addTerminalLog("info", "Voice input engine: Listening state active.");
    },

    /**
     * Call this when voice recognition receives an answer and stops recording.
     * @param {string} finalTranscript - The text heard from the user's voice.
     */
    async onReceivedVoiceInput(finalTranscript) {
      updateReactorState("standby");
      appendChatMessage("user", finalTranscript);
      await parseCommand(finalTranscript);
    },

    /**
     * Call this to programmatically animate the Arc Reactor when speech is playing.
     */
    onStartSpeaking: function() {
      updateReactorState("speaking");
    },

    /**
     * Call this when speech stops playing to return the Arc Reactor to standby.
     */
    onStopSpeaking: function() {
      if (currentReactorState === "speaking") {
        updateReactorState("standby");
      }
    }
  };

  addTerminalLog("success", "Speech API Interface Hooks exposed on 'window.JarvisSpeech'.");
});
