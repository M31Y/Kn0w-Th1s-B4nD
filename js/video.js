// video.js — thumbnail otomatis + pemutar video di dalam website (halaman VIDEOS)
// Cara kerja singkat:
//  1. ambil ID video dari href tiap kartu .vid
//  2. pasang thumbnail dari YouTube
//  3. klik kartu -> pemutar (lightbox) terbuka dan video langsung main

(() => {
  'use strict';

  const root = document.documentElement;
  // true kalau pengguna mematikan animasi di perangkatnya
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ambil ID video (11 karakter) dari link YouTube
  const ambilId = (url) => {
    const m = String(url).match(/(?:[?&]v=|youtu\.be\/|\/embed\/|\/shorts\/)([\w-]{11})/);
    return m ? m[1] : null;
  };

  // pasang thumbnail HD; kalau tidak ada, pakai versi biasa
  const pasangThumb = (el, id) => {
    const coba = (file, cadangan) => {
      const img = new Image();
      img.onload = () => {
        if (img.naturalWidth < 200 && cadangan) return coba(cadangan);
        el.style.setProperty('--gambar', 'url("' + img.src + '")');
      };
      img.onerror = () => { if (cadangan) coba(cadangan); };
      img.src = 'https://i.ytimg.com/vi/' + id + '/' + file;
    };
    coba('maxresdefault.jpg', 'hqdefault.jpg');
  };

  // kumpulkan semua kartu video yang linknya valid
  const daftar = [];
  document.querySelectorAll('.vid').forEach((a) => {
    const id = ambilId(a.getAttribute('href'));
    if (!id) return; // bukan link video asli -> tetap buka YouTube di tab baru
    const cap = a.querySelector('.vid-cap');
    const judul = (cap && cap.querySelector('strong')) ? cap.querySelector('strong').textContent.trim() : '';
    const artis = (cap && cap.querySelector('small')) ? cap.querySelector('small').textContent.trim() : '';
    const i = daftar.push({ id, judul, artis }) - 1;
    pasangThumb(a.querySelector('.vid-thumb'), id);
    a.addEventListener('click', (e) => {
      // ctrl / shift / klik kanan tetap berfungsi normal
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      buka(i, a);
    });
  });

  // kalau tidak ada pemutar / tidak ada video, bagian bawah tidak perlu jalan
  const lb = document.getElementById('lb');
  if (!lb || !daftar.length) return;

  const frame    = document.getElementById('lb-frame');
  const judulEl  = document.getElementById('lb-title');
  const hitung   = document.getElementById('lb-count');
  const strip    = document.getElementById('lb-strip');
  const btnTutup = document.getElementById('lb-close');
  let aktif = 0;        // index video yang sedang diputar
  let fokusAwal = null; // elemen yang diklik, fokusnya dikembalikan saat ditutup

  // deretan thumbnail kecil di bawah pemutar
  const thumbs = daftar.map((v, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'lb-thumb';
    b.setAttribute('aria-label', v.artis + ' – ' + v.judul);
    b.style.backgroundImage = 'url("https://i.ytimg.com/vi/' + v.id + '/mqdefault.jpg")';
    b.addEventListener('click', () => tampil(i));
    strip.appendChild(b);
    return b;
  });

  // putar video ke-i
  function tampil(i) {
    aktif = (i + daftar.length) % daftar.length; // berputar: setelah terakhir balik ke pertama
    const v = daftar[aktif];
    frame.textContent = '';
    const f = document.createElement('iframe');
    f.src = 'https://www.youtube.com/embed/' + v.id + '?autoplay=1&rel=0&playsinline=1';
    f.title = v.artis + ' – ' + v.judul;
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.appendChild(f);

    judulEl.textContent = v.artis + ' — ' + v.judul;
    hitung.textContent = (aktif + 1) + ' / ' + daftar.length;
    thumbs.forEach((t, n) => t.classList.toggle('on', n === aktif));
    thumbs[aktif].scrollIntoView({ inline: 'center', block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  function buka(i, pemicu) {
    fokusAwal = pemicu || document.activeElement;
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    root.classList.add('lb-open'); // kunci scroll halaman di belakang
    tampil(i);
    btnTutup.focus();
  }

  function tutup() {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    root.classList.remove('lb-open');
    frame.textContent = ''; // iframe dihapus supaya videonya berhenti
    if (fokusAwal) fokusAwal.focus();
  }

  btnTutup.addEventListener('click', tutup);
  document.getElementById('lb-prev').addEventListener('click', () => tampil(aktif - 1));
  document.getElementById('lb-next').addEventListener('click', () => tampil(aktif + 1));
  lb.addEventListener('click', (e) => {
    if (e.target === lb || e.target.id === 'lb-stage') tutup(); // klik area gelap = tutup
  });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') tutup();
    else if (e.key === 'ArrowLeft') tampil(aktif - 1);
    else if (e.key === 'ArrowRight') tampil(aktif + 1);
  });
})();
