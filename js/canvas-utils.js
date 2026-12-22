/* canvas-utils.js: sharp canvases and off-screen pausing */
window.fitCanvas = (canvas, w, h) => {
  const d = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * d);
  canvas.height = Math.round(h * d);
  canvas.getContext('2d').setTransform(d, 0, 0, d, 0, 0);
};
window.onScreen = (el) => {
  const r = el.getBoundingClientRect();
  return r.bottom > 0 && r.top < window.innerHeight;
};
