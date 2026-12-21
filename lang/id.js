// Bahasa Indonesia (Indonesian)
(window.I18N_LANGS = window.I18N_LANGS || {})['id'] = {
  name: 'Bahasa Indonesia', locale: 'id-ID',
  ui: {
    appName: 'Pencetak Ukiyo-e',
    bar: '<b>No.{n}</b>/{total}<span>{score} poin</span>', barCombo: '×{n}',
    loading: 'Menyiapkan papan cetak…', loadFail: 'Gagal memuat papan cetak. Buka halaman ini melalui server web.',
    toTitle: 'Judul', stageRole: 'No.{n} · ', stageNo: 'No.{n}', series: ', {s}', sep: ' · ',
    study: 'Perhatikan contohnya. Cetakan ini terdiri dari <b>{n} papan</b>.', startPrint: 'Mulai mencetak',
    pick: 'Papan <b>{k}</b> dari {n}: papan mana yang <b>berikutnya</b>?<br><small>Papan kunci (garis luar) dicetak pertama, lalu warna dari terang ke gelap. Geser untuk melihat pratinjau warna tiap papan di kertas.</small>',
    prevBlock: 'Papan sebelumnya', nextBlock: 'Papan berikutnya', woodblock: 'Papan kayu', printThis: 'Cetak papan ini',
    rubHint: 'Gosok kertas dengan baren secara <b>merata</b>.', finish: 'Selesai',
    correct: 'Benar!', speedBonus: 'Bonus kecepatan +{n}', combo: '{n} kombo!', retries: 'Ulangi: {n}',
    perfectHint: 'Cetak setiap papan sampai penuh untuk skor sempurna', splendid: 'Luar biasa! {score} poin', pts: '{n} poin',
    cleared: 'No.{n} selesai', printed: 'Tercetak! <b>{score} poin</b>', plusSpeed: ' + bonus kecepatan <b>{n} poin</b>',
    seeResults: 'Lihat hasil', nextPrint: 'Cetakan berikutnya', share: 'Bagikan',
    shareClear: 'Aku mencetak No.{n} “{title}” di Pencetak Ukiyo-e! {score} poin (total {total})',
    wrongOrder: 'Urutan papan salah!',
    keyFirst: 'Cetak <b>papan kunci (garis luar)</b> lebih dulu; papan ini jadi panduan letak warna.',
    lightToDark: 'Dengan urutan ini, warna yang dicetak belakangan menimpa warna gelap sebelumnya sehingga gambarnya jadi salah. Cetak warna <b>dari terang ke gelap</b>.',
    correctOrder: 'Urutan yang benar:', nth: '#{n}', retryPrint: 'Ulangi cetakan ini',
    shareOver: 'Aku sampai No.{n} “{title}” di Pencetak Ukiyo-e! Skor {total}',
    rewardUndo: 'Tonton iklan untuk batalkan papan ini', left: 'Sisa {n}', retryToast: 'Ulangi ({n})',
    master: 'MAESTRO CETAK', allDoneSub: 'Semua {n} cetakan selesai  Total {total}', allCleared: 'Semua selesai', allDone: 'Semua {n} cetakan selesai',
    totalScore: 'Skor total <b>{n}</b>.', newHigh: 'Skor tertinggi baru!', highScore: 'Skor tertinggi: {n}.',
    playAgain: 'Main lagi', viewGallery: 'Galeri', shareAll: 'Aku mencetak semua {n} mahakarya di Pencetak Ukiyo-e! Total {total}',
    model: 'Contoh', timeUp: 'Waktu habis (tanpa bonus)', paperSoFar: 'Kertas saat ini ({n}) + papan ini', blankPaper: 'Kertas kosong + papan ini',
    rubToPrint: 'Gosok kertas untuk mencetak', printedPct: 'Tercetak {n}%',
    del: 'Hapus', emptyGallery: 'Belum ada cetakan. Hasil cetakanmu akan dipajang di sini.', removeConfirm: 'Hapus cetakan ini dari galeri?',
    notPrinted: 'Belum dicetak', zukanMeta: '{nb} papan · terbaik {best} · dimainkan {count}',
    continue: 'Lanjutkan (No.{n})', hiscore: 'Skor tertinggi {n}',
    credit: 'Karya asli: {artist}, “{title}”. The Metropolitan Museum of Art (domain publik / CC0)',
  },
  html: {
    lead: '<b>Pencetak Ukiyo-e</b><br>Perhatikan contohnya dan temukan <b>urutan mencetak papan-papannya</b>.',
    start: 'Mulai', howto: 'Cara Bermain', zukan: 'Koleksi', gallery: 'Galeri', sound: 'Efek', title: 'Judul',
    foot: 'Semua cetakan adalah karya domain publik (CC0) dari The Metropolitan Museum of Art, dipisahkan menjadi papan-papan menurut warna.',
    privacy: 'Kebijakan Privasi', adPrivacy: 'Setelan iklan', back: 'Kembali ke Judul',
    zukanNote: 'Setiap cetakan yang kamu selesaikan muncul di sini.', pause: 'Jeda', resume: 'Lanjutkan', playStore: 'Aplikasi Android (Google Play)',
    howtoBody: `
  <h1>Cara Bermain</h1>
  <p class="lead">Cetakan ukiyo-e dibuat dengan mencetak satu warna demi satu warna dari banyak papan kayu yang diukir.<br>Perhatikan cetakan contoh, temukan <b>urutan papannya</b>, lalu cetak sendiri.</p>
  <ol class="howto-steps">
    <li><span>1</span><div><strong>Perhatikan contohnya</strong>Cetakan jadi ditampilkan lebih dulu. Lihat berapa papan yang membentuknya.</div></li>
    <li><span>2</span><div><strong>Pilih papan</strong>Papan ukir ditampilkan satu per satu. Geser dengan ◀ ▶ atau usap, lalu ketuk “Cetak papan ini” untuk memilih papan berikutnya.</div></li>
    <li><span>3</span><div><strong>Cetak sendiri</strong>Gosok kertas secara merata dengan baren untuk memindahkan warna papan.</div></li>
    <li><span>4</span><div><strong>Selesai</strong>Kalau mencetak papan dengan urutan salah, <b>permainan berakhir</b>. Cetak semua papan dengan benar untuk lanjut ke cetakan berikutnya.</div></li>
  </ol>
  <h2>Tips urutan</h2>
  <ul class="howto-tips">
    <li>Cetak <b>papan kunci (omohan)</b> lebih dulu. Papan ini membawa garis luar hitam dan menjadi panduan letak setiap warna.</li>
    <li>Lalu cetak <b>papan warna</b> <b>dari warna terang ke warna gelap</b>. Mulailah dengan warna pucat dan bidang luas seperti langit atau kulit; warna gelap dan detail kecil belakangan.</li>
    <li>Setiap papan <b>tercetak di atas warna sebelumnya</b>. Papan warna terang diukir lebar, sampai ke bawah area yang nanti diberi warna gelap. Warna terang yang dicetak di atas warna gelap akan merusak gambar.</li>
    <li>Cetak setiap papan sampai tuntas tanpa mengulang untuk skor <b>PERFECT!</b></li>
    <li>Saat kamu menggeser papan, pratinjau samar warnanya muncul di kertas. Bandingkan dengan kertas saat ini.</li>
    <li>Jawab dengan cepat untuk <b>bonus kecepatan</b> (hingga +50). Jawaban benar beruntun menaikkan <b>bonus kombo</b>.</li>
  </ul>
  <h2>Cetakan-cetakannya</h2>
  <p>20 cetakan: pemandangan karya Katsushika Hokusai dan Utagawa Hiroshige, wanita cantik karya Kitagawa Utamaro dan Suzuki Harunobu, serta aktor kabuki karya Tōshūsai Sharaku. Urutannya dari yang papannya sedikit hingga yang banyak. Kamu bisa berhenti kapan saja dan melanjutkan lagi lewat “Lanjutkan”.</p>
  <p class="note">Semua cetakan adalah karya domain publik (CC0) dari The Metropolitan Museum of Art, dipisahkan menjadi papan-papan menurut warna.</p>`,
  },
  artists: { utamaro: 'Kitagawa Utamaro', hiroshige: 'Utagawa Hiroshige', hokusai: 'Katsushika Hokusai', harunobu: 'Suzuki Harunobu', sharaku: 'Tōshūsai Sharaku' },
  series: { fuji: 'Tiga Puluh Enam Pemandangan Gunung Fuji', tokaido: 'Lima Puluh Tiga Perhentian Tōkaidō', edo: 'Seratus Pemandangan Terkenal Edo', ten: 'Sepuluh Jenis Fisiognomi Wanita', okubi: 'Potret Aktor Kepala Besar', falls: 'Tur Air Terjun di Berbagai Provinsi' },
  genres: { bijin: 'Cetakan wanita cantik', land: 'Pemandangan', kabuki: 'Cetakan aktor kabuki' },
  works: {
    higasa: 'Wanita dengan Payung', kanbara: 'Kanbara: Salju Malam', gaifu: 'Angin Sejuk, Pagi Cerah (Fuji Merah)',
    poppin: 'Gadis Meniup Poppin', kajikazawa: 'Kajikazawa di Provinsi Kai', shono: 'Shōno: Hujan Deras',
    harunobu: 'Dua Gadis Diterpa Angin', fujimigahara: 'Fujimigahara di Provinsi Owari', yodogoro: 'Kawatsura Hōgen dan Onisadobō',
    nihonbashi: 'Nihonbashi: Pemandangan Pagi', amida: 'Air Terjun Amida di Pedalaman Jalan Kiso', torinomachi: 'Sawah Asakusa dan Pasar Torinomachi',
    ohashi: 'Hujan Tiba-tiba di Jembatan Shin-Ōhashi dan Atake', kanagawa: 'Ombak Besar di Lepas Pantai Kanagawa', oniji: 'Ōtani Oniji III sebagai Yakko Edobei',
    sanka: 'Badai di Bawah Puncak', sanbijin: 'Tiga Wanita Cantik Masa Kini', susaki: 'Fukagawa Susaki dan Jūmantsubo',
    katsuragi: 'Nagoya Sanza dan Kurtisan Katsuragi', ebizo: 'Ichikawa Ebizō sebagai Takemura Sadanoshin',
  },
};
