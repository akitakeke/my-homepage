/* ============================================================
   Portfolio — script.js
   Minimal progressive enhancement:
   Hide remote OpenBadge thumbnails cleanly if offline/unreachable.
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".cert-thumb").forEach((img) => {
    const hideIfBroken = () => {
      img.hidden = true;
    };
    img.addEventListener("error", hideIfBroken, { once: true });
    if (img.complete && img.naturalWidth === 0) {
      hideIfBroken();
    }
  });
});
