(() => {
  'use strict';

  const video = document.getElementById('bg-video');
  if (!video) return;

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { video.pause(); return; }

  const homeTerlihat = () => !document.querySelector('.page:target:not(#home)');

  const atur = () => {
    if (homeTerlihat() && !document.hidden) {
      video.play().catch(() => {}); 
    } else {
      video.pause();
    }
  };

  window.addEventListener('hashchange', atur);
  document.addEventListener('visibilitychange', atur);
  atur();
})();