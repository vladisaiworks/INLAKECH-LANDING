/**
 * ANIMATIONS CONTROLLER
 * Handles GSAP ScrollTrigger animations and SVG/Canvas rendering.
 */

gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {
    initGeneralReveals();
    initParallax();
    initManifestoSequence();
    initLocationSequence();
    initCarouselReveal(); // NEW: Carousel Reveal
    initAtmosphere(); // Deprecated
    // initSunlight(); // Removed
    initAmbientLight(); // NEW: Living Atmosphere Orbs
    initMasterPlanSequence();
    initProgressSequence(); // Section 5: Timeline
    initParticipationSequence(); // Section 6: Three Doors
    initTeamSequence(); // Section 7: Human Architecture
    initDossierSequence(); // Section 8: Final CTA
});

/* --- 1. GENERAL REVEALS --- */
function initGeneralReveals() {
    const revealElements = document.querySelectorAll("h1, .cta-wrapper, li, .grid-cols-2 > div");
    revealElements.forEach((el) => {
        gsap.fromTo(el,
            { y: 30, opacity: 0 },
            {
                y: 0, opacity: 1, duration: 1, ease: "power2.out",
                scrollTrigger: {
                    trigger: el, start: "top 85%", toggleActions: "play none none reverse"
                }
            }
        );
    });
}

/* --- 2. PARALLAX EFFECTS --- */
function initParallax() {
    gsap.to(".background-layer img", {
        yPercent: 30, ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true }
    });
}

/* --- 2.5 MANIFESTO SEQUENCE --- */
function initManifestoSequence() {
    gsap.to(".manifesto-bg", {
        opacity: 1, duration: 2, ease: "power2.out",
        scrollTrigger: { trigger: "#manifesto", start: "top 60%", end: "center center", scrub: 1 }
    });

    const items = gsap.utils.toArray(".manifesto-stagger");
    items.forEach((item) => {
        gsap.fromTo(item,
            { y: 50, opacity: 0 },
            {
                y: 0, opacity: 1, duration: 1.2, ease: "power3.out",
                scrollTrigger: {
                    trigger: item, start: "top 85%", end: "top 40%", toggleActions: "play none none reverse", scrub: 0.5
                }
            }
        );
    });
}

