/**
 * Sharada Yallappa Kalal - Portfolio Interactive Controller
 * Features: Web Audio API sound synthesis, Canvas Neural Particle Hero,
 * YOLOv8 Edge Vision Simulator, SpotifyCares RAG Playground, IoT Hazard Router,
 * Interactive Hacker CLI Terminal, Project Filtering, and Deep-Dive Modals.
 */
(function() {
  'use strict';

  var EMAIL = "sharadakalal157@gmail.com";
  var root = document.documentElement;
  var RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ==========================================
  // 1. WEB AUDIO API SYNTHESIZER (No files needed)
  // ==========================================
  var audioCtx = null;
  var soundEnabled = false;

  function initAudio() {
    if (!audioCtx) {
      var AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) audioCtx = new AudioContext();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playTone(freq, type, duration, vol) {
    if (!soundEnabled) return;
    try {
      initAudio();
      if (!audioCtx) return;
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(vol || 0.04, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {}
  }

  function playSound(name) {
    if (!soundEnabled) return;
    switch (name) {
      case 'click':
        playTone(540, 'triangle', 0.04, 0.03);
        break;
      case 'beep':
        playTone(880, 'square', 0.12, 0.04);
        break;
      case 'chime':
        playTone(523.25, 'sine', 0.1, 0.04);
        setTimeout(function() { playTone(659.25, 'sine', 0.1, 0.04); }, 80);
        setTimeout(function() { playTone(783.99, 'sine', 0.16, 0.05); }, 160);
        break;
      case 'terminal':
        playTone(380, 'sine', 0.03, 0.02);
        break;
      case 'scan':
        playTone(400, 'sawtooth', 0.08, 0.03);
        setTimeout(function() { playTone(600, 'sine', 0.1, 0.03); }, 70);
        break;
    }
  }

  var soundBtn = document.getElementById("sound-btn");
  var svgMuted = '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
  var svgUnmuted = '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
  if (soundBtn) {
    soundBtn.onclick = function() {
      soundEnabled = !soundEnabled;
      soundBtn.innerHTML = soundEnabled ? svgUnmuted : svgMuted;
      soundBtn.classList.toggle("active", soundEnabled);
      if (soundEnabled) {
        initAudio();
        playSound('chime');
        showToast("Audio feedback enabled");
      } else {
        showToast("Audio feedback muted");
      }
    };
  }

  // ==========================================
  // 2. CURSOR SPOTLIGHT EFFECT
  // ==========================================
  var spotlight = document.getElementById("cursor-spotlight");
  if (spotlight && !RM) {
    var mouseX = window.innerWidth / 2;
    var mouseY = window.innerHeight / 2;
    var curX = mouseX, curY = mouseY;

    window.addEventListener("pointermove", function(e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }, { passive: true });

    function renderSpotlight() {
      curX += (mouseX - curX) * 0.15;
      curY += (mouseY - curY) * 0.15;
      spotlight.style.left = curX + "px";
      spotlight.style.top = curY + "px";
      requestAnimationFrame(renderSpotlight);
    }
    renderSpotlight();
  }

  // ==========================================
  // 3. TOAST NOTIFICATIONS
  // ==========================================
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function() {
      toastEl.classList.remove("on");
    }, 2200);
  }

  // ==========================================
  // 4. THEME SWITCHER WITH LOCALSTORAGE
  // ==========================================
  var themeBtn = document.getElementById("theme");
  var savedTheme = localStorage.getItem("portfolio_theme");
  if (savedTheme) {
    root.setAttribute("data-theme", savedTheme);
  }
  if (themeBtn) {
    themeBtn.onclick = function() {
      var current = root.getAttribute("data-theme") || 
        (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
      var next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("portfolio_theme", next);
      playSound('click');
      showToast("Theme switched to " + next + " mode");
    };
  }

  // ==========================================
  // 5. COPY EMAIL ACTIONS
  // ==========================================
  function copyEmailAction() {
    playSound('chime');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL).then(function() {
        showToast("Copied to clipboard: " + EMAIL);
      }).catch(function() {
        showToast("Email: " + EMAIL);
      });
    } else {
      showToast("Email: " + EMAIL);
    }
  }

  var copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) copyBtn.onclick = copyEmailAction;
  var avatarStatus = document.getElementById("avatar-status");
  if (avatarStatus) avatarStatus.onclick = copyEmailAction;
  var avatarFrame = document.getElementById("avatar-frame");
  if (avatarFrame) avatarFrame.onclick = copyEmailAction;

  // ==========================================
  // 6. SCROLL PROGRESS & ACTIVE NAV HIGHLIGHT
  // ==========================================
  var prog = document.getElementById('prog');
  var navLinks = document.querySelectorAll('.links a');
  var sections = document.querySelectorAll('section, .hero');

  function updateScroll() {
    var h = document.documentElement;
    var st = h.scrollTop || document.body.scrollTop;
    var sh = h.scrollHeight - h.clientHeight;
    if (prog) {
      prog.style.width = ((st / Math.max(1, sh)) * 100) + '%';
    }

    // Active link spy
    var currentSection = '';
    sections.forEach(function(sec) {
      var top = sec.offsetTop - 120;
      if (st >= top) {
        currentSection = sec.getAttribute('id') || '';
      }
    });

    navLinks.forEach(function(link) {
      var href = link.getAttribute('href') || '';
      if (href === '#' + currentSection) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  // ==========================================
  // 7. HERO ROLE TYPING ANIMATION
  // ==========================================
  var roles = [
    'AI & Machine Learning Engineer',
    'Real-Time Computer Vision Developer',
    'GenAI & RAG Pipeline Builder',
    'Edge IoT & Distributed Systems Developer'
  ];
  var roleEl = document.getElementById('role');
  var roleIdx = 0, charIdx = 0, isDeleting = false;

  if (roleEl) {
    if (RM) {
      roleEl.textContent = roles[0];
    } else {
      function typeLoop() {
        var full = roles[roleIdx];
        var speed = isDeleting ? 30 : 65;
        charIdx += isDeleting ? -1 : 1;
        roleEl.textContent = full.slice(0, charIdx);

        if (!isDeleting && charIdx === full.length) {
          isDeleting = true;
          speed = 1800; // Pause at end
        } else if (isDeleting && charIdx === 0) {
          isDeleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          speed = 350;
        }
        setTimeout(typeLoop, speed);
      }
      typeLoop();
    }
  }

  // ==========================================
  // 8. INTERACTIVE STATS NUMBER COUNTER
  // ==========================================
  var numObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (!entry.isIntersecting) return;
      numObserver.unobserve(entry.target);
      var el = entry.target;
      var targetNum = +el.dataset.n;
      var suffix = el.dataset.s || "";
      var isDecimal = targetNum % 1 !== 0;
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / 1400, 1);
        var easeOut = 1 - Math.pow(1 - progress, 3);
        var current = targetNum * easeOut;
        el.textContent = (isDecimal ? current.toFixed(1) : Math.round(current).toLocaleString("en-US")) + suffix;
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      }
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll("[data-n]").forEach(function(el) {
    var suffix = el.dataset.s || "";
    var num = +el.dataset.n;
    if (RM) {
      el.textContent = (num % 1 !== 0 ? num.toFixed(1) : num.toLocaleString("en-US")) + suffix;
    } else {
      el.textContent = "0" + suffix;
      numObserver.observe(el);
    }
  });

  // ==========================================
  // 9. MARQUEE TECH TICKER
  // ==========================================
  var techStack = [
    'Python', 'YOLOv8', 'OpenCV', 'TensorRT', 'NVIDIA Jetson', 'MQTT', 
    'Groq LLM', 'Sentence-Transformers', 'RAG Pipelines', 'Docker',
    'ESP32', 'Arduino', 'React.js', 'MySQL', 'Scikit-learn', 'Pandas', 
    'NumPy', 'Git', 'Streamlit', 'C++', 'Java'
  ];
  var mqi = document.getElementById('mqi');
  if (mqi) {
    var doubled = techStack.concat(techStack);
    mqi.innerHTML = doubled.map(function(t) {
      return '<span data-tech="' + t + '">' + t + '</span>';
    }).join('');

    mqi.querySelectorAll('span').forEach(function(span) {
      span.onclick = function() {
        playSound('click');
        showToast("Technology: " + this.textContent);
      };
    });
  }

  // ==========================================
  // 10. RAILWAY SYSTEM FLOW STEPPER & AUTO-PLAY
  // ==========================================
  var flowBtns = document.querySelectorAll('.flow button');
  var flowDesc = document.getElementById('fd');
  var flowAutoBtn = document.getElementById('flow-autoplay-btn');
  var flowInterval = null;
  var currentFlowIdx = 0;

  function activateFlowStep(idx) {
    if (!flowBtns.length || !flowDesc) return;
    currentFlowIdx = idx % flowBtns.length;
    var btn = flowBtns[currentFlowIdx];
    flowBtns.forEach(function(b) {
      b.setAttribute('aria-pressed', 'false');
      b.setAttribute('aria-selected', 'false');
      b.classList.remove('auto-pulse');
    });
    btn.setAttribute('aria-pressed', 'true');
    btn.setAttribute('aria-selected', 'true');
    if (flowInterval) btn.classList.add('auto-pulse');
    flowDesc.style.opacity = '0';
    setTimeout(function() {
      flowDesc.textContent = btn.dataset.t;
      flowDesc.style.opacity = '1';
    }, 120);
  }

  function stopFlowAutoplay() {
    if (flowInterval) {
      clearInterval(flowInterval);
      flowInterval = null;
      flowBtns.forEach(function(b) { b.classList.remove('auto-pulse'); });
      if (flowAutoBtn) flowAutoBtn.textContent = 'Auto-Play Pipeline';
    }
  }

  if (flowBtns.length && flowDesc) {
    flowBtns.forEach(function(btn, idx) {
      btn.onclick = function() {
        stopFlowAutoplay();
        playSound('click');
        activateFlowStep(idx);
      };
    });
  }

  if (flowAutoBtn) {
    flowAutoBtn.onclick = function() {
      playSound('click');
      if (flowInterval) {
        stopFlowAutoplay();
      } else {
        flowAutoBtn.textContent = 'Pause Pipeline';
        activateFlowStep((currentFlowIdx + 1) % flowBtns.length);
        flowInterval = setInterval(function() {
          activateFlowStep((currentFlowIdx + 1) % flowBtns.length);
        }, 2600);
      }
    };
  }

  // ==========================================
  // 10b. INTERACTIVE "HOW IT WORKS" CARD STEPPERS
  // ==========================================
  document.querySelectorAll('.hiw-box').forEach(function(box) {
    var btns = box.querySelectorAll('.hiw-step-btn');
    var detail = box.querySelector('.hiw-detail');
    btns.forEach(function(btn) {
      btn.onclick = function() {
        playSound('click');
        btns.forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');
        if (detail) {
          detail.style.opacity = '0';
          setTimeout(function() {
            detail.textContent = btn.dataset.desc;
            detail.style.opacity = '1';
          }, 110);
        }
      };
    });
  });

  // ==========================================
  // 11. PROJECT CATEGORY FILTER & SKILL TAGS
  // ==========================================
  var filterBtns = document.querySelectorAll('.filter-btn');
  var projectCards = document.querySelectorAll('.project-card');

  function applyProjectFilter(filter) {
    filterBtns.forEach(function(b) {
      b.classList.toggle('active', b.dataset.filter === filter);
    });
    projectCards.forEach(function(card) {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
        card.style.opacity = '0';
        card.style.transform = 'translateY(10px)';
        setTimeout(function() {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 50);
      } else {
        card.classList.add('hidden');
      }
    });
  }

  filterBtns.forEach(function(btn) {
    btn.onclick = function() {
      playSound('click');
      applyProjectFilter(btn.dataset.filter);
    };
  });

  document.querySelectorAll('.tg.interactive').forEach(function(tag) {
    tag.onclick = function() {
      playSound('click');
      var target = tag.dataset.filterTarget || 'all';
      applyProjectFilter(target);
      var projSec = document.getElementById('projects');
      if (projSec) projSec.scrollIntoView({ behavior: 'smooth' });
      showToast("Filtered projects for: " + tag.textContent);
    };
  });

  // ==========================================
  // 12. INTERACTIVE CANVAS HERO (Neural Particles)
  // ==========================================
  var canvas = document.getElementById('bg');
  if (canvas && !RM) {
    var ctx = canvas.getContext('2d');
    var particles = [];
    var pWidth = 0, pHeight = 0;
    var pMouseX = -9999, pMouseY = -9999;
    var ripples = [];

    function resizeCanvas() {
      var rect = canvas.parentNode.getBoundingClientRect();
      pWidth = canvas.width = rect.width;
      pHeight = canvas.height = rect.height;
      var count = Math.min(65, Math.floor((pWidth * pHeight) / 13000));
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * pWidth,
          y: Math.random() * pHeight,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          size: Math.random() * 1.5 + 1.2
        });
      }
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    canvas.parentNode.addEventListener('pointermove', function(e) {
      var rect = canvas.getBoundingClientRect();
      pMouseX = e.clientX - rect.left;
      pMouseY = e.clientY - rect.top;
    });

    canvas.parentNode.addEventListener('pointerleave', function() {
      pMouseX = -9999;
      pMouseY = -9999;
    });

    canvas.parentNode.addEventListener('click', function(e) {
      var rect = canvas.getBoundingClientRect();
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 5,
        alpha: 0.8
      });
      playSound('click');
    });

    function drawParticles() {
      ctx.clearRect(0, 0, pWidth, pHeight);
      var strokeColor = getComputedStyle(root).getPropertyValue('--g2').trim() || '#22d38a';

      // Draw Ripples
      for (var r = ripples.length - 1; r >= 0; r--) {
        var rip = ripples[r];
        rip.radius += 3.5;
        rip.alpha -= 0.02;
        if (rip.alpha <= 0) {
          ripples.splice(r, 1);
          continue;
        }
        ctx.strokeStyle = strokeColor;
        ctx.globalAlpha = rip.alpha * 0.5;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw Particles & Connections
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > pWidth) p.vx *= -1;
        if (p.y < 0 || p.y > pHeight) p.vy *= -1;

        ctx.fillStyle = strokeColor;
        ctx.globalAlpha = 0.8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Connect to neighbors
        for (var j = i + 1; j < particles.length; j++) {
          var p2 = particles[j];
          var dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 115) {
            ctx.strokeStyle = strokeColor;
            ctx.globalAlpha = (1 - dist / 115) * 0.35;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        // Connect to cursor
        var mDist = Math.hypot(p.x - pMouseX, p.y - pMouseY);
        if (mDist < 160) {
          ctx.strokeStyle = strokeColor;
          ctx.globalAlpha = (1 - mDist / 160) * 0.7;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pMouseX, pMouseY);
          ctx.stroke();
        }
      }
      requestAnimationFrame(drawParticles);
    }
    drawParticles();
  }

  // ====================================================
  // 17. INTERACTIVE CLI TERMINAL (SHARADA SHELL)
  // ====================================================
  var cliModal = document.getElementById('cli-modal');
  var cliInput = document.getElementById('cli-input');
  var cliOutput = document.getElementById('cli-output');
  var cliToggleBtn = document.getElementById('cli-toggle-btn');
  var cliNavBtn = document.getElementById('cli-nav-btn');
  var cliCloseBtn = document.getElementById('cli-close-btn');
  var cliCloseX = document.getElementById('cli-close-x');
  var cliClearBtn = document.getElementById('cli-clear-btn');
  var cmdHistory = [];
  var historyIdx = -1;

  function toggleCLI() {
    playSound('click');
    if (!cliModal) return;
    cliModal.classList.toggle('open');
    if (cliModal.classList.contains('open')) {
      setTimeout(function() { if (cliInput) cliInput.focus(); }, 100);
      showToast("Interactive AI Shell opened (type 'help')");
    }
  }

  if (cliToggleBtn) cliToggleBtn.onclick = toggleCLI;
  if (cliNavBtn) cliNavBtn.onclick = toggleCLI;
  if (cliCloseBtn) cliCloseBtn.onclick = toggleCLI;
  if (cliCloseX) cliCloseX.onclick = toggleCLI;
  if (cliClearBtn) {
    cliClearBtn.onclick = function() {
      if (cliOutput) cliOutput.innerHTML = '<div class="cmd-line" style="color:var(--g2)">Terminal cleared. Type "help" for commands.</div>';
    };
  }

  // Keyboard shortcut '~' to open terminal
  window.addEventListener('keydown', function(e) {
    if (e.key === '`' || e.key === '~') {
      if (document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        toggleCLI();
      }
    }
  });

  var commands = {
    help: function() {
      return "Available commands:\n" +
             "  bio          - Overview of Sharada Yallappa Kalal\n" +
             "  skills       - Core languages, ML frameworks, and tools\n" +
             "  projects     - Flagship engineering systems overview\n" +
             "  repos        - List all GitHub repositories & live links\n" +
             "  demo         - Launch SpotifyCares live Streamlit app\n" +
             "  stats        - Key benchmarks & quantitative results\n" +
             "  mvis         - MVIS Central Timing Module architecture\n" +
             "  eval-yolo    - Real-world Patil-I Labs inspection metrics\n" +
             "  rag          - SpotifyCares AI Support architecture\n" +
             "  patent       - Stadium evacuation patent details\n" +
             "  contact      - Email, GitHub, LinkedIn\n" +
             "  resume       - Download PDF resume directly\n" +
             "  theme        - Toggle light/dark appearance\n" +
             "  clear        - Clear the terminal screen";
    },
    bio: function() {
      return "Sharada Yallappa Kalal | AI/ML Engineer & Systems Developer\n" +
             "Education: B.E. Computer Science, Dayananda Sagar College of Engineering (CGPA 8.9)\n" +
             "Focus: Real-time computer vision on edge devices (Jetson, TensorRT), RAG pipelines, and IoT sensor fusion.\n" +
             "Open to: Software Engineer & AI/ML Internships & Full-Time Roles (2026 - 2027).";
    },
    skills: function() {
      return "• Languages: Python 3.x, C++, Java, SQL\n" +
             "• Computer Vision: YOLOv8, OpenCV, TensorRT, Object Detection, Jetson Orin\n" +
             "• AI / NLP: RAG Architectures, Sentence-Transformers, Groq LLM API, Guardrails\n" +
             "• Backend & Distributed: MQTT, REST APIs, MySQL, Docker, Linux BSP\n" +
             "• Data Science: Pandas, NumPy, Matplotlib, Scikit-learn, Jupyter";
    },
    projects: function() {
      return "1. SpotifyCares AI Support: RAG pipeline with 0.80 escalation recall across 4,081 resolutions.\n" +
             "2. MVIS Timing Module: Central Controller camera sync across 14 cameras & 12 Jetson boards.\n" +
             "3. Emergency Evacuation System: 4+ sensor fusion, selected for patent, -40% evacuation time.\n" +
             "4. AgriLink: React + MySQL direct produce trading platform (+35% income efficiency).\n\n" +
             "Type 'repos' for GitHub URLs or 'demo' to open the live Streamlit app.";
    },
    repos: function() {
      return "GitHub Repositories (github.com/Sharada157):\n" +
             "• SpotifyCares RAG Agent : https://github.com/Sharada157/hiver-support-agent\n" +
             "  └─ Live Streamlit App  : https://hiver-support-agent-5viwi89kpcfyrrnrbj9577.streamlit.app/\n" +
             "• Emergency Evacuation   : https://github.com/Sharada157/Emergency-Evacuation-System\n" +
             "• AgriLink Exchange      : https://github.com/Sharada157/AgriLink-";
    },
    demo: function() {
      window.open("https://hiver-support-agent-5viwi89kpcfyrrnrbj9577.streamlit.app/", "_blank", "noopener");
      return "Opening SpotifyCares Live Streamlit App:\nhttps://hiver-support-agent-5viwi89kpcfyrrnrbj9577.streamlit.app/";
    },
    streamlit: function() {
      return commands.demo();
    },
    mvis: function() {
      return "MVIS (Machine Vision Inspection System) - Central Timing Module:\n" +
             "• Role: Deterministic Camera Synchronization Architecture\n" +
             "• Execution Platform: Central Controller Single Board Computer (SBC)\n" +
             "• Sensor Inputs: Trackside Wheel Sensors (WS1 & WS2) & FPGA timestamps\n" +
             "• Dynamic Velocity Logic: Calculates microsecond exposure and line/frame rates per camera based on train velocity\n" +
             "• Distributed Sync: Transmits precise timing packets via low-latency MQTT to 12 Jetson boards\n" +
             "• Defect Detection: Synchronizes 14 cameras feeding TensorRT YOLOv8 (150 mm critical threshold).";
    },
    stats: function() {
      return "───────────────────────────────────────────────────────\n" +
             "Metric                              Value\n" +
             "───────────────────────────────────────────────────────\n" +
             "Field Detection Accuracy             95.0%\n" +
             "Hazard Clearance Threshold           150 mm\n" +
             "Jetson Boards in Single Codebase     12 Nodes\n" +
             "Annotated Training Frames            10,000+\n" +
             "SpotifyCares Escalation Recall       0.80\n" +
             "Evacuation Time Reduction            -40%\n" +
             "Undergraduate CGPA                   8.9 / 10.0\n" +
             "───────────────────────────────────────────────────────";
    },
    "eval-yolo": function() {
      return "YOLOv8 Edge Benchmarks (Patil-I Labs Inspection DAQ):\n" +
             "• Inference Hardware: NVIDIA Jetson Orin Nano (15W Power Envelope)\n" +
             "• Quantization: TensorRT FP16\n" +
             "• Latency: 12.1 ms per frame (82.4 FPS)\n" +
             "• Precision: 94.8% | Recall: 95.2% | mAP@0.5: 0.961\n" +
             "• False Positive Rate: < 1.2% in adverse vibration & glare conditions.";
    },
    rag: function() {
      return "SpotifyCares RAG Benchmark Data:\n" +
             "• Resolution Database: 4,081 hand-curated resolution records\n" +
             "• Embeddings: sentence-transformers/all-MiniLM-L6-v2\n" +
             "• Intent Classification: 7 distinct support categories\n" +
             "• Escalation Recall on Golden Set: 0.80 (200 test cases)\n" +
             "• Hallucination Rate: < 0.02 under strict grounding prompts.";
    },
    patent: function() {
      return "Patent: IoT-Based Emergency Evacuation System for Stadiums\n" +
             "• Application Status: Selected for Patent (July 2025)\n" +
             "• Novelty: Multi-modal fusion (flame, smoke, temperature, crowd density) coupled with dynamic A* graph routing\n" +
             "• Verification: 200+ participant live drills demonstrated a 40% evacuation time reduction.";
    },
    contact: function() {
      return "Email:    " + EMAIL + "\n" +
             "LinkedIn: linkedin.com/in/sharada-kalal\n" +
             "GitHub:   github.com/sharada157";
    },
    resume: function() {
      var a = document.createElement('a');
      a.href = "Sharada_Y_Kalal_Resume.pdf";
      a.download = "Sharada_Y_Kalal_Resume.pdf";
      a.target = "_blank";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return "Download triggered for Sharada_Y_Kalal_Resume.pdf";
    },
    theme: function() {
      var current = root.getAttribute("data-theme") || "dark";
      var next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("portfolio_theme", next);
      return "Theme switched to " + next + " mode.";
    },
    clear: function() {
      if (cliOutput) cliOutput.innerHTML = '';
      return "";
    }
  };

  if (cliInput) {
    cliInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        var raw = cliInput.value.trim();
        cliInput.value = '';
        if (!raw) return;

        playSound('terminal');
        cmdHistory.push(raw);
        historyIdx = cmdHistory.length;

        var cmd = raw.toLowerCase();
        var handler = commands[cmd];
        var out = handler ? handler() : "Command not found: '" + raw + "'. Type 'help' for available commands.";

        var line = document.createElement('div');
        line.className = 'cmd-line';
        line.innerHTML = '<span class="cli-prompt">&gt; </span><span class="user-cmd">' + escapeHtml(raw) + '</span>';
        cliOutput.appendChild(line);

        if (out) {
          var resp = document.createElement('div');
          resp.className = 'cmd-output';
          resp.textContent = out;
          cliOutput.appendChild(resp);
        }
        cliOutput.scrollTop = cliOutput.scrollHeight;
      } else if (e.key === 'ArrowUp') {
        if (historyIdx > 0) {
          historyIdx--;
          cliInput.value = cmdHistory[historyIdx] || '';
        }
      } else if (e.key === 'ArrowDown') {
        if (historyIdx < cmdHistory.length - 1) {
          historyIdx++;
          cliInput.value = cmdHistory[historyIdx] || '';
        } else {
          historyIdx = cmdHistory.length;
          cliInput.value = '';
        }
      }
    });
  }

  function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // ====================================================
  // 18. PROJECT DEEP DIVE MODAL
  // ====================================================
  var projectModal = document.getElementById('project-modal');
  var modalBody = document.getElementById('modal-body');
  var modalCloseBtn = document.getElementById('modal-close-btn');

  var projectDetails = {
    spotify: {
      title: "SpotifyCares AI Support Agent",
      subtitle: "Enterprise RAG Pipeline with Safety Escalation Guards",
      repoUrl: "https://github.com/Sharada157/hiver-support-agent",
      repoLabel: "GitHub Repo (hiver-support-agent) ↗",
      liveUrl: "https://hiver-support-agent-5viwi89kpcfyrrnrbj9577.streamlit.app/",
      liveLabel: "Live Demo (Streamlit) ↗",
      metrics: [
        { label: "LLM-Judge Score", value: "4.83 / 5" },
        { label: "Escalation Recall", value: "0.80" },
        { label: "Resolution Corpus", value: "4,081 pairs" },
        { label: "Golden Eval Set", value: "200 examples" }
      ],
      desc: "Intelligent AI customer support agent built for @SpotifyCares. Classifies customer tweets into 7 intents, drafts grounded replies via dense vector retrieval over 4,081 real historical resolutions, and enforces a safety-first escalation policy.",
      architecture: [
        "1. Intent Classification: Few-shot LLM prompting categorizes tweets into 7 support intents (Playback Bug, Account Access, Billing, Outage, Feature Request, Content, Other).",
        "2. Dense RAG Grounding: Sentence-Transformers (all-MiniLM-L6-v2) retrieves top verified resolutions from 4,081 real historical support pairs.",
        "3. Fail-Safe Escalation Guard: Hybrid rule guard + LLM policy evaluator (decide_escalation_llm) catches billing disputes, lockouts, private DM requests, and angry/threatening messages.",
        "4. Hallucination Audit & Eval: Verified against Trivial and TF-IDF baselines on a 200-example hand-labeled golden set with failure-mode logging."
      ],
      tags: ["Python", "Sentence-Transformers", "Groq LLM", "Streamlit", "RAG Guardrails"]
    },
    railway: {
      title: "MVIS: Central Timing Module & Camera Sync",
      subtitle: "Deterministic Edge Timing Architecture on Central Controller SBC (Patil-I Labs)",
      metrics: [
        { label: "Synchronized Cameras", value: "14 Cameras" },
        { label: "Edge Hardware", value: "12 Jetson Nodes" },
        { label: "Detection Accuracy", value: "95.0% Field" },
        { label: "Trigger Precision", value: "Microsecond Scale" }
      ],
      desc: "Engineered at Patil-I Labs for the Machine Vision Inspection System (MVIS). Designed the Central Timing Module running on a Central Controller Single Board Computer (SBC) to synchronize 14 industrial cameras across 12 Jetson boards based on dynamic train speed from wheel sensors.",
      architecture: [
        "1. Wheel Sensors (WS1 & WS2): Trackside sensors calculate train velocity, timestamps, and acceleration (m/s) upon entry.",
        "2. FPGA Hardware Interface: FPGA computes precise wheel passage timestamps and sends deterministic entry and speed triggers to the Central Controller.",
        "3. Central Timing Module (SBC): Houses multiple dedicated timing units that parse camera-specific geometry configs and compute microsecond capture intervals for varying train speeds.",
        "4. MQTT Sync & YOLOv8 Detection: Dispatches synchronization packets over MQTT to Data Acquisition units across 12 Jetson boards; TensorRT YOLOv8 flags hanging parts breaching 150 mm."
      ],
      tags: ["Timing Module", "MVIS", "MQTT", "FPGA Triggers", "Wheel Sensors", "Jetson Nano", "YOLOv8"]
    },
    evac: {
      title: "Emergency Evacuation System for Stadiums",
      subtitle: "IoT Sensor Fusion, OLED Gate Displays & Seat-Based Routing (Selected for Patent)",
      repoUrl: "https://github.com/Sharada157/Emergency-Evacuation-System",
      repoLabel: "GitHub Repo (Emergency-Evacuation-System) ↗",
      metrics: [
        { label: "Evacuation Time", value: "-40% Reduction" },
        { label: "Sensors & Hardware", value: "ESP32 + DHT11 + BMP180" },
        { label: "Field Verification", value: "200+ Drill Participants" },
        { label: "Patent Status", value: "Selected (July 2025)" }
      ],
      desc: "Cost-effective real-time IoT evacuation system for stadiums and public venues. ESP32 controllers at each gate process environmental telemetry locally for zero-cloud latency, guiding crowds via SSD1306 OLED screens and a seat-based web UI with chatbot support.",
      architecture: [
        "1. Local Edge Sensing: ESP32 microcontrollers programmed via Arduino IDE sample DHT11 (temp/humidity), BMP180 (pressure), smoke, and flame sensors at each gate.",
        "2. Threshold Safety Comparison: Local comparison + sensor-fusion algorithm evaluates live metrics against safety limits (+35% responsiveness, +87% confidence).",
        "3. Dynamic Exit Routing: Computes the safest unobstructed gate path, reducing simulated evacuation time by 40% across 200+ participants.",
        "4. OLED Gate Displays & Web Guidance: Updates SSD1306 OLED displays at gates and powers a web portal where users enter their seat number for personalized exit directions + chatbot help."
      ],
      tags: ["Python", "ESP32", "DHT11 / BMP180", "SSD1306 OLED", "Sensor Fusion", "Patent"]
    },
    agrilink: {
      title: "AgriLink Agricultural Exchange",
      subtitle: "Smart Farmer-Centric Platform with Equipment Verification & ML Forecasting",
      repoUrl: "https://github.com/Sharada157/AgriLink-",
      repoLabel: "GitHub Repo (AgriLink-) ↗",
      metrics: [
        { label: "Farmer Income", value: "+35% Efficiency" },
        { label: "User Engagement", value: "+50% Growth" },
        { label: "Tech Stack", value: "React Router + TS + MySQL" },
        { label: "Role", value: "Full-Stack & ML Lead" }
      ],
      desc: "Farmer-centric full-stack platform designed to connect agricultural stakeholders, streamline equipment certification, and deliver real-time crop & price insights for better farming decisions.",
      architecture: [
        "1. Production React SSR UI: Built with React Router, TypeScript, and TailwindCSS for responsive, low-latency access across rural mobile networks.",
        "2. Equipment Certification & Community: Verifies authentic agricultural equipment and connects farmers with trusted regional suppliers.",
        "3. ML Price & Yield Forecasting: Python + Scikit-learn forecasting services advise optimal harvest and selling windows (+35% income efficiency).",
        "4. REST API & MySQL Backend: Transactional MySQL schemas, authentication, and smart filtering boosted engagement by 50% over 5 months."
      ],
      tags: ["React Router", "TypeScript", "TailwindCSS", "REST APIs", "MySQL", "Python"]
    }
  };

  function openProjectModal(key) {
    var p = projectDetails[key];
    if (!p || !modalBody) return;
    playSound('click');

    var metricsHtml = p.metrics.map(function(m) {
      return '<div class="proof-item" style="padding:14px"><b>' + m.value + '</b><small>' + m.label + '</small></div>';
    }).join('');

    var archHtml = p.architecture.map(function(step) {
      return '<li style="margin-bottom:8px">' + step + '</li>';
    }).join('');

    var tagsHtml = p.tags.map(function(t) {
      return '<span class="tg">' + t + '</span>';
    }).join('');

    var linksHtml = '<div class="btns" style="margin-top:22px;padding-top:18px;border-top:1px solid var(--line)">';
    if (p.liveUrl) {
      linksHtml += '<a class="btn sm live" href="' + p.liveUrl + '" target="_blank" rel="noopener">' + p.liveLabel + '</a>';
    }
    if (p.repoUrl) {
      linksHtml += '<a class="btn sm gh" href="' + p.repoUrl + '" target="_blank" rel="noopener">' + p.repoLabel + '</a>';
    }
    linksHtml += '</div>';

    modalBody.innerHTML = 
      '<div class="tag" style="margin-bottom:8px">System Specifications &amp; How It Works</div>' +
      '<h2 style="font-size:26px;margin:0 0 6px">' + p.title + '</h2>' +
      '<div style="color:var(--g2);font-weight:700;margin-bottom:18px">' + p.subtitle + '</div>' +
      '<p style="color:var(--mute);font-size:15px;line-height:1.6;margin-bottom:20px">' + p.desc + '</p>' +
      '<div class="proof" style="margin-top:0;margin-bottom:24px;grid-template-columns:repeat(2,1fr)">' + metricsHtml + '</div>' +
      '<h3 style="font-size:17px;margin:0 0 10px">How It Works (Step-by-Step Pipeline):</h3>' +
      '<ul style="padding-left:20px;color:var(--text);font-size:14px;line-height:1.6;margin-bottom:20px">' + archHtml + '</ul>' +
      '<div class="tags">' + tagsHtml + '</div>' +
      linksHtml;

    projectModal.classList.add('open');
  }

  function closeProjectModal() {
    playSound('click');
    if (projectModal) projectModal.classList.remove('open');
  }

  document.querySelectorAll('.deep-dive-btn').forEach(function(btn) {
    btn.onclick = function() {
      openProjectModal(btn.dataset.proj);
    };
  });

  if (modalCloseBtn) modalCloseBtn.onclick = closeProjectModal;
  if (projectModal) {
    projectModal.onclick = function(e) {
      if (e.target === projectModal) closeProjectModal();
    };
  }

  // Close modals on Escape key
  window.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      if (projectModal && projectModal.classList.contains('open')) closeProjectModal();
      if (cliModal && cliModal.classList.contains('open')) toggleCLI();
    }
  });

  // ====================================================
  // 19. CONTACT FORM INTERACTIVE SUBMIT
  // ====================================================
  var mailForm = document.getElementById('mail-form');
  if (mailForm) {
    mailForm.onsubmit = function(e) {
      e.preventDefault();
      playSound('chime');
      var name = document.getElementById('form-name').value.trim();
      var subject = document.getElementById('form-subject').value;
      var msg = document.getElementById('form-msg').value.trim();

      var mailtoUrl = "mailto:" + EMAIL + 
        "?subject=" + encodeURIComponent(subject + " - from " + name) +
        "&body=" + encodeURIComponent("Hi Sharada,\n\n" + msg + "\n\nBest regards,\n" + name);

      showToast("Opening default email client...");
      setTimeout(function() {
        window.location.href = mailtoUrl;
      }, 400);
    };
  }

  // ====================================================
  // 20. 3D CARD TILT ON HOVER
  // ====================================================
  if (!RM && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.c').forEach(function(card) {
      card.addEventListener('pointermove', function(e) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty('--x', (e.clientX - rect.left) + 'px');
        card.style.setProperty('--y', (e.clientY - rect.top) + 'px');

        var xRel = (e.clientX - rect.left) / rect.width - 0.5;
        var yRel = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = 'perspective(900px) rotateY(' + (xRel * 6) + 'deg) rotateX(' + (-yRel * 6) + 'deg) translateY(-3px)';
      });

      card.addEventListener('pointerleave', function() {
        card.style.transform = '';
      });
    });
  }

  // ====================================================
  // 21. SCROLL REVEAL OBSERVER
  // ====================================================
  if (!RM) {
    var revealObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          revealObserver.unobserve(entry.target);
          var el = entry.target;
          var delay = +el.dataset.d || 0;
          setTimeout(function() {
            el.classList.add('in');
            setTimeout(function() {
              el.classList.remove('rv', 'in');
            }, 800);
          }, delay);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('section .tag, section h2, section .sub, .bento > .c, .row3 > .c').forEach(function(el) {
      el.dataset.d = (Array.prototype.indexOf.call(el.parentNode.children, el) % 4) * 80;
      el.classList.add('rv');
      revealObserver.observe(el);
    });
  }

  // Year in footer
  var yrEl = document.getElementById('yr');
  if (yrEl) yrEl.textContent = new Date().getFullYear();

  // ====================================================
  // 22. COMMAND PALETTE (Ctrl+K) & MOBILE NAV DRAWER
  // ====================================================
  var cmdkModal = document.getElementById('cmdk-modal');
  var cmdkInput = document.getElementById('cmdk-input');
  var cmdkList = document.getElementById('cmdk-list');
  var cmdkBtn = document.getElementById('cmdk-btn');
  var cmdkClose = document.getElementById('cmdk-close');
  var cmdkActiveIdx = 0;

  var cmdkActions = [
    { label: "Launch SpotifyCares Live Streamlit App", tag: "LIVE DEMO", run: function() { window.open("https://hiver-support-agent-5viwi89kpcfyrrnrbj9577.streamlit.app/", "_blank", "noopener"); } },
    { label: "GitHub: SpotifyCares AI Agent (hiver-support-agent)", tag: "GITHUB", run: function() { window.open("https://github.com/Sharada157/hiver-support-agent", "_blank", "noopener"); } },
    { label: "GitHub: Emergency Evacuation System", tag: "GITHUB", run: function() { window.open("https://github.com/Sharada157/Emergency-Evacuation-System", "_blank", "noopener"); } },
    { label: "GitHub: AgriLink Platform (AgriLink-)", tag: "GITHUB", run: function() { window.open("https://github.com/Sharada157/AgriLink-", "_blank", "noopener"); } },
    { label: "Jump to Projects & Architecture", tag: "SECTION", run: function() { document.getElementById('projects').scrollIntoView({ behavior: 'smooth' }); } },
    { label: "Jump to MVIS Timing System", tag: "SECTION", run: function() { document.getElementById('work').scrollIntoView({ behavior: 'smooth' }); } },
    { label: "Jump to Research & Patent", tag: "SECTION", run: function() { document.getElementById('research').scrollIntoView({ behavior: 'smooth' }); } },
    { label: "Open Interactive Terminal", tag: "CLI", run: function() { toggleCLI(); } },
    { label: "Copy Email Address (sharadakalal157@gmail.com)", tag: "CONTACT", run: function() { copyEmailAction(); } },
    { label: "Download Resume PDF", tag: "PDF", run: function() { commands.resume(); } },
    { label: "Toggle Light / Dark Theme", tag: "THEME", run: function() { if (themeBtn) themeBtn.click(); } }
  ];

  function renderCmdkList(query) {
    if (!cmdkList) return;
    var q = (query || '').toLowerCase().trim();
    var filtered = cmdkActions.filter(function(item) {
      return item.label.toLowerCase().indexOf(q) !== -1 || item.tag.toLowerCase().indexOf(q) !== -1;
    });
    if (cmdkActiveIdx >= filtered.length) cmdkActiveIdx = 0;

    if (!filtered.length) {
      cmdkList.innerHTML = '<div style="padding:16px;text-align:center;color:var(--mute);font-size:13px">No matching actions found.</div>';
      return;
    }

    cmdkList.innerHTML = filtered.map(function(item, idx) {
      return '<button type="button" class="cmdk-item' + (idx === cmdkActiveIdx ? ' active' : '') + '" data-idx="' + idx + '">' +
        '<span>' + item.label + '</span>' +
        '<small>' + item.tag + '</small>' +
      '</button>';
    }).join('');

    cmdkList.querySelectorAll('.cmdk-item').forEach(function(el, idx) {
      el.onclick = function() {
        playSound('click');
        closeCmdk();
        filtered[idx].run();
      };
    });
  }

  function openCmdk() {
    if (!cmdkModal) return;
    playSound('click');
    cmdkActiveIdx = 0;
    if (cmdkInput) cmdkInput.value = '';
    renderCmdkList('');
    cmdkModal.classList.add('open');
    setTimeout(function() { if (cmdkInput) cmdkInput.focus(); }, 60);
  }

  function closeCmdk() {
    if (cmdkModal) cmdkModal.classList.remove('open');
  }

  if (cmdkBtn) cmdkBtn.onclick = openCmdk;
  if (cmdkClose) cmdkClose.onclick = closeCmdk;
  if (cmdkModal) {
    cmdkModal.onclick = function(e) {
      if (e.target === cmdkModal) closeCmdk();
    };
  }

  if (cmdkInput) {
    cmdkInput.oninput = function() {
      cmdkActiveIdx = 0;
      renderCmdkList(cmdkInput.value);
    };
    cmdkInput.addEventListener('keydown', function(e) {
      var items = cmdkList ? cmdkList.querySelectorAll('.cmdk-item') : [];
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (items.length) {
          cmdkActiveIdx = (cmdkActiveIdx + 1) % items.length;
          renderCmdkList(cmdkInput.value);
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (items.length) {
          cmdkActiveIdx = (cmdkActiveIdx - 1 + items.length) % items.length;
          renderCmdkList(cmdkInput.value);
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (items[cmdkActiveIdx]) items[cmdkActiveIdx].click();
      } else if (e.key === 'Escape') {
        closeCmdk();
      }
    });
  }

  window.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdkModal && cmdkModal.classList.contains('open')) closeCmdk();
      else openCmdk();
    } else if (e.key === 'Escape' && cmdkModal && cmdkModal.classList.contains('open')) {
      closeCmdk();
    }
  });

  // Mobile Menu Drawer
  var mobileMenuBtn = document.getElementById('mobile-menu-btn');
  var mobileDrawer = document.getElementById('mobile-drawer');
  var mobileCmdkBtn = document.getElementById('mobile-cmdk-btn');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.onclick = function() {
      playSound('click');
      mobileDrawer.classList.toggle('open');
    };
    mobileDrawer.querySelectorAll('a').forEach(function(link) {
      link.onclick = function() {
        mobileDrawer.classList.remove('open');
      };
    });
    if (mobileCmdkBtn) {
      mobileCmdkBtn.onclick = function() {
        mobileDrawer.classList.remove('open');
        openCmdk();
      };
    }
    document.addEventListener('click', function(e) {
      if (mobileDrawer.classList.contains('open') && !mobileDrawer.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        mobileDrawer.classList.remove('open');
      }
    });
  }

})();
