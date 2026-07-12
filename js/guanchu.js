(() => {
  document.title = "Guanchu's Moments";
  document.querySelector("h1")?.setAttribute("aria-label", "Guanchu's Moments");

  const cloudSources = [
    "img/minecraft-v2/grass.png",
    "img/minecraft-v2/diamond-sword.png",
    "img/minecraft-v2/emerald.png",
  ];
  document.querySelectorAll(".innerNuage img").forEach((image, index) => {
    image.src = cloudSources[index % cloudSources.length];
  });

  const parchment = document.querySelector("#parchemin");
  if (parchment) parchment.src = "img/minecraft-v2/diamond-pickaxe.png";

  const gallery = document.querySelector(".s-frise");
  if (gallery) {
    const galleryItems = [
      [1, "photo-card--short"], [2, "photo-card--tall"], [3, "photo-card--low"],
      [4, "photo-card--wide"], [5, "photo-card--short"], [6, "photo-card--tall"], [7, "photo-card--low"],
    ];
    gallery.innerHTML = `
      <div class="gallery-intro">
        <h2>MEMORY<br>WALL</h2>
        <p>SELECTED MOMENTS<span>SCROLL TO KEEP GOING</span></p>
      </div>
      ${galleryItems.map(([number, layout]) => `
        <figure class="photo-card ${layout}" data-number="0${number}">
          <img class="photo-image" src="img/moments/${String(number).padStart(2, "0")}.jpg" alt="Guanchu moment ${number}">
        </figure>
      `).join("")}
    `;
  }

  const photos = Array.from({ length: 26 }, (_, index) => `img/moments/${String(index + 1).padStart(2, "0")}.jpg`);
  document.querySelectorAll(".s-frise img.photo-image").forEach((image, index) => {
    image.src = photos[index % photos.length];
    image.alt = `Guanchu moment ${index % photos.length + 1}`;
  });

  const footer = document.querySelector(".s-footer .content");
  if (footer) {
    footer.innerHTML = `
      <p class="contact-email">Email<br><a href="mailto:3400397004@qq.com">3400397004@qq.com</a></p>
      <a class="douyin-button" href="https://v.douyin.com/31YL2KWzHp4/" target="_blank" rel="noreferrer">在抖音查看更多作品</a>
    `;
  }

  const token = document.querySelector(".cursor-token");
  if (token && matchMedia("(pointer: fine)").matches) {
    const xTo = window.gsap?.quickTo(token, "x", { duration: .25, ease: "power3.out" });
    const yTo = window.gsap?.quickTo(token, "y", { duration: .25, ease: "power3.out" });
    let revealed = false;
    window.addEventListener("pointermove", (event) => {
      if (!revealed) {
        revealed = true;
        window.gsap?.to(token, { autoAlpha: 1, duration: .2 });
      }
      xTo?.(event.clientX + 22);
      yTo?.(event.clientY + 22);
    }, { passive: true });
  }
})();
