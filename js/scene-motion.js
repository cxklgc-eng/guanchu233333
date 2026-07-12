(() => {
  const gsap = window.gsap;
  if (!gsap) return;

  const mm = gsap.matchMedia();
  mm.add(
    {
      desktop: "(min-width: 768px)",
      reduceMotion: "(prefers-reduced-motion: reduce)",
    },
    ({ conditions }) => {
      if (!conditions.desktop || conditions.reduceMotion) return;

      const story = document.querySelector("#scroll");
      const slow = gsap.utils.toArray(".parallax-slow");
      const fast = gsap.utils.toArray(".parallax-fast");
      const props = gsap.utils.toArray(".scene-prop, .scene-character");
      let frame;

      const render = () => {
        const max = Math.max(1, story.scrollWidth - innerWidth);
        const p = Math.max(0, Math.min(1, -story.getBoundingClientRect().left / max));
        gsap.set(slow, { x: p * -90 });
        gsap.set(fast, { x: p * 145 });
        gsap.set(props, { x: (index) => Math.sin(p * Math.PI * 2 + index) * 7 });
        frame = requestAnimationFrame(render);
      };

      render();
      return () => cancelAnimationFrame(frame);
    }
  );
})();

(() => {
  const gsap = window.gsap;
  if (!gsap) return;

  const mm = gsap.matchMedia();
  mm.add(
    { reduceMotion: "(prefers-reduced-motion: reduce)" },
    ({ conditions }) => {
      if (conditions.reduceMotion) return;

      const clouds = gsap.timeline({ repeat: -1, yoyo: true, defaults: { ease: "sine.inOut" } });
      clouds
        .to(".home-cloud-a", { x: 70, duration: 10 }, 0)
        .to(".home-cloud-b", { x: -56, duration: 13 }, 0);

      return () => clouds.kill();
    }
  );
})();
