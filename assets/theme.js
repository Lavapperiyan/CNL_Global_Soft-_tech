// Immediate check to prevent flash of unstyled content
(function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.documentElement.classList.add('light-mode');
    }
})();

// Tech Background Canvas Animation Setup
function initTechBackground() {
    const wrapper = document.querySelector('.ambient-glow-wrapper');
    if (!wrapper) return;

    const isConstructionTheme = false;

    // Check if canvas already exists
    let canvas = document.getElementById('techBackgroundCanvas');
    if (!canvas) {
        canvas = document.createElement('canvas');
        canvas.id = 'techBackgroundCanvas';
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.zIndex = '0';
        canvas.style.pointerEvents = 'none';
        canvas.style.display = 'block';
        wrapper.appendChild(canvas);
    }

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Resize handler — always match exact viewport pixels
    function resizeCanvas() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        canvas.width  = w;
        canvas.height = h;
        canvas.style.width  = w + 'px';
        canvas.style.height = h + 'px';
    }
    window.addEventListener('resize', resizeCanvas);
    document.addEventListener('fullscreenchange', resizeCanvas);
    document.addEventListener('webkitfullscreenchange', resizeCanvas);
    resizeCanvas();

    // Mouse coordinates tracker for interactivity
    let mouse = { x: null, y: null, radius: 180 };
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    // Particle class
    class Particle {
        constructor() {
            this.reset();
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.35;
            this.vy = (Math.random() - 0.5) * 0.35;
            this.radius = Math.random() * 2 + 1.2;
            this.color = isConstructionTheme
                ? (Math.random() > 0.5 ? 'rgba(226, 183, 71, 0.65)' : 'rgba(249, 115, 22, 0.6)')
                : (Math.random() > 0.5 ? 'rgba(6, 182, 212, 0.65)' : 'rgba(139, 92, 246, 0.6)');
        }

        update() {
            // Apply magnetic cursor influence
            if (mouse.x !== null) {
                const dx = this.x - mouse.x;
                const dy = this.y - mouse.y;
                const dist = Math.hypot(dx, dy);
                if (dist < mouse.radius) {
                    const force = (mouse.radius - dist) / mouse.radius; // 0 to 1
                    const angle = Math.atan2(dy, dx);
                    // Push particles away gently
                    this.x += Math.cos(angle) * force * 1.5;
                    this.y += Math.sin(angle) * force * 1.5;
                }
            }

            this.x += this.vx;
            this.y += this.vy;

            // Boundary wrap around or reset
            if (this.x < -10) this.x = canvas.width + 10;
            if (this.x > canvas.width + 10) this.x = -10;
            if (this.y < -10) this.y = canvas.height + 10;
            if (this.y > canvas.height + 10) this.y = -10;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
    }

    // Light Streak class for digital data packets
    class LightStreak {
        constructor() {
            this.reset();
            this.x = Math.random() * canvas.width;
        }

        reset() {
            this.x = -150;
            this.y = Math.random() * canvas.height;
            this.length = Math.random() * 120 + 80;
            this.speed = Math.random() * 2.5 + 1.5;
            this.opacity = Math.random() * 0.35 + 0.15;
            this.color = isConstructionTheme
                ? (Math.random() > 0.5 ? '226, 183, 71' : '249, 115, 22')
                : (Math.random() > 0.5 ? '6, 182, 212' : '139, 92, 246'); // RGB cyan/purple or gold/orange
        }

        update() {
            this.x += this.speed;
            if (this.x > canvas.width + 150) {
                this.reset();
            }
        }

        draw() {
            const grad = ctx.createLinearGradient(this.x, this.y, this.x + this.length, this.y);
            grad.addColorStop(0, `rgba(${this.color}, 0)`);
            grad.addColorStop(0.5, `rgba(${this.color}, ${this.opacity})`);
            grad.addColorStop(1, `rgba(${this.color}, 0)`);
            
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(this.x + this.length, this.y);
            ctx.stroke();
        }
    }

    // Initialize particles & streaks
    const particles = [];
    const particleCount = Math.min(60, Math.floor((canvas.width * canvas.height) / 25000));
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    const streaks = [];
    const streakCount = 4;
    for (let i = 0; i < streakCount; i++) {
        streaks.push(new LightStreak());
    }

    // Slow phases for holographic waves
    let wavePhase1 = 0;
    let wavePhase2 = Math.PI / 4;
    let wavePhase3 = Math.PI / 2;
    let time = 0;

    // Animation Loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        time++;
        
        const isLightMode = document.documentElement.classList.contains('light-mode');
        
        // -------------------------------------------------------------
        // 1. Sleek 3D Parallax Cyber Grid Layout (Infinite Horizon depth)
        // -------------------------------------------------------------
        const vanishingY = canvas.height * 0.28; // Horizon line
        const gridScroll = (time * 0.15) % 80;
        ctx.lineWidth = 1;
        
        // Grid spacing horizontal perspective lines
        for (let i = 0; i < 22; i++) {
            const progress = (i * 50 + gridScroll) / 1100;
            const y = vanishingY + (canvas.height - vanishingY) * Math.pow(progress, 2.5);
            if (y > canvas.height) continue;
            
            const alpha = Math.min(0.12, Math.pow(progress, 1.8) * 0.18);
            ctx.strokeStyle = isLightMode 
                ? `rgba(0, 61, 130, ${alpha * 0.4})` 
                : (isConstructionTheme ? `rgba(226, 183, 71, ${alpha * 1.2})` : `rgba(6, 182, 212, ${alpha})`);
            
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }
        
        // Converging perspective lines radiating from horizon center
        const numVertLines = 26;
        const centerX = canvas.width / 2;
        for (let i = 0; i < numVertLines; i++) {
            const percent = i / (numVertLines - 1);
            const bottomX = percent * canvas.width * 2.5 - (canvas.width * 0.75);
            
            // Add soft mouse drag deflection to vertical lines for cool parallax
            let shift = 0;
            if (mouse.x !== null) {
                const centerOffset = (mouse.x - centerX) / centerX;
                shift = centerOffset * 30 * (1 - (vanishingY / canvas.height));
            }
            
            const horizonX = centerX + (bottomX - centerX) * 0.04 + shift;
            
            const grad = ctx.createLinearGradient(horizonX, vanishingY, bottomX, canvas.height);
            if (isLightMode) {
                grad.addColorStop(0, 'rgba(0, 156, 166, 0.005)');
                grad.addColorStop(1, 'rgba(0, 61, 130, 0.05)');
            } else if (isConstructionTheme) {
                grad.addColorStop(0, 'rgba(249, 115, 22, 0.01)');
                grad.addColorStop(0.6, 'rgba(226, 183, 71, 0.06)');
                grad.addColorStop(1, 'rgba(249, 115, 22, 0.01)');
            } else {
                grad.addColorStop(0, 'rgba(139, 92, 246, 0.01)');
                grad.addColorStop(0.6, 'rgba(6, 182, 212, 0.04)');
                grad.addColorStop(1, 'rgba(139, 92, 246, 0.01)');
            }
            
            ctx.strokeStyle = grad;
            ctx.beginPath();
            ctx.moveTo(horizonX, vanishingY);
            ctx.lineTo(bottomX, canvas.height);
            ctx.stroke();
        }

        // -------------------------------------------------------------
        // 2. Slow Flowing Holographic Waves (Digital energy currents)
        // -------------------------------------------------------------
        wavePhase1 += 0.0025;
        wavePhase2 += 0.0035;
        wavePhase3 += 0.0018;

        const waveY = canvas.height * 0.58;
        const drawWave = (phase, amp, freq, colorGrad) => {
            ctx.strokeStyle = colorGrad;
            
            // Draw a wider soft transparent layer underneath first to simulate dynamic glow
            ctx.lineWidth = 4.5;
            ctx.globalAlpha = 0.12;
            ctx.beginPath();
            for (let x = 0; x < canvas.width; x += 15) {
                const y = waveY + Math.sin(x * freq + phase) * amp;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            // Draw a sharp glowing core line
            ctx.lineWidth = 1.6;
            ctx.globalAlpha = 0.5;
            ctx.beginPath();
            for (let x = 0; x < canvas.width; x += 15) {
                const y = waveY + Math.sin(x * freq + phase) * amp;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
            ctx.globalAlpha = 1.0;
        };

        const waveColor1 = ctx.createLinearGradient(0, 0, canvas.width, 0);
        const waveColor2 = ctx.createLinearGradient(0, 0, canvas.width, 0);
        
        if (isLightMode) {
            waveColor1.addColorStop(0, 'rgba(37, 99, 235, 0.01)');
            waveColor1.addColorStop(0.5, 'rgba(6, 182, 212, 0.15)');
            waveColor1.addColorStop(1, 'rgba(139, 92, 246, 0.01)');
            
            waveColor2.addColorStop(0, 'rgba(139, 92, 246, 0.01)');
            waveColor2.addColorStop(0.5, 'rgba(37, 99, 235, 0.12)');
            waveColor2.addColorStop(1, 'rgba(6, 182, 212, 0.01)');
        } else if (isConstructionTheme) {
            waveColor1.addColorStop(0, 'rgba(249, 115, 22, 0.02)');
            waveColor1.addColorStop(0.5, 'rgba(226, 183, 71, 0.32)');
            waveColor1.addColorStop(1, 'rgba(249, 115, 22, 0.02)');
            
            waveColor2.addColorStop(0, 'rgba(226, 183, 71, 0.02)');
            waveColor2.addColorStop(0.5, 'rgba(249, 115, 22, 0.28)');
            waveColor2.addColorStop(1, 'rgba(226, 183, 71, 0.02)');
        } else {
            waveColor1.addColorStop(0, 'rgba(139, 92, 246, 0.02)');
            waveColor1.addColorStop(0.5, 'rgba(6, 182, 212, 0.28)');
            waveColor1.addColorStop(1, 'rgba(139, 92, 246, 0.02)');
            
            waveColor2.addColorStop(0, 'rgba(6, 182, 212, 0.02)');
            waveColor2.addColorStop(0.5, 'rgba(139, 92, 246, 0.24)');
            waveColor2.addColorStop(1, 'rgba(6, 182, 212, 0.02)');
        }

        drawWave(wavePhase1, 45, 0.0016, waveColor1);
        drawWave(-wavePhase2, 30, 0.0024, waveColor2);
        drawWave(wavePhase3, 20, 0.0011, waveColor1);

        // -------------------------------------------------------------
        // 3. Digital Data Packet Streaks (Shooting tech lasers)
        // -------------------------------------------------------------
        streaks.forEach(s => {
            s.update();
            s.draw();
        });

        // -------------------------------------------------------------
        // 4. Interactive Particles & Neural-Net Constellations
        // -------------------------------------------------------------
        particles.forEach(p => {
            p.update();
            p.draw();
        });

        // Compute distances and draw connections (neural net look)
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
                if (dist < 130) {
                    const alpha = (1 - dist / 130) * (isLightMode ? 0.08 : 0.22);
                    ctx.strokeStyle = isLightMode 
                        ? `rgba(0, 61, 130, ${alpha})`
                        : (isConstructionTheme ? `rgba(226, 183, 71, ${alpha})` : `rgba(6, 182, 212, ${alpha})`);
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }

        // Draw dynamic connection links from active mouse to nearby nodes
        if (mouse.x !== null) {
            particles.forEach(p => {
                const dist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
                if (dist < mouse.radius) {
                    const alpha = (1 - dist / mouse.radius) * (isLightMode ? 0.18 : 0.45);
                    ctx.strokeStyle = isLightMode 
                        ? `rgba(37, 99, 235, ${alpha})`
                        : (isConstructionTheme ? `rgba(226, 183, 71, ${alpha * 1.5})` : `rgba(6, 182, 212, ${alpha})`);
                    ctx.lineWidth = 1.3;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            });
        }

        animationFrameId = requestAnimationFrame(animate);
    }

    animate();
}

// DOM Logic
document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('themeToggleBtn');
    const root = document.documentElement; // <html> tag

    // Set initial icon
    if (root.classList.contains('light-mode')) {
        updateIcon('light');
    } else {
        updateIcon('dark');
    }

    // Initialize premium futuristic canvas background
    initTechBackground();

    // Toggle event
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            if (root.classList.contains('light-mode')) {
                // Switch to dark
                root.classList.remove('light-mode');
                localStorage.setItem('theme', 'dark');
                updateIcon('dark');
            } else {
                // Switch to light
                root.classList.add('light-mode');
                localStorage.setItem('theme', 'light');
                updateIcon('light');
            }
        });
    }

    function updateIcon(theme) {
        if (!themeBtn) return;
        if (theme === 'light') {
            themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
            themeBtn.setAttribute('aria-label', 'Switch to Dark Mode');
        } else {
            themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
            themeBtn.setAttribute('aria-label', 'Switch to Light Mode');
        }
    }
});

