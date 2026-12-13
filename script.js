const video = document.getElementById('portada-video');
const control = document.getElementById('video-control');
const symbol = document.getElementById('control-symbol');
const label = document.getElementById('control-label');

if (video && control) {
  const sync = () => {
    symbol.textContent = video.paused ? '▶' : 'Ⅱ';
    label.textContent = video.paused ? 'Reproducir video' : 'Pausar video';
  };
  video.addEventListener('loadeddata', () => {
    video.hidden = false;
    control.hidden = false;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(sync);
    sync();
  });
  video.addEventListener('play', sync);
  video.addEventListener('pause', sync);
  video.addEventListener('error', () => { video.hidden = true; control.hidden = true; });
  control.addEventListener('click', () => {
    if (video.paused) video.play().catch(sync);
    else video.pause();
  });
  video.muted = true;
  video.preload = 'auto';
  video.src = video.dataset.src;
  video.load();
}
