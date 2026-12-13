const video = document.getElementById('portada-video');
const control = document.getElementById('video-control');
const symbol = document.getElementById('control-symbol');
const label = document.getElementById('control-label');

if (video) {
  const src = video.dataset.src;
  if (src) video.src = src;

  const showControls = () => {
    video.hidden = false;
    control.hidden = false;
  };

  video.addEventListener('loadeddata', () => {
    showControls();
    video.play().catch(() => {
      symbol.textContent = '▶';
      label.textContent = 'Reproducir video';
    });
  });

  video.addEventListener('error', () => {
    control.hidden = true;
  });

  control?.addEventListener('click', () => {
    if (video.paused) {
      video.play().then(() => {
        symbol.textContent = 'Ⅱ';
        label.textContent = 'Pausar video';
      }).catch(() => {});
    } else {
      video.pause();
      symbol.textContent = '▶';
      label.textContent = 'Reproducir video';
    }
  });
}
