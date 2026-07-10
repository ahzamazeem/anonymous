 window.addEventListener("load", () => {
      const grid = document.querySelector(".tools-grid");
      const totalWidth = grid.scrollWidth;
      
      // Infinite GSAP Linear Marquee Animation
      const tween = gsap.to(grid, {
        x: -totalWidth / 2,
        duration: 30, // Default constant speed (Bigger number = ultra smooth/slow)
        ease: "none",
        repeat: -1
      });

      // Interactive Hover: Slow down smoothly when exploring
      grid.addEventListener("mouseenter", () => {
        gsap.to(tween, { timeScale: 0.08, duration: 0.6, ease: "power2.out" });
      });

      // Resume speed smoothly on leave
      grid.addEventListener("mouseleave", () => {
        gsap.to(tween, { timeScale: 1, duration: 0.6, ease: "power2.out" });
      });
    });
 