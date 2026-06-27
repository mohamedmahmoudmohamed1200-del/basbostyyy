/**
 * Premium Birthday Experience Engine
 * Architecture: Optimized Object Literals, High-Performance HTML5 Canvas Rendering
 */

// ==========================================================================
// VARIABLE CONFIGURATION (UPDATED)
// ==========================================================================
// تم تعديل التاريخ إلى يوم 5 شهر 6 سنة 2026
const RELATIONSHIP_START_DATE = "2026-06-05T00:00:00"; 

const LOVE_LETTER_TEXT = `My Beautiful Princess Basmala,

From the very moment you entered my life on June 5th, everything changed for the better. You bring an unmatched light, warmth, and grace into my world that leaves me in awe every single day. 

This website is a tiny reflection of the magical universe you deserve, my lovely Basbosty. Thank you for being my peace, my joy, and my absolute favorite person.

Happy Birthday, my love. Today and every single day, I celebrate you.`;

// ==========================================================================
// INITIALIZATION AND CORE OVERLAYS
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    IntroTimelineManager.init();
    BackgroundMusicManager.init();
    LiveCounterEngine.start();
    InteractiveFeatures.init();
    GlobalCanvasEngine.init();
});

/**
 * 1. Intro Timeline Manager
 */
const IntroTimelineManager = {
    init() {
        const introSection = document.getElementById("intro-landing");
        const enterBtn = document.getElementById("enter-experience-btn");
        const mainExp = document.getElementById("main-experience");

        setTimeout(() => {
            introSection.classList.add("ready");
        }, 12000);

        // تشغيل الموسيقى فوراً من أول نقرة على زر الدخول وتستمر شغالة طول الوقت
        enterBtn.addEventListener("click", () => {
            introSection.classList.add("fade-out");
            mainExp.classList.remove("hidden");
            
            BackgroundMusicManager.play(); // تشغيل فوري ومستمر
            ScrollObserverSystem.init();
            
            setTimeout(() => {
                introSection.remove();
            }, 16000);
        });
    }
};

/**
 * 2. Background Music Engine (تم تحديثه ليعمل بشكل دائم من أول نقرة)
 */
const BackgroundMusicManager = {
    audio: null,
    toggleBtn: null,
    isPlaying: false,

    init() {
        this.audio = document.getElementById("bg-music");
        this.toggleBtn = document.getElementById("audio-toggle");

        if(this.toggleBtn) {
            this.toggleBtn.addEventListener("click", () => this.toggle());
        }
    },

    play() {
        this.audio.play().then(() => {
            this.isPlaying = true;
            this.updateUI();
        }).catch(err => {
            console.log("Audio play gesture required.");
        });
    },

    toggle() {
        if (this.isPlaying) {
            this.audio.pause();
            this.isPlaying = false;
        } else {
            this.audio.play();
            this.isPlaying = true;
        }
        this.updateUI();
    },

    updateUI() {
        const text = this.toggleBtn.querySelector(".status-text");
        if(text) {
            text.textContent = this.isPlaying ? "Music On" : "Music Off";
        }
    }
};

/**
 * 3. High-Performance HTML5 Canvas Rendering Engine
 */