/* --- 3. LOCATION SEQUENCE --- */
function initLocationSequence() {
    gsap.set(".parchment-img", { rotationX: 70, scale: 0.9, y: 100, opacity: 0, transformPerspective: 2500, transformOrigin: "center center" });
    gsap.set(["#location h3", "#location h2"], { opacity: 0, y: 30 });
    gsap.set([".pillar-box"], { opacity: 0 });
    gsap.set(".custom-map-pin", { opacity: 0, y: 50, scale: 0, transformOrigin: "bottom center" });

    const tlApproach = gsap.timeline({ scrollTrigger: { trigger: "#location", start: "top 85%", end: "center center", scrub: 1 } });
    tlApproach.to(["#location h3", "#location h2"], { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, 0);
    tlApproach.to(".parchment-img", { rotationX: 0, scale: 1, y: 0, opacity: 1, duration: 1, ease: "sine.out" }, 0);

    const tlReveal = gsap.timeline({ scrollTrigger: { trigger: "#location", start: "center center", end: "+=2200", pin: true, scrub: 1, anticipatePin: 1 } });
    tlReveal.to(".custom-map-pin", { opacity: 1, y: 0, scale: 1, duration: 1, ease: "back.out(1.7)" });
    tlReveal.to(".pillar-1", { opacity: 1, duration: 1 }, "-=0.2");
    tlReveal.to(".pillar-2", { opacity: 1, duration: 1 }, "-=0.2");
    tlReveal.to(".pillar-3", { opacity: 1, duration: 1 }, "-=0.2");
}

/* --- 4. MASTER PLAN REVEALS --- */
function initMasterPlanSequence() {
    // Parallax effect REMOVED as requested for simplicity
    /* 
    gsap.fromTo(".master-bg-img", 
        { scale: 1.1 }, 
        { scale: 1, ease: "none", scrollTrigger: { trigger: "#master-plan", start: "top bottom", end: "bottom top", scrub: true } }
    );
    */

    // Initial Reveal - SIMPLE FADE IN ONLY
    // Decoupled animations to fix rendering bug with backdrop-filter

    // 1. Image Wrapper
    gsap.fromTo(".master-bg-wrapper",
        { opacity: 0 },
        {
            opacity: 1,
            duration: 0.5, // Faster (was 1.0)
            ease: "power2.out",
            scrollTrigger: {
                trigger: "#master-plan",
                start: "top 75%", // Starts earlier (was 65%)
                toggleActions: "play reverse play reverse"
            }
        }
    );

    // 2. Hotspots (Animated directly to preserve rendering quality)
    gsap.fromTo(".mp-hotspot",
        { opacity: 0 },
        {
            opacity: 1,
            duration: 0.5, // Faster (was 1.0)
            delay: 0.2, // Slight staggered entry after map
            ease: "power2.out",
            scrollTrigger: {
                trigger: "#master-plan",
                start: "top 75%", // Starts earlier (was 65%)
                toggleActions: "play reverse play reverse"
            }
        }
    );

    // Text Content Animation
    const tl = gsap.timeline({ scrollTrigger: { trigger: "#master-plan", start: "top 60%", toggleActions: "play reverse play reverse" } });
    tl.fromTo(".plan-content > span", { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.8, ease: "power2.out" }, 0);
    tl.fromTo(".plan-content > h2", { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.8, ease: "power2.out" }, 0.2);
    tl.fromTo(".plan-content > p", { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.8, ease: "power2.out" }, 0.4);
    tl.fromTo(".accordion-item", { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power2.out" }, 0.6);
}

/* --- 5. PROGRESS SECTION: TIMELINE --- */
function initProgressSequence() {
    const svg = document.getElementById('timelineSvg');
    const path = document.getElementById('timelinePath');
    const mask = document.getElementById('textProtectionMask');
    const progressTitle = document.querySelector('.progress-title');
    const milestones = document.querySelectorAll('.timeline-milestone');
    const container = document.querySelector('.timeline-container');
    const section = document.getElementById('progress');
    const anchors = document.querySelectorAll('.line-anchor');
    const textBlocks = document.querySelectorAll('.timeline-text');

    // Fallback Canvas
    const canvas = document.getElementById('timelineCanvas');
    const useSVG = svg && path;
    const useCanvas = canvas && !useSVG;

    if (!container || !section) return;

    // --- Helpers ---
    function resizeRenderTarget() {
        const rect = container.getBoundingClientRect();
        if (useSVG) {
            svg.setAttribute('width', rect.width);
            svg.setAttribute('height', rect.height);
            svg.setAttribute('viewBox', `0 0 ${rect.width} ${rect.height}`);
            if (mask) updateMask();
        } else if (useCanvas) {
            const dpr = window.devicePixelRatio || 1;
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            canvas.style.width = rect.width + 'px';
            canvas.style.height = rect.height + 'px';
            canvas.getContext('2d').scale(dpr, dpr);
        }
    }

    function getAnchorPositions() {
        const containerRect = container.getBoundingClientRect();
        const positions = [];
        anchors.forEach((anchor) => {
            const rect = anchor.getBoundingClientRect();
            positions.push({
                x: rect.left + rect.width / 2 - containerRect.left,
                y: rect.top + rect.height / 2 - containerRect.top
            });
        });
        if (positions.length === 0) {
            const w = container.offsetWidth;
            const h = container.offsetHeight;
            return [
                { x: w * 0.15, y: h * 0.05 },
                { x: w * 0.85, y: h * 0.22 },
                { x: w * 0.15, y: h * 0.44 },
                { x: w * 0.50, y: h * 0.90 }
            ];
        }
        return positions;
    }

    function getExclusionZones() {
        if (!textBlocks.length) return [];
        const containerRect = container.getBoundingClientRect();
        const zones = [];
        const PADDING = 24;
        textBlocks.forEach((block) => {
            const rect = block.getBoundingClientRect();
            zones.push({
                x: rect.left - containerRect.left - PADDING,
                y: rect.top - containerRect.top - PADDING,
                width: rect.width + PADDING * 2,
                height: rect.height + PADDING * 2
            });
        });
        return zones;
    }

    function updateMask() {
        if (!mask) return;
        mask.querySelectorAll('rect.exclusion').forEach(r => r.remove());
        const zones = getExclusionZones();
        zones.forEach((zone) => {
            const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            rect.setAttribute('class', 'exclusion');
            rect.setAttribute('x', zone.x);
            rect.setAttribute('y', zone.y);
            rect.setAttribute('width', zone.width);
            rect.setAttribute('height', zone.height);
            rect.setAttribute('fill', 'black');
            mask.appendChild(rect);
        });
    }

    function generatePath(progress) {
        if (progress <= 0) return '';
        const pts = getAnchorPositions();
        if (pts.length < 4) return '';
        const w = container.offsetWidth;
        const h = container.offsetHeight;

        // Curves
        const s1_start = pts[0];
        const s1_cp1 = { x: pts[0].x, y: pts[0].y + h * 0.10 };
        const s1_cp2 = { x: pts[1].x, y: pts[1].y - h * 0.10 };
        const s1_end = pts[1];

        const s2_start = pts[1];
        const s2_cp1 = { x: pts[1].x, y: pts[1].y + h * 0.12 };
        const s2_cp2 = { x: pts[2].x + w * 0.30, y: pts[2].y - h * 0.05 };
        const s2_end = pts[2];

        const s3_start = pts[2];
        const s3_cp1 = { x: pts[2].x + w * 0.20, y: pts[2].y + h * 0.10 };
        const s3_cp2 = { x: pts[3].x, y: pts[3].y - h * 0.15 };
        const s3_end = pts[3];

        let d = '';
        const getPartial = (p0, p1, p2, p3, t) => {
            const lerp = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
            const q0 = lerp(p0, p1, t), q1 = lerp(p1, p2, t), q2 = lerp(p2, p3, t);
            const r0 = lerp(q0, q1, t), r1 = lerp(q1, q2, t);
            const s = lerp(r0, r1, t);
            return { cp1: q0, cp2: r0, end: s };
        };

        if (progress > 0) {
            const t1 = Math.min(1, progress / 0.33);
            const p1 = getPartial(s1_start, s1_cp1, s1_cp2, s1_end, t1);
            d = `M ${s1_start.x} ${s1_start.y} C ${p1.cp1.x} ${p1.cp1.y}, ${p1.cp2.x} ${p1.cp2.y}, ${p1.end.x} ${p1.end.y}`;
        }
        if (progress > 0.33) {
            const t2 = Math.min(1, (progress - 0.33) / 0.33);
            const p2 = getPartial(s2_start, s2_cp1, s2_cp2, s2_end, t2);
            d += ` C ${p2.cp1.x} ${p2.cp1.y}, ${p2.cp2.x} ${p2.cp2.y}, ${p2.end.x} ${p2.end.y}`;
        }
        if (progress > 0.66) {
            const t3 = Math.min(1, (progress - 0.66) / 0.34);
            const p3 = getPartial(s3_start, s3_cp1, s3_cp2, s3_end, t3);
            d += ` C ${p3.cp1.x} ${p3.cp1.y}, ${p3.cp2.x} ${p3.cp2.y}, ${p3.end.x} ${p3.end.y}`;
        }
        return d;
    }

    function drawLine(progress) {
        if (useSVG) {
            // FIX: Ensure we call the correct function name 'generatePath'
            const d = generatePath(progress);
            path.setAttribute('d', d);
        } else if (useCanvas) {
            // Basic Canvas fallback if SVG missing
            const ctx = canvas.getContext('2d');
            const w = container.offsetWidth;
            const h = container.offsetHeight;
            ctx.clearRect(0, 0, w, h);
            // ... (Simple line logic omitted for brevity, focusing on SVG repair)
        }
    }

    // --- Execution ---
    resizeRenderTarget();
    window.addEventListener('resize', () => { resizeRenderTarget(); ScrollTrigger.refresh(); });

    gsap.set(milestones, { opacity: 0, y: 20, scale: 0.95 });
    gsap.set(progressTitle, { opacity: 0, y: 40 });

    ScrollTrigger.create({
        trigger: section, start: "top 85%", end: "top 65%", scrub: true,
        onUpdate: (self) => gsap.to(progressTitle, { opacity: self.progress, y: 40 * (1 - self.progress), overwrite: "auto" })
    });

    ScrollTrigger.create({
        trigger: section, start: "top 60%", end: "top 50%", scrub: true,
        onUpdate: (self) => gsap.to(milestones[0], { opacity: self.progress, y: 20 * (1 - self.progress), overwrite: "auto" })
    });

    ScrollTrigger.create({
        trigger: section, start: "top 50%", end: "bottom 85%", scrub: 1,
        onUpdate: (self) => {
            const p = self.progress;
            drawLine(p);
            if (mask) updateMask();

            // Milestones 2 & 3 - Adjusted timings to appear earlier as requested
            // Index 1 (2nd milestone): 0.20 (was 0.30)
            // Index 2 (3rd milestone): 0.45 (was 0.60)
            const milestonesStart = [0.20, 0.45];

            [1, 2].forEach((idx, i) => {
                const startP = milestonesStart[i];
                if (p >= startP) {
                    const localP = Math.min(1, (p - startP) / 0.15);
                    gsap.to(milestones[idx], { opacity: localP, y: 20 * (1 - localP), overwrite: "auto" });
                } else {
                    gsap.to(milestones[idx], { opacity: 0, y: 20, overwrite: "auto" });
                }
            });

            // Milestone 4: Start later (0.90) to ensure line arrives first
            if (p >= 0.90) {
                const localP = Math.min(1, (p - 0.90) / 0.08); // Faster reveal at the very end
                gsap.to(milestones[3], { opacity: localP, y: 20 * (1 - localP), overwrite: "auto" });

                // GLOW LOGIC RESTORED: Turn on light ONLY when fully visible
                const iconBox = milestones[3].querySelector('.timeline-icon-box');
                if (localP > 0.99) {
                    iconBox.classList.add('glow-active');
                } else {
                    iconBox.classList.remove('glow-active');
                }
            } else {
                gsap.to(milestones[3], { opacity: 0, y: 20, overwrite: "auto" });
                // Cleanup glow
                const iconBox = milestones[3].querySelector('.timeline-icon-box');
                if (iconBox) iconBox.classList.remove('glow-active');
            }
        }
    });
}

/* --- 6. PARTICIPATION SEQUENCE (Three Doors) --- */
function initParticipationSequence() {
    const section = document.querySelector('#participation');
    const title = section.querySelector('h2');
    const subtitle = section.querySelector('.text-mist');
    const cards = section.querySelectorAll('.card-scene');

    const tlText = gsap.timeline({ scrollTrigger: { trigger: section, start: "top 45%", toggleActions: "play reverse play reverse" } });
    tlText.fromTo(title, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power2.out" });
    tlText.fromTo(subtitle, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power2.out" }, "-=0.6");

    gsap.fromTo(cards, { y: 60, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1.2, stagger: 0.25, ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 40%", toggleActions: "play reverse play reverse" }
    });
}

/* --- 7. TEAM SEQUENCE (Human Architecture) --- */
function initTeamSequence() {
    const section = document.querySelector('#team');
    const title = section.querySelector('h2');
    const members = section.querySelectorAll('.team-member');
    const footerText = section.querySelector('.text-center:last-child');

    gsap.fromTo(title, { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1, ease: "power2.out",
        scrollTrigger: { trigger: section, start: "top 45%", toggleActions: "play reverse play reverse" }
    });

    gsap.fromTo(members, { y: 50, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power2.out",
        scrollTrigger: { trigger: section, start: "top 40%", toggleActions: "play reverse play reverse" }
    });

    if (footerText) {
        gsap.fromTo(footerText, { y: 30, opacity: 0 }, {
            y: 0, opacity: 1, duration: 1, ease: "power2.out", delay: 0.5,
            scrollTrigger: { trigger: section, start: "top 40%", toggleActions: "play reverse play reverse" }
        });
    }
}

/* --- 3.5 CAROUSEL REVEAL (Dynamic) --- */
function initCarouselReveal() {
    // Dynamic entry for Carousel Section
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: "#carousel-section",
            start: "top 70%",
            end: "bottom 30%",
            toggleActions: "play reverse play reverse"
        }
    });

    tl.from("#carousel-section .carousel-title-block", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    })
        .from(".integrated-carousel-wrapper", {
            y: 100,
            opacity: 0,
            filter: "blur(10px)",
            duration: 1.2,
            ease: "power3.out"
        }, "-=0.6");
}

/* --- GLOBAL ATMOSPHERE (Deprecated) --- */
function initAtmosphere() {
    // Deprecated - functionality moved to initSunlight
}

/* --- 8. DOSSIER SEQUENCE --- */
function initDossierSequence() {
    const section = document.querySelector('#dossier');
    if (!section) return;

    const elementsToReveal = section.querySelectorAll('.container > *');

    gsap.fromTo(elementsToReveal,
        { y: 40, opacity: 0 },
        {
            y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power2.out",
            scrollTrigger: {
                trigger: section,
                start: "top 70%",
                toggleActions: "play reverse play reverse"
            }
        }
    );
}

/* --- 9. GLOBAL WAVE LIGHT (Continuous & Scroll-Linked) --- */
function initAmbientLight() {
    const globalLight = document.getElementById('global-ambient-light');
    const wave = document.querySelector('.light-wave');

    if (!globalLight || !wave) return;

    // 1. Reveal Global Layer immediately (or with slight delay)
    gsap.to(globalLight, { opacity: 1, duration: 2, delay: 0.5 });

    // 2. Parallax Motion (The "Travel" Effect)
    // As user scrolls entire page, the wave moves DOWN relative to viewport
    // creating the feeling it accompanies the user.
    gsap.to(wave, {
        y: "30vh", // Total travel distance
        ease: "none",
        scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            scrub: 1.5 // Smooth catch-up
        }
    });

    // 3. Diagonal Drift (Separate subtle x-axis motion linked to scroll)
    gsap.to(wave, {
        x: "10vw",
        ease: "none",
        scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            scrub: 3 // Slower, disconnected from vertical speed
        }
    });
}
