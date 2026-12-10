// latar-video.js — mengatur video latar di halaman utama
// Tugasnya hanya hemat tenaga: video dijeda saat tidak terlihat
// (halaman BANDS / VIDEOS terbuka, atau tab browser disembunyikan).

(() => {
  'use strict';

  const video = document.getElementById('bg-video');
  if (!video) return;

  // pengguna mematikan animasi -> jangan putar sama sekali
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { video.pause(); return; }

  // HOME terlihat kalau tidak ada halaman lain (.page) yang sedang dituju di URL
  const homeTerlihat = () => !document.querySelector('.page:target:not(#home)');

  const atur = () => {
    if (homeTerlihat() && !document.hidden) {
      video.play().catch(() => {}); // kalau browser menolak autoplay, abaikan saja
    } else {
      video.pause();
    }
  };

  window.addEventListener('hashchange', atur);
  document.addEventListener('visibilitychange', atur);
  atur();
})();