const GlobalCanvasEngine = {
    canvas: null,
    ctx: null,
    particles: [],
    fireworks: [],
    animationId: null,
    heartPathCache: null,

    init() {
        this.canvas = document.getElementById("global-canvas");
        this.ctx = this.canvas.getContext("2d");
        this.resize();
        window.addEventListener("resize", () => this.resize());

        this.createHeartCache();

        for (let i = 0; i < 25; i++) {
            this.spawnAmbientHeart();
        }

        this.renderLoop();
    },

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    },

    createHeartCache() {
        this.heartPathCache = new Path2D();
        this.heartPathCache.moveTo(0, 0);
        this.heartPathCache.bezierCurveTo(-5, -5, -15, -5, -15, 5);
        this.heartPathCache.bezierCurveTo(-15, 15, -5, 20, 0, 30);
        this.heartPathCache.bezierCurveTo(5, 20, 15, 15, 15, 5);
        this.heartPathCache.bezierCurveTo(15, -5, 5, -5, 0, 0);
    },

    spawnAmbientHeart() {
        this.particles.push({
            x: Math.random() * this.canvas.width,
            y: this.canvas.height + Math.random() * 100,
            size: Math.random() * 0.6 + 0.3,
            speedY: Math.random() * 1.2 + 0.6,
            driftX: Math.sin(Math.random() * Math.PI),
            driftSpeed: Math.random() * 0.02 + 0.01,
            alpha: Math.random() * 0.4 + 0.2,
            color: Math.random() > 0.5 ? '#ffb7c5' : '#d8b4f8'
        });
    },

    triggerExplosion(originX, originY, dynamicColorSet = null) {
        const count = 40;
        const targetColors = dynamicColorSet || ['#ffb7c5', '#b76e79', '#d8b4f8', '#fffafa'];
        
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 4 + 2;
            this.particles.push({
                x: originX,
                y: originY,
                size: Math.random() * 0.5 + 0.2,
                speedX: Math.cos(angle) * velocity,
                speedY: Math.sin(angle) * velocity,
                gravity: 0.04,
                alpha: 1,
                decay: Math.random() * 0.02 + 0.01,
                color: targetColors[Math.floor(Math.random() * targetColors.length)],
                isExplosion: true
            });
        }
    },

    triggerLaunchFirework() {
        const originX = Math.random() * (this.canvas.width * 0.6) + (this.canvas.width * 0.2);
        const targetY = Math.random() * (this.canvas.height * 0.4) + (this.canvas.height * 0.1);
        
        this.fireworks.push({
            currentX: originX,
            currentY: this.canvas.height,
            targetY: targetY,
            speed: 7,
            color: `hsl(${Math.random() * 360}, 85%, 75%)`
        });
    },

    renderLoop() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        for(let f = this.fireworks.length - 1; f >= 0; f--) {
            let fw = this.fireworks[f];
            fw.currentY -= fw.speed;
            
            this.ctx.beginPath();
            this.ctx.fillStyle = fw.color;
            this.ctx.arc(fw.currentX, fw.currentY, 3, 0, Math.PI*2);
            this.ctx.fill();

            if(fw.currentY <= fw.targetY) {
                this.triggerExplosion(fw.currentX, fw.currentY, [fw.color, '#fff', '#ffb7c5']);
                this.fireworks.splice(f, 1);
            }
        }

        for (let i = this.particles.length - 1; i >= 0; i--) {
            let p = this.particles[i];

            if (!p.isExplosion) {
                p.y -= p.speedY;
                p.driftX += p.driftSpeed;
                p.x += Math.sin(p.driftX) * 0.4;

                if (p.y < -40) {
                    p.y = this.canvas.height + 40;
                    p.x = Math.random() * this.canvas.width;
                }

                this.ctx.save();
                this.ctx.translate(p.x, p.y);
                this.ctx.scale(p.size, p.size);
                this.ctx.globalAlpha = p.alpha;
                this.ctx.fillStyle = p.color;
                this.ctx.fill(this.heartPathCache);
                this.ctx.restore();
            } else {
                p.x += p.speedX;
                p.speedY += p.gravity;
                p.y += p.speedY;
                p.alpha -= p.decay;

                if (p.alpha <= 0) {
                    this.particles.splice(i, 1);
                    continue;
                }

                this.ctx.save();
                this.ctx.globalAlpha = p.alpha;
                this.ctx.fillStyle = p.color;
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.size * 10, 0, Math.PI * 2);
                this.ctx.fill();
                this.ctx.restore();
            }
        }

        this.animationId = requestAnimationFrame(() => this.renderLoop());
    }
};

/**
 * 4. Scroll Observer System
 */
