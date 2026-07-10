/**
 * AHZAM PORTFOLIO — MAIN SCRIPT
 * Sections: Loader, Cursor, Lenis, Hero, Services, Skills, Projects, Testimonials
 */

document.addEventListener("DOMContentLoaded", () => {
  // ─── Register GSAP Plugins ───────────────────────────────────────────────
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  // ─── Smooth Scroll (Lenis) ───────────────────────────────────────────────
  const lenis = new Lenis({ lerp: 0.07, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // ─── Custom Cursor ───────────────────────────────────────────────────────
  const dot = document.querySelector(".cursor-dot");
  const circle = document.querySelector(".cursor-circle");

  if (dot && circle) {
    gsap.set([dot, circle], { xPercent: -50, yPercent: -50 });
    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const mouse = { x: pos.x, y: pos.y };
    const speed = 0.2;

    const xSet = gsap.quickSetter(circle, "x", "px");
    const ySet = gsap.quickSetter(circle, "y", "px");

    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      gsap.to(dot, { duration: 0.1, x: e.clientX, y: e.clientY });
    });

    gsap.ticker.add(() => {
      const dt = 1 - Math.pow(1 - speed, gsap.ticker.deltaRatio());
      pos.x += (mouse.x - pos.x) * dt;
      pos.y += (mouse.y - pos.y) * dt;
      xSet(pos.x);
      ySet(pos.y);
    });

    document
      .querySelectorAll(
        "a, button, .service-card, .tool-item, .project-item, .card",
      )
      .forEach((el) => {
        el.addEventListener("mouseenter", () =>
          circle.classList.add("hovered"),
        );
        el.addEventListener("mouseleave", () =>
          circle.classList.remove("hovered"),
        );
      });
  }

  // ─── LOADER ──────────────────────────────────────────────────────────────
  const loader = document.getElementById("loader");
  const loaderNum = document.getElementById("loader-num");
  const words = document.querySelectorAll(".loader-word");
  const loaderLine = document.querySelector(".loader-line");
  const loaderCounter = document.querySelector(".loader-counter");
  const loaderLineWrap = document.querySelector(".loader-line-wrap"); // Line container ko select kiya

  let progress = 0;
  const counterTween = gsap.to(
    { val: 0 },
    {
      val: 100,
      duration: 2.6,
      ease: "power1.inOut",
      onUpdate() {
        progress = Math.round(this.targets()[0].val);
        if (loaderNum) loaderNum.textContent = progress;
      },
    },
  );

  const loaderTl = gsap.timeline({
    onComplete: () => {
      document.body.style.overflow = "auto";
      initHeroAnimation();
    },
  });

  document.body.style.overflow = "hidden";

  loaderTl
    // 1. Progress line 100% hogi aur counter smoothly show hoga
    .to(loaderLine, { width: "100%", duration: 2.6, ease: "power1.inOut" }, 0)
    .to(loaderCounter, { opacity: 1, duration: 0.4 }, 0)

    // 2. Words center mein upar ki taraf move hoke aayenge
    .to(
      words,
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.25,
        ease: "power3.out",
      },
      0.4,
    )

    // 3. Line aur Counter ko fade aur hide kiya (Zoom hone se phele)
    .to(
      [loaderLineWrap, loaderCounter],
      { opacity: 0, duration: 0.3, ease: "power2.inOut" },
      2.6,
    )
    .set([loaderLineWrap, loaderCounter], { display: "none" }) // Instantly removed from layout

    // 4. Text Zoom-out / Exit animations (Ab yeh bilkul clean screen par chalegi)
    .to(
      words[0],
      { y: "-120%", opacity: 0, duration: 0.7, ease: "power2.in" },
      "+=0.1",
    )
    .to(
      words[2],
      { y: "120%", opacity: 0, duration: 0.7, ease: "power2.in" },
      "<",
    )
    .to(
      words[1],
      { scale: 40, opacity: 0, duration: 0.9, ease: "power2.in" },
      "-=0.3",
    )

    // 5. Poore loader screen ka exit
    .to(loader, { opacity: 0, duration: 0.3, pointerEvents: "none" }, "-=0.1")
    .set(loader, { display: "none" });

 // ─── HERO ANIMATION ──────────────────────────────────────────────────────
function initHeroAnimation() {
  const heroTl = gsap.timeline({
    defaults: { ease: "power3.out" },
  });

  heroTl
    // LEFT CONTENT FIRST
    .to(".hero-eyebrow", {
      opacity: 1,
      y: 0,
      duration: 0.6,
    })
    .to(
      ".title-line",
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
      },
      "-=0.3",
    )
    .to(
      ".hero-desc",
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
      },
      "-=0.4",
    )
    .to(
      ".hero-cta",
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
      },
      "-=0.3",
    )
    .to(
      ".hero-stats",
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
      },
      "-=0.3",
    )
    .addLabel("leftDone")

    // RIGHT VISUAL (image stack)
    .to(
      ".main-img",
      {
        opacity: 1,
        scale: 1,
        duration: 0.9,
      },
      "-=0.6",
    )
    .fromTo(
      ".menu-icon",
      {
        scale: 0,
        opacity: 0,
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        ease: "elastic.out(1, 0.5)",
      },
      "-=0.4",
    );

  // Note: initial hidden states (opacity:0, y:30 etc.) are set once,
  // immediately on page load — see top of DOMContentLoaded — NOT here.
  // Setting them here (after the loader) caused elements to flash
  // visible then snap hidden before this animation ran.
}

  // ─── MENU LOGIC ──────────────────────────────────────────────────────────
  const menuIcon = document.getElementById("menuIcon");
  const navSlideout = document.getElementById("navSlideout");
  let lastScrollY = 0;

  menuIcon.addEventListener("click", () => {
    menuIcon.classList.toggle("open");
    navSlideout.classList.toggle("open");
  });

  document.querySelectorAll(".slideout-link").forEach((link) => {
    link.addEventListener("click", () => {
      menuIcon.classList.remove("open");
      navSlideout.classList.remove("open");
    });
  });

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    const heroHeight =
      document.querySelector("#home")?.offsetHeight * 0.5 || 500;

    if (y < lastScrollY || y < heroHeight) {
      menuIcon.classList.remove("hidden");
      menuIcon.classList.add("visible");
    } else if (!menuIcon.classList.contains("open")) {
      menuIcon.classList.add("hidden");
      menuIcon.classList.remove("visible");
    }
    lastScrollY = y;
  });

  // ─── SMOOTH SCROLL TO ────────────────────────────────────────────────────

  // ─── ABOUT TEXT REVEAL ───────────────────────────────────────────────────

  gsap.utils.toArray(".reveal-text").forEach((el) => {
    // Lines ko array me convert kiya
    const lines = [
      { text: "Crafting the web", class: "line-white" },
      { text: "one pixel", class: "line-gold" },
      { text: "at a time.", class: "line-white" },
    ];

    // Element ko empty kar k structure create kiya
    el.innerHTML = "";

    lines.forEach((line) => {
      const span = document.createElement("span");
      span.className = line.class;
      span.setAttribute("data-text", line.text);
      span.textContent = line.text;

      // Initial hidden clip value
      gsap.set(span, { "--clip-value": "100%" });
      el.appendChild(span);
    });

    // Timeline banayi taake teeno lines ek k baad ek smooth reveal hon
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        end: "bottom 45%",
        scrub: true,
      },
    });

    // Teeno spans par baari baari clip value animation chalegi
    el.querySelectorAll("span").forEach((span) => {
      tl.to(
        span,
        {
          "--clip-value": "0%",
          ease: "none",
        },
        ">",
      ); // ">" ka matlab hai pichli line khatam hote hi agli shuru ho
    });
  });

  // ─── SERVICES MARQUEE ROWS ───────────────────────────────────────────────
  ScrollTrigger.create({
    trigger: ".services-section",
    start: "top 90%",
    end: "bottom 10%",
    scrub: 1.5, // Smoothness trigger speed
    onUpdate: (self) => {
      const p = self.progress;

      // row-left classes left side slide hongi (0% se -40%)
      gsap.set(".row-left", { x: `${0 - p * 40}%` });

      // row-right classes right side slide hongi (-30% se 10%)
      gsap.set(".row-right", { x: `${-30 + p * 40}%` });
    },
  });

  // ─── PROJECTS STAGGER ────────────────────────────────────────────────────
  gsap.from(".project-item", {
    opacity: 0,
    x: -40,
    duration: 0.7,
    stagger: 0.15,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".projects-list",
      start: "top 80%",
    },
  });

  // ─── CONTACT SECTION ─────────────────────────────────────────────────────
  gsap.from(".contact-left > *", {
    opacity: 0,
    y: 40,
    duration: 0.7,
    stagger: 0.12,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".contact-section",
      start: "top 75%",
    },
  });
  gsap.from(".form-group", {
    opacity: 0,
    y: 30,
    duration: 0.5,
    stagger: 0.1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".contact-form-wrap",
      start: "top 80%",
    },
  });

  // ─── SKILLS CARDS (STICKY FLIP) ──────────────────────────────────────────
  const mm = gsap.matchMedia();
  mm.add("(min-width: 1000px)", () => {
    const cardsWrapper = document.querySelector(".card-container");
    const cardElements = document.querySelectorAll(".card");

    // Ek hi Master Timeline banayein aur usko seedha ScrollTrigger se scrub karein
    // Isse manual .play() aur .reverse() ke glitches khatam ho jayenge!
    const masterTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".skills-section",
        start: "top top",
        end: `+=${window.innerHeight * 2}px`,
        pin: true,
        pinSpacing: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    });

    // Step 1: Width shrink hona (0% se 30% progress tak)
    masterTl
      .to(cardsWrapper, {
        width: "94%",
        duration: 1,
      })

      // Step 2: Gap open hona aur border radius aana (30% se 60% progress tak)
      .to(cardsWrapper, { gap: 24, duration: 1 }, "+=0.2")
      .to("#card-1", { x: -20, duration: 1 }, "<")
      .to("#card-3", { x: 20, duration: 1 }, "<")
      .to(cardElements, { borderRadius: "20px", duration: 1 }, "<")

      // Step 3: Cards ka 3D Flip hona aur thoda tilt hona (60% se 100% progress tak)
      .to(
        ".card",
        {
          rotationY: 180,
          duration: 1.5,
          ease: "power2.inOut",
          stagger: 0.12,
          transformOrigin: "center center",
        },
        "+=0.2",
      )
      .to(
        ["#card-1", "#card-3"],
        {
          y: 20,
          rotationZ: (i) => (i === 0 ? -5 : 5),
          duration: 1.5,
          ease: "power2.inOut",
        },
        "<",
      )

      // Circles ke animation ko master timeline me include kiya takki scroll ke sath smooth chale
      .add(() => {
        animateCircles();
      }, "-=0.5")
      // Reverse scroll par reset karne ke liye
      .add(() => {}, "+=0.1"); // Small buffer

    return () => {
      // Cleanup everything properly
      masterTl.kill();
    };
  });

  function animateCircles() {
    document.querySelectorAll(".progress-circle").forEach((circle) => {
      const pct = parseInt(circle.getAttribute("data-percentage")) || 0;
      const ring = circle.querySelector(".progress-ring-circle");
      const text = circle.querySelector(".progress-text");
      const circum = 276.46;
      const offset = circum - (pct / 100) * circum;

      gsap.to(ring, {
        strokeDashoffset: offset,
        duration: 1.2,
        ease: "power2.out",
      });
      gsap.to(
        { val: parseInt(text.textContent) || 0 },
        {
          val: pct,
          duration: 1.2,
          ease: "power2.out",
          onUpdate() {
            text.textContent = Math.round(this.targets()[0].val) + "%";
          },
        },
      );
    });
  }

  // ─── FOOTER REVEAL ───────────────────────────────────────────────────────
  gsap.from(".footer-top", {
    opacity: 0,
    y: 30,
    duration: 0.8,
    scrollTrigger: { trigger: ".footer", start: "top 90%" },
  });

  window.addEventListener("load", () => ScrollTrigger.refresh());
});