// ── Navbar scroll-glass enhancement ──────────────────────────
(function initNavbarScroll() {
    function applyScrollState() {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', applyScrollState, { passive: true });
    applyScrollState();
})();

// ── Auto-inject background layer if not already present ────────
(function injectBgLayer() {
    if (!document.querySelector('.tech-bg-layer')) {
        const layer = document.createElement('div');
        layer.className = 'tech-bg-layer';
        layer.setAttribute('aria-hidden', 'true');
        document.body.insertBefore(layer, document.body.firstChild);
    }
    for (let i = 1; i <= 5; i++) {
        if (!document.querySelector('.particle-' + i)) {
            const p = document.createElement('span');
            p.className = 'particle particle-' + i;
            p.setAttribute('aria-hidden', 'true');
            document.body.insertBefore(p, document.body.firstChild);
        }
    }
})();

// ── Auto-inject and update dynamic scroll progress bar ────────
(function initScrollProgressBar() {
    // Create progress bar element dynamically on load
    function setupProgressBar() {
        let bar = document.getElementById('globalScrollProgressBar');
        if (!bar) {
            bar = document.createElement('div');
            bar.id = 'globalScrollProgressBar';
            bar.className = 'scroll-progress-bar';
            document.body.appendChild(bar);
        }

        function updateProgressBar() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrollPercent = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
            bar.style.width = scrollPercent + '%';
        }

        window.addEventListener('scroll', updateProgressBar, { passive: true });
        updateProgressBar();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setupProgressBar);
    } else {
        setupProgressBar();
    }
})();

// ── Mobile Menu Toggle ────────
(function initMobileMenu() {
    document.addEventListener('DOMContentLoaded', () => {
        const mobileBtn = document.getElementById('mobileMenuBtn');
        const navLinks = document.getElementById('navLinks');
        
        if (mobileBtn && navLinks) {
            mobileBtn.addEventListener('click', () => {
                navLinks.classList.toggle('active');
                mobileBtn.classList.toggle('active');
                
                const isExpanded = mobileBtn.getAttribute('aria-expanded') === 'true';
                mobileBtn.setAttribute('aria-expanded', !isExpanded);
            });
            
            navLinks.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    navLinks.classList.remove('active');
                    mobileBtn.classList.remove('active');
                    mobileBtn.setAttribute('aria-expanded', 'false');
                });
            });
        }
    });
})();