const ScrollObserverSystem = {
    hasTyped: false,

    init() {
        const thresholdSetting = window.innerWidth > 768 ? 0.3 : 0.1;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (entry.target.id === "scroll-trigger-letter" && !this.hasTyped) {
                        entry.target.classList.add("reveal-active");
                        this.executeLetterTyping();
                        this.hasTyped = true;
                    }
                }
            });
        }, { threshold: thresholdSetting });

        const targetLetter = document.getElementById("scroll-trigger-letter");
        if(targetLetter) observer.observe(targetLetter);
    },

    executeLetterTyping() {
        const container = document.getElementById("typing-love-letter");
        let index = 0;

        function type() {
            if (index < LOVE_LETTER_TEXT.length) {
                container.textContent += LOVE_LETTER_TEXT.charAt(index);
                index++;
                let customDelay = 35;
                if(LOVE_LETTER_TEXT.charAt(index-1) === '.' || LOVE_LETTER_TEXT.charAt(index-1) === ',') {
                    customDelay = 350;
                }
                setTimeout(type, customDelay);
            }
        }
        type();
    }
};

/**
 * 5. Interactive UI Element Features Logic Modules
 */
const InteractiveFeatures = {
    init() {
        this.setupCakeInteraction();
        this.setupGalleryInteraction();
        this.setupSurpriseModal();
        this.setupGiftBoxInteraction();
    },

    setupCakeInteraction() {
        const cake = document.getElementById("birthday-cake");
        const flame = document.getElementById("candle-flame");

        cake.addEventListener("click", (e) => {
            if (flame.classList.contains("unlit")) {
                flame.classList.remove("unlit");
                cake.classList.add("zoom-activated");
                
                const rect = cake.getBoundingClientRect();
                GlobalCanvasEngine.triggerExplosion(rect.left + (rect.width/2), rect.top);

                setTimeout(() => {
                    cake.classList.remove("zoom-activated");
                }, 1200);
            } else {
                flame.classList.add("unlit");
                flame.classList.add("extinguished");
                setTimeout(() => {
                    flame.classList.remove("extinguished");
                }, 2000);
            }
        });
    },

    setupGalleryInteraction() {
        const cards = document.querySelectorAll(".polaroid-card");
        cards.forEach(card => {
            card.addEventListener("click", () => {
                card.classList.toggle("flipped");
            });
        });
    },

    setupSurpriseModal() {
        const btn = document.getElementById("glowing-surprise-btn");
        const overlay = document.getElementById("popup-modal");
        const closeBtn = document.getElementById("close-modal");

        btn.addEventListener("click", (e) => {
            overlay.classList.add("pop-visible");
            
            for(let k = 0; k < 5; k++) {
                setTimeout(() => {
                    GlobalCanvasEngine.triggerLaunchFirework();
                }, k * 450);
            }
        });

        closeBtn.addEventListener("click", () => {
            overlay.classList.remove("pop-visible");
        });
    },

    setupGiftBoxInteraction() {
        const gift = document.getElementById("interactive-gift");
        gift.addEventListener("click", () => {
            if(!gift.classList.contains("opened-state")) {
                gift.classList.add("opened-state");
                
                const rect = gift.getBoundingClientRect();
                for(let j=0; j<3; j++) {
                    setTimeout(() => {
                        GlobalCanvasEngine.triggerExplosion(rect.left + (rect.width/2), rect.top + 20);
                    }, j * 200);
                }
            }
        });
    }
};

/**
 * 6. Live Countdown Engine
 */
const LiveCounterEngine = {
    start() {
        const targetMs = new Date(RELATIONSHIP_START_DATE).getTime();

        const updateClock = () => {
            const now = new Date().getTime();
            const absoluteDifference = now - targetMs;

            if (absoluteDifference < 0) return; 

            const days = Math.floor(absoluteDifference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((absoluteDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((absoluteDifference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((absoluteDifference % (1000 * 60)) / 1000);

            document.getElementById("count-days").textContent = days.toString().padStart(2, '0');
            document.getElementById("count-hours").textContent = hours.toString().padStart(2, '0');
            document.getElementById("count-minutes").textContent = minutes.toString().padStart(2, '0');
            document.getElementById("count-seconds").textContent = seconds.toString().padStart(2, '0');
        };

        updateClock();
        setInterval(updateClock, 1000);
    }
};