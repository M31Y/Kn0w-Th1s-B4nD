// data-album.js — DAFTAR ARTIS & ALBUM untuk halaman musik.html
// Mau tambah album? Salin satu blok { ... } di dalam "album", ganti isinya, dan taruh
// gambar sampulnya di folder img/album/<artis>/ (ukuran persegi, mis. 600x600).
//   id     : nama pendek tanpa spasi (dipakai di alamat #artis-album)
//   jenis  : Album studio / EP / Kompilasi
//   makna  : penjelasan album (boleh pakai tag <i> untuk huruf miring)
//   lagu   : lagu pilihan (boleh dikosongkan: lagu: [])

const ARTIS = [
  {
    "id": "linkin-park",
    "nama": "Linkin Park",
    "bio": "biografi.html#biografi-linkin-park",
    "album": [
      {
        "id": "hybrid-theory",
        "tahun": "2000",
        "judul": "Hybrid Theory",
        "jenis": "Album studio",
        "cover": "img/album/linkin-park/hybrid-theory.jpg",
        "link": "https://music.youtube.com/search?q=Linkin+Park+Hybrid+Theory",
        "makna": "Album debut. Judulnya menggambarkan campuran rock, hip hop, dan elektronik. Temanya rasa tidak aman, marah, dan ragu pada diri sendiri.",
        "lagu": [
          {
            "judul": "In the End",
            "link": "https://music.youtube.com/search?q=Linkin+Park+In+the+End",
            "makna": "Tentang usaha keras yang pada akhirnya terasa sia-sia, dan menerima bahwa tidak semua perjuangan berbuah seperti harapan."
          },
          {
            "judul": "One Step Closer",
            "link": "https://music.youtube.com/search?q=Linkin+Park+One+Step+Closer",
            "makna": "Ledakan frustrasi seseorang yang sudah di ambang batas kesabaran."
          }
        ]
      },
      {
        "id": "meteora",
        "tahun": "2003",
        "judul": "Meteora",
        "jenis": "Album studio",
        "cover": "img/album/linkin-park/meteora.jpg",
        "link": "https://music.youtube.com/search?q=Linkin+Park+Meteora",
        "makna": "Dinamai dari biara-biara di atas batu di Meteora, Yunani. Melanjutkan tema album pertama: tekanan, pengkhianatan, dan pergulatan batin.",
        "lagu": [
          {
            "judul": "Numb",
            "link": "https://music.youtube.com/search?q=Linkin+Park+Numb",
            "makna": "Rasa terbebani ekspektasi orang lain sampai kehilangan jati diri dan mati rasa."
          },
          {
            "judul": "Faint",
            "link": "https://music.youtube.com/search?q=Linkin+Park+Faint",
            "makna": "Frustrasi karena merasa diabaikan dan tidak didengar oleh orang terdekat."
          },
          {
            "judul": "Breaking the Habit",
            "link": "https://music.youtube.com/search?q=Linkin+Park+Breaking+the+Habit",
            "makna": "Keinginan lepas dari kebiasaan yang merusak diri dan memulai lagi."
          }
        ]
      },
      {
        "id": "minutes-to-midnight",
        "tahun": "2007",
        "judul": "Minutes to Midnight",
        "jenis": "Album studio",
        "cover": "img/album/linkin-park/minutes-to-midnight.jpg",
        "link": "https://music.youtube.com/search?q=Linkin+Park+Minutes+to+Midnight",
        "makna": "Judulnya merujuk pada Doomsday Clock. Suaranya lebih dewasa, lepas dari pola nu metal, dengan tema sosial dan personal yang lebih luas.",
        "lagu": [
          {
            "judul": "What I've Done",
            "link": "https://music.youtube.com/search?q=Linkin+Park+What+I%27ve+Done",
            "makna": "Mengakui kesalahan masa lalu, memaafkan, dan memulai lembaran baru."
          },
          {
            "judul": "Given Up",
            "link": "https://music.youtube.com/search?q=Linkin+Park+Given+Up",
            "makna": "Kemarahan dan keputusasaan ketika seseorang merasa tidak punya pilihan lain."
          }
        ]
      },
      {
        "id": "a-thousand-suns",
        "tahun": "2010",
        "judul": "A Thousand Suns",
        "jenis": "Album studio",
        "cover": "img/album/linkin-park/a-thousand-suns.jpg",
        "link": "https://music.youtube.com/search?q=Linkin+Park+A+Thousand+Suns",
        "makna": "Album konsep tentang perang nuklir dan nasib manusia. Judulnya diambil dari kutipan Bhagavad Gita yang juga dikutip Oppenheimer.",
        "lagu": [
          {
            "judul": "Waiting for the End",
            "link": "https://music.youtube.com/search?q=Linkin+Park+Waiting+for+the+End",
            "makna": "Menunggu akhir dari sesuatu yang berat, sambil berharap ada awal yang baru sesudahnya."
          }
        ]
      },
      {
        "id": "living-things",
        "tahun": "2012",
        "judul": "Living Things",
        "jenis": "Album studio",
        "cover": "img/album/linkin-park/living-things.jpg",
        "link": "https://music.youtube.com/search?q=Linkin+Park+Living+Things",
        "makna": "Perpaduan elektronik dan gitar yang lebih ringkas. Tentang hubungan antarmanusia, kehilangan, dan menghadapi diri sendiri.",
        "lagu": [
          {
            "judul": "Burn It Down",
            "link": "https://music.youtube.com/search?q=Linkin+Park+Burn+It+Down",
            "makna": "Tentang menghancurkan sesuatu yang sudah dibangun sendiri, seperti hubungan atau kejayaan."
          },
          {
            "judul": "Lost in the Echo",
            "link": "https://music.youtube.com/search?q=Linkin+Park+Lost+in+the+Echo",
            "makna": "Terjebak dalam gema masa lalu dan sulit keluar darinya."
          }
        ]
      },
      {
        "id": "the-hunting-party",
        "tahun": "2014",
        "judul": "The Hunting Party",
        "jenis": "Album studio",
        "cover": "img/album/linkin-park/the-hunting-party.jpg",
        "link": "https://music.youtube.com/search?q=Linkin+Park+The+Hunting+Party",
        "makna": "Kembali ke suara gitar yang keras dan agresif, sebagai tanggapan atas musik rock yang dianggap terlalu aman saat itu.",
        "lagu": [
          {
            "judul": "Guilty All the Same",
            "link": "https://music.youtube.com/search?q=Linkin+Park+Guilty+All+the+Same",
            "makna": "Tentang kemarahan dan menolak jadi bagian dari sistem yang bermasalah."
          }
        ]
      },
      {
        "id": "one-more-light",
        "tahun": "2017",
        "judul": "One More Light",
        "jenis": "Album studio",
        "cover": "img/album/linkin-park/one-more-light.jpg",
        "link": "https://music.youtube.com/search?q=Linkin+Park+One+More+Light",
        "makna": "Album yang lebih pop dan personal, tentang kehilangan dan mengenang orang yang sudah pergi. Rilis beberapa bulan sebelum Chester Bennington berpulang.",
        "lagu": [
          {
            "judul": "One More Light",
            "link": "https://music.youtube.com/search?q=Linkin+Park+One+More+Light",
            "makna": "Penghormatan untuk seorang sahabat yang meninggal. Setelah 2017, lagu ini juga menjadi kenangan bagi banyak penggemar."
          },
          {
            "judul": "Heavy",
            "link": "https://music.youtube.com/search?q=Linkin+Park+Heavy",
            "makna": "Tentang beban pikiran yang terasa begitu berat dan sulit dijelaskan."
          }
        ]
      },
      {
        "id": "from-zero",
        "tahun": "2024",
        "judul": "From Zero",
        "jenis": "Album studio",
        "cover": "img/album/linkin-park/from-zero.jpg",
        "link": "https://music.youtube.com/search?q=Linkin+Park+From+Zero",
        "makna": "Awal baru bagi band dengan formasi vokal baru. Judulnya berarti memulai kembali dari nol.",
        "lagu": [
          {
            "judul": "The Emptiness Machine",
            "link": "https://music.youtube.com/search?q=Linkin+Park+The+Emptiness+Machine",
            "makna": "Sering dibaca sebagai lagu tentang hubungan yang menguras dan membuat hampa."
          }
        ]
      }
    ]
  },
  {
    "id": "bring-me-the-horizon",
    "nama": "Bring Me The Horizon",
    "bio": "biografi.html#biografi-bring-me-the-horizon",
    "album": [
      {
        "id": "count-your-blessings",
        "tahun": "2006",
        "judul": "Count Your Blessings",
        "jenis": "Album studio",
        "cover": "img/album/bring-me-the-horizon/count-your-blessings.jpg",
        "link": "https://music.youtube.com/search?q=Bring+Me+The+Horizon+Count+Your+Blessings",
        "makna": "Album debut deathcore yang mentah dan agresif, menggambarkan sisi gelap dan liar dari masa muda para personelnya.",
        "lagu": []
      },
      {
        "id": "suicide-season",
        "tahun": "2008",
        "judul": "Suicide Season",
        "jenis": "Album studio",
        "cover": "img/album/bring-me-the-horizon/suicide-season.jpg",
        "link": "https://music.youtube.com/search?q=Bring+Me+The+Horizon+Suicide+Season",
        "makna": "Lebih berat dan lebih rapi secara produksi. Temanya kekacauan hidup dan kecenderungan merusak diri sendiri pada masa itu.",
        "lagu": []
      },
      {
        "id": "there-is-a-hell",
        "tahun": "2010",
        "judul": "There Is a Hell…",
        "jenis": "Album studio",
        "cover": "img/album/bring-me-the-horizon/there-is-a-hell.jpg",
        "link": "https://music.youtube.com/search?q=Bring+Me+The+Horizon+There+Is+a+Hell+Believe+Me+I%27ve+Seen+It",
        "makna": "Judul panjangnya mempertentangkan neraka dan surga: kejatuhan yang sudah dilihat langsung, dan harapan yang masih disimpan. Mulai ada sentuhan elektronik dan orkestra.",
        "lagu": []
      },
      {
        "id": "sempiternal",
        "tahun": "2013",
        "judul": "Sempiternal",
        "jenis": "Album studio",
        "cover": "img/album/bring-me-the-horizon/sempiternal.jpg",
        "link": "https://music.youtube.com/search?q=Bring+Me+The+Horizon+Sempiternal",
        "makna": "\"Sempiternal\" berarti kekal. Album tentang bangkit dan memulai lagi setelah masa gelap, dengan suara yang lebih melodis dan sinematik.",
        "lagu": [
          {
            "judul": "Can You Feel My Heart",
            "link": "https://music.youtube.com/search?q=Bring+Me+The+Horizon+Can+You+Feel+My+Heart",
            "makna": "Tentang depresi dan keinginan agar ada yang benar-benar merasakan dan mendengar."
          },
          {
            "judul": "Sleepwalking",
            "link": "https://music.youtube.com/search?q=Bring+Me+The+Horizon+Sleepwalking",
            "makna": "Menjalani hidup seperti berjalan sambil tidur: ada, tapi tidak benar-benar hadir."
          }
        ]
      },
      {
        "id": "thats-the-spirit",
        "tahun": "2015",
        "judul": "That's the Spirit",
        "jenis": "Album studio",
        "cover": "img/album/bring-me-the-horizon/thats-the-spirit.jpg",
        "link": "https://music.youtube.com/search?q=Bring+Me+The+Horizon+That%27s+the+Spirit",
        "makna": "Beralih ke alternative rock yang lebih luas. Temanya kesehatan mental: kecemasan, depresi, dan ketakutan akan kematian.",
        "lagu": [
          {
            "judul": "Drown",
            "link": "https://music.youtube.com/search?q=Bring+Me+The+Horizon+Drown",
            "makna": "Merasa tenggelam dalam kegelapan sambil berharap ada yang menolong."
          },
          {
            "judul": "Throne",
            "link": "https://music.youtube.com/search?q=Bring+Me+The+Horizon+Throne",
            "makna": "Tentang ambisi dan keinginan untuk jadi yang terbesar."
          }
        ]
      },
      {
        "id": "amo",
        "tahun": "2019",
        "judul": "amo",
        "jenis": "Album studio",
        "cover": "img/album/bring-me-the-horizon/amo.jpg",
        "link": "https://music.youtube.com/search?q=Bring+Me+The+Horizon+amo",
        "makna": "\"Amo\" berarti \"aku mencintai\" dalam bahasa Latin. Tentang cinta dengan segala sisi baik dan peliknya, dengan sentuhan pop dan elektronik yang kuat.",
        "lagu": [
          {
            "judul": "MANTRA",
            "link": "https://music.youtube.com/search?q=Bring+Me+The+Horizon+Mantra",
            "makna": "Lagu pembuka era amo, dengan nuansa gelap dan menggugah."
          }
        ]
      },
      {
        "id": "post-human-survival-horror",
        "tahun": "2020",
        "judul": "POST HUMAN: SURVIVAL HORROR",
        "jenis": "EP",
        "cover": "img/album/bring-me-the-horizon/post-human-survival-horror.jpg",
        "link": "https://music.youtube.com/search?q=Bring+Me+The+Horizon+POST+HUMAN%3A+SURVIVAL+HORROR",
        "makna": "Dibuat di masa pandemi. Kembali lebih keras, dengan tema kecemasan, bertahan hidup, dan dunia yang terasa runtuh.",
        "lagu": [
          {
            "judul": "Parasite Eve",
            "link": "https://music.youtube.com/search?q=Bring+Me+The+Horizon+Parasite+Eve",
            "makna": "Terinspirasi pandemi: manusia dan virus, siapa yang sebenarnya parasit."
          },
          {
            "judul": "Teardrops",
            "link": "https://music.youtube.com/search?q=Bring+Me+The+Horizon+Teardrops",
            "makna": "Tentang bergulat dengan perasaan sendiri dan tetap berusaha bertahan."
          }
        ]
      },
      {
        "id": "post-human-nex-gen",
        "tahun": "2024",
        "judul": "POST HUMAN: NeX GEn",
        "jenis": "Album studio",
        "cover": "img/album/bring-me-the-horizon/post-human-nex-gen.jpg",
        "link": "https://music.youtube.com/search?q=Bring+Me+The+Horizon+POST+HUMAN%3A+NeX+GEn",
        "makna": "Kelanjutan seri POST HUMAN. Menyorot kehidupan di era digital dan perasaan terputus satu sama lain.",
        "lagu": []
      }
    ]
  },
  {
    "id": "avenged-sevenfold",
    "nama": "Avenged Sevenfold",
    "bio": "biografi.html#biografi-avenged-sevenfold",
    "album": [
      {
        "id": "sounding-the-seventh-trumpet",
        "tahun": "2001",
        "judul": "Sounding the Seventh Trumpet",
        "jenis": "Album studio",
        "cover": "img/album/avenged-sevenfold/sounding-the-seventh-trumpet.jpg",
        "link": "https://music.youtube.com/search?q=Avenged+Sevenfold+Sounding+the+Seventh+Trumpet",
        "makna": "Debut metalcore. Judulnya merujuk pada terompet ketujuh dalam Kitab Wahyu, selaras dengan citra religius yang jadi ciri band.",
        "lagu": []
      },
      {
        "id": "waking-the-fallen",
        "tahun": "2003",
        "judul": "Waking the Fallen",
        "jenis": "Album studio",
        "cover": "img/album/avenged-sevenfold/waking-the-fallen.jpg",
        "link": "https://music.youtube.com/search?q=Avenged+Sevenfold+Waking+the+Fallen",
        "makna": "Album yang mengangkat nama band: metalcore dengan sentuhan melodi dan gitar yang makin teknis.",
        "lagu": []
      },
      {
        "id": "city-of-evil",
        "tahun": "2005",
        "judul": "City of Evil",
        "jenis": "Album studio",
        "cover": "img/album/avenged-sevenfold/city-of-evil.jpg",
        "link": "https://music.youtube.com/search?q=Avenged+Sevenfold+City+of+Evil",
        "makna": "Peralihan ke heavy metal klasik yang melodis dan teatrikal, dengan vokal bersih dan duet gitar yang menonjol.",
        "lagu": [
          {
            "judul": "Bat Country",
            "link": "https://music.youtube.com/search?q=Avenged+Sevenfold+Bat+Country",
            "makna": "Terinspirasi novel <i>Fear and Loathing in Las Vegas</i> karya Hunter S. Thompson, tentang pengalaman yang kacau dan di luar akal."
          },
          {
            "judul": "Seize the Day",
            "link": "https://music.youtube.com/search?q=Avenged+Sevenfold+Seize+the+Day",
            "makna": "Balada tentang cinta dan memanfaatkan waktu selagi masih ada."
          }
        ]
      },
      {
        "id": "avenged-sevenfold",
        "tahun": "2007",
        "judul": "Avenged Sevenfold",
        "jenis": "Album studio",
        "cover": "img/album/avenged-sevenfold/avenged-sevenfold.jpg",
        "link": "https://music.youtube.com/search?q=Avenged+Sevenfold+Avenged+Sevenfold+self+titled",
        "makna": "Album self-titled yang eksperimental: campuran metal, orkestra, dan humor gelap, dengan banyak lagu bertema kematian dan akhirat.",
        "lagu": [
          {
            "judul": "Afterlife",
            "link": "https://music.youtube.com/search?q=Avenged+Sevenfold+Afterlife",
            "makna": "Tentang kehidupan setelah mati dan perasaan tidak ingin hidup berakhir begitu saja."
          }
        ]
      },
      {
        "id": "diamonds-in-the-rough",
        "tahun": "2008",
        "judul": "Diamonds in the Rough",
        "jenis": "Kompilasi",
        "cover": "img/album/avenged-sevenfold/diamonds-in-the-rough.jpg",
        "link": "https://music.youtube.com/search?q=Avenged+Sevenfold+Diamonds+in+the+Rough",
        "makna": "Kompilasi yang dirilis pada 2008, berisi B-side, lagu langka, dan cover dari masa sebelum <i>Nightmare</i>. Cocok untuk melihat sisi lain band di luar album-album utamanya.",
        "lagu": []
      },
      {
        "id": "nightmare",
        "tahun": "2010",
        "judul": "Nightmare",
        "jenis": "Album studio",
        "cover": "img/album/avenged-sevenfold/nightmare.jpg",
        "link": "https://music.youtube.com/search?q=Avenged+Sevenfold+Nightmare",
        "makna": "Dibuat setelah drummer The Rev berpulang pada Desember 2009. Album tentang duka, kehilangan, dan menghadapi kematian.",
        "lagu": [
          {
            "judul": "So Far Away",
            "link": "https://music.youtube.com/search?q=Avenged+Sevenfold+So+Far+Away",
            "makna": "Lagu penghormatan untuk The Rev dari sahabat sendiri, tentang rindu pada seseorang yang sudah tidak ada."
          },
          {
            "judul": "Nightmare",
            "link": "https://music.youtube.com/search?q=Avenged+Sevenfold+Nightmare",
            "makna": "Rasa takut menghadapi kematian dan mimpi buruk yang tidak bisa dihindari."
          }
        ]
      },
      {
        "id": "hail-to-the-king",
        "tahun": "2013",
        "judul": "Hail to the King",
        "jenis": "Album studio",
        "cover": "img/album/avenged-sevenfold/hail-to-the-king.jpg",
        "link": "https://music.youtube.com/search?q=Avenged+Sevenfold+Hail+to+the+King",
        "makna": "Kembali ke akar heavy metal klasik yang lebih lugas, dengan tema kekuasaan, raja, dan pengaruh.",
        "lagu": [
          {
            "judul": "Hail to the King",
            "link": "https://music.youtube.com/search?q=Avenged+Sevenfold+Hail+to+the+King",
            "makna": "Lagu tentang kekuasaan dan sosok penguasa, dengan nuansa heavy metal klasik."
          }
        ]
      },
      {
        "id": "the-stage",
        "tahun": "2016",
        "judul": "The Stage",
        "jenis": "Album studio",
        "cover": "img/album/avenged-sevenfold/the-stage.jpg",
        "link": "https://music.youtube.com/search?q=Avenged+Sevenfold+The+Stage",
        "makna": "Album konsep tentang kecerdasan buatan, teknologi, dan posisi manusia di alam semesta.",
        "lagu": [
          {
            "judul": "Exist",
            "link": "https://music.youtube.com/search?q=Avenged+Sevenfold+Exist",
            "makna": "Lagu penutup berdurasi sekitar 15 menit tentang keberadaan manusia dan alam semesta, dengan narasi Neil deGrasse Tyson."
          }
        ]
      },
      {
        "id": "life-is-but-a-dream",
        "tahun": "2023",
        "judul": "Life Is but a Dream…",
        "jenis": "Album studio",
        "cover": "img/album/avenged-sevenfold/life-is-but-a-dream.jpg",
        "link": "https://music.youtube.com/search?q=Avenged+Sevenfold+Life+Is+but+a+Dream",
        "makna": "Album yang paling bebas bereksperimen: surealis, penuh perubahan gaya, dan bertanya tentang makna hidup.",
        "lagu": []
      }
    ]
  }
];
