// lagu.js — pemutar lagu (mp3) di halaman biografi
// Satu kartu [data-lagu] = satu lagu. Hanya satu lagu yang boleh main dalam satu waktu.

(() => {
  'use strict';

  const kartu = [...document.querySelectorAll('[data-lagu]')];
  if (!kartu.length) return;

  // 125 detik -> "2:05"
  const waktu = (s) => {
    if (!isFinite(s)) return '0:00';
    return Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  };
  // warnai bagian slider yang sudah terisi (lewat variabel CSS --p)
  const isiSlider = (el) => el.style.setProperty('--p', (el.value / el.max * 100) + '%');

  kartu.forEach((k) => {
    const audio = k.querySelector('audio');
    const play  = k.querySelector('.lg-play');
    const seek  = k.querySelector('.lg-seek');
    const vol   = k.querySelector('.lg-vol');
    const now   = k.querySelector('.lg-now');
    const tot   = k.querySelector('.lg-tot');
    let digeser = false; // true saat slider sedang digeser pengguna

    audio.volume = vol.value / 100;
    isiSlider(seek); isiSlider(vol);

    // durasi asli dari file mp3
    audio.addEventListener('loadedmetadata', () => { tot.textContent = waktu(audio.duration); });

    // tombol putar / jeda
    play.addEventListener('click', () => {
      if (audio.paused) {
        kartu.forEach((o) => { if (o !== k) o.querySelector('audio').pause(); }); // lagu lain dijeda
        audio.play().catch(() => k.classList.add('rusak'));
      } else {
        audio.pause();
      }
    });
    audio.addEventListener('play', () => {
      k.classList.add('main');
      play.setAttribute('aria-label', 'Jeda lagu');
    });
    audio.addEventListener('pause', () => {
      k.classList.remove('main');
      play.setAttribute('aria-label', 'Putar lagu');
    });
    audio.addEventListener('ended', () => { audio.currentTime = 0; });

    // slider posisi ikut bergerak saat lagu berjalan
    audio.addEventListener('timeupdate', () => {
      now.textContent = waktu(audio.currentTime);
      if (!digeser && audio.duration) {
        seek.value = audio.currentTime / audio.duration * seek.max;
        isiSlider(seek);
      }
    });
    seek.addEventListener('input', () => {
      digeser = true;
      isiSlider(seek);
      if (audio.duration) now.textContent = waktu(seek.value / seek.max * audio.duration);
    });
    seek.addEventListener('change', () => {
      if (audio.duration) audio.currentTime = seek.value / seek.max * audio.duration;
      digeser = false;
    });

    vol.addEventListener('input', () => { audio.volume = vol.value / 100; isiSlider(vol); });

    // file mp3 tidak ditemukan
    audio.addEventListener('error', () => k.classList.add('rusak'));
  });
})();
