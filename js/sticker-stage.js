(() => {
  const gsap = window.gsap;
  if (!gsap) return;

  const scenes = [
    [".hero-saitama", 0.00, 0.13, -4],
    [".hero-genos", 0.08, 0.22, 4],
    [".hero-tatsu", 0.19, 0.33, 5],
    [".hero-impact", 0.32, 0.45, -8],
    [".hero-steve", 0.46, 0.60, -5],
    [".hero-creeper", 0.57, 0.71, 4],
    [".hero-diamond", 0.68, 0.80, 10],
    [".hero-fly", 0.80, 1.00, -8],
  ];

  const mm = gsap.matchMedia();
  mm.add(
    {
      desktop: "(min-width: 768px)",
      reduceMotion: "(prefers-reduced-motion: reduce)",
    },
    ({ conditions }) => {
      if (!conditions.desktop) return;

      const items = scenes.map(([selector, start, end, rotation]) => ({
        el: document.querySelector(selector), start, end, rotation,
      })).filter(({ el }) => el);

      gsap.set(items.map(({ el }) => el), { autoAlpha: 0, scale: 0.72 });

      let frame;
      let previous = -1;

      const render = () => {
        const story = document.querySelector("#scroll");
        const max = Math.max(1, story.scrollWidth - innerWidth);
        const progress = Math.max(0, Math.min(1, -story.getBoundingClientRect().left / max));

        if (Math.abs(progress - previous) < 0.0001) {
          frame = requestAnimationFrame(render);
          return;
        }
        previous = progress;

        items.forEach(({ el, start, end, rotation }) => {
          const local = (progress - start) / (end - start);
          const edge = Math.min(local / 0.18, (1 - local) / 0.18, 1);
          const visible = local > 0 && local < 1;
          const alpha = visible ? Math.max(0, edge) : 0;
          const drift = visible ? (0.5 - local) * 30 : 42;

          gsap.to(el, {
            autoAlpha: alpha,
            scale: conditions.reduceMotion ? 1 : 0.76 + alpha * 0.24,
            y: conditions.reduceMotion ? 0 : drift,
            rotation: conditions.reduceMotion ? rotation : rotation + (local - 0.5) * 8,
            duration: conditions.reduceMotion ? 0 : 0.18,
            ease: "power2.out",
            overwrite: "auto",
          });
        });
        frame = requestAnimationFrame(render);
      };

      render();

      return () => {
        cancelAnimationFrame(frame);
      };
    }
  );
})();
