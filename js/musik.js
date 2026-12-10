// musik.js — membangun halaman album dari data di data-album.js
// Alur: data (ARTIS) -> kartu sampul per artis -> klik sampul -> jendela detail (<dialog>)

(() => {
  'use strict';

  const wadah = document.getElementById('daftar-artis');
  const dlg   = document.getElementById('detail-album');
  if (!wadah || !dlg || typeof ARTIS === 'undefined') return;

  const semua = []; // semua album berurutan (dipakai tombol sebelumnya / berikutnya)
  let aktif = -1;

  // 1. bangun daftar sampul per artis
  ARTIS.forEach((a, n) => {
    const sec = document.createElement('section');
    sec.className = 'artis';
    sec.id = 'artis-' + a.id;

    const rak = a.album.map((al) => {
      const idx = semua.push({ ...al, artis: a }) - 1;
      const jenis = al.jenis && al.jenis !== 'Album studio' ? '<em>' + al.jenis + '</em>' : '';
      return '<li class="reveal"><button class="sampul" type="button" data-i="' + idx + '"' +
        ' aria-label="Buka detail ' + al.judul + ' (' + al.tahun + ')">' +
        '<span class="gambar"><img loading="lazy" src="' + al.cover + '" alt="Sampul album ' + al.judul + '">' +
        '<span class="lihat" aria-hidden="true">Makna &amp; lagu ↗</span></span>' +
        '<span class="cap"><i>' + al.tahun + '</i><b>' + al.judul + '</b>' + jenis + '</span>' +
        '</button></li>';
    }).join('');

    sec.innerHTML =
      '<header class="reveal"><p class="eyebrow"><span>' + String(n + 1).padStart(2, '0') + '</span> Diskografi</p>' +
      '<h2>' + a.nama + '</h2>' +
      '<p class="artis-meta"><span>' + a.album.length + ' album</span>' +
      '<a class="band-link" href="' + a.bio + '">Baca biografi →</a></p></header>' +
      '<ul class="rak">' + rak + '</ul>';
    wadah.appendChild(sec);
  });

  // 2. isi jendela detail dengan data album ke-i
  const $ = (id) => document.getElementById(id);
  function isi(i) {
    aktif = (i + semua.length) % semua.length;
    const al = semua[aktif];
    $('da-cover').src = al.cover;
    $('da-cover').alt = 'Sampul album ' + al.judul;
    $('da-tahun').textContent = al.tahun;
    $('da-artis').textContent = al.artis.nama;
    $('da-jenis').textContent = al.jenis || 'Album studio';
    $('da-judul').textContent = al.judul;
    $('da-makna').innerHTML = al.makna;
    $('da-lagu').innerHTML = (al.lagu || []).map((l) =>
      '<li><a href="' + l.link + '" target="_blank" rel="noopener">' + l.judul + '</a><p>' + l.makna + '</p></li>').join('');
    $('da-yt').href = al.link;
    $('da-bio').href = al.artis.bio;
    $('da-hitung').textContent = (aktif + 1) + ' / ' + semua.length;
    dlg.querySelector('.da-isi').scrollTop = 0;
    try { history.replaceState(null, '', '#' + al.artis.id + '-' + al.id); } catch (e) { /* abaikan di file:// */ }
  }

  function buka(i) {
    isi(i);
    if (!dlg.open) dlg.showModal();
    document.documentElement.classList.add('dialog-open');
  }
  function tutup() { if (dlg.open) dlg.close(); }

  // 3. event
  wadah.addEventListener('click', (e) => {
    const b = e.target.closest('.sampul');
    if (b) buka(Number(b.dataset.i));
  });
  $('da-tutup').addEventListener('click', tutup);
  $('da-prev').addEventListener('click', () => isi(aktif - 1));
  $('da-next').addEventListener('click', () => isi(aktif + 1));
  dlg.addEventListener('click', (e) => { if (e.target === dlg) tutup(); }); // klik area gelap = tutup
  dlg.addEventListener('close', () => {
    document.documentElement.classList.remove('dialog-open');
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* abaikan */ }
  });
  document.addEventListener('keydown', (e) => {
    if (!dlg.open) return;
    if (e.key === 'ArrowLeft') isi(aktif - 1);
    else if (e.key === 'ArrowRight') isi(aktif + 1);
  });

  // 4. buka otomatis kalau URL berisi #artis-album (mis. dari halaman biografi)
  const h = decodeURIComponent(location.hash.slice(1));
  const target = semua.findIndex((al) => al.artis.id + '-' + al.id === h);
  if (target >= 0) buka(target);
})();
