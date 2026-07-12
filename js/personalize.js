(() => {
  document.title = "Guanchu’s Moments";

  const photos = Array.from(
    { length: 26 },
    (_, index) => `img/moments-zp/${String(index + 1).padStart(2, "0")}.jpg`
  );

  document.querySelectorAll(".s-frise img").forEach((image, index) => {
    image.src = photos[index % photos.length];
    image.alt = `Guanchu moment ${index % photos.length + 1}`;
  });

  const footer = document.querySelector(".s-footer .content");
  if (footer) {
    footer.innerHTML = `
      <div class="end-stage">
        <video class="character-video character-video--end" autoplay muted loop playsinline aria-label="Steve and Saitama moving forward">
          <source src="video/character-6.webm" type="video/webm">
        </video>
        <p class="continued-copy">To be continued.....</p>
        <a class="tiktok-button" href="https://v.douyin.com/31YL2KWzHp4/" target="_blank" rel="noreferrer">TikTok</a>
      </div>
    `;
  }
})();
