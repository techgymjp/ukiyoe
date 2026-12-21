// Türkçe
(window.I18N_LANGS = window.I18N_LANGS || {})['tr'] = {
  name: 'Türkçe', locale: 'tr-TR',
  ui: {
    appName: 'Ukiyo-e Baskıcısı',
    bar: '<b>No.{n}</b>/{total}<span>{score} puan</span>', barCombo: '×{n}',
    loading: 'Ahşap kalıplar hazırlanıyor…', loadFail: 'Ahşap kalıplar yüklenemedi. Lütfen bu sayfayı bir web sunucusu üzerinden açın.',
    toTitle: 'Ana ekran', stageRole: 'No.{n} · ', stageNo: 'No.{n}', series: ', {s}', sep: ' · ',
    study: 'Örneği iyice incele. Bu baskı <b>{n} kalıptan</b> oluşuyor.', startPrint: 'Baskıya başla',
    pick: 'Kalıp <b>{k}</b>/{n}: <b>sırada</b> hangisi var?<br><small>Önce ana kalıp (konturlar), sonra açık renklerden koyu renklere. Her kalıbı kâğıt üzerinde önizlemek için kaydır.</small>',
    prevBlock: 'Önceki kalıp', nextBlock: 'Sonraki kalıp', woodblock: 'Ahşap kalıp', printThis: 'Bu kalıbı bas',
    rubHint: 'Kâğıdı baren ile <b>eşit şekilde</b> ovala.', finish: 'Bitir',
    correct: 'Doğru!', speedBonus: 'Hız bonusu +{n}', combo: '{n} kombo!', retries: 'Tekrar: {n}',
    perfectHint: 'Kusursuz puan için her kalıbı sonuna kadar bas', splendid: 'Muhteşem! {score} puan', pts: '{n} puan',
    cleared: 'No.{n} tamamlandı', printed: 'Basıldı! <b>{score} puan</b>', plusSpeed: ' + hız bonusu <b>{n} puan</b>',
    seeResults: 'Sonuçları gör', nextPrint: 'Sonraki baskı', share: 'Paylaş',
    shareClear: 'Ukiyo-e Baskıcısı’nda No.{n} “{title}” baskısını tamamladım! {score} puan (toplam {total})',
    wrongOrder: 'Yanlış kalıp sırası!',
    keyFirst: 'Önce <b>ana kalıbı (konturlar)</b> bas; renklerin nereye geleceğini o belirler.',
    lightToDark: 'Bu sırayla sonraki renk daha koyu bir rengin üstüne basılır ve resim bozulur. Renkleri <b>açıktan koyuya</b> bas.',
    correctOrder: 'Doğru sıra:', nth: '{n}.', retryPrint: 'Bu baskıyı tekrarla',
    shareOver: 'Ukiyo-e Baskıcısı’nda No.{n} “{title}” baskısına ulaştım! Puan {total}',
    rewardUndo: 'Reklam izle, bu kalıbı geri al', left: '{n} hak kaldı', retryToast: 'Tekrar ({n})',
    master: 'USTA BASKICI', allDoneSub: '{n} baskının hepsi tamam  Toplam {total}', allCleared: 'Hepsi tamamlandı', allDone: '{n} baskının hepsi tamam',
    totalScore: 'Toplam puan <b>{n}</b>.', newHigh: 'Yeni rekor!', highScore: 'Rekor: {n}.',
    playAgain: 'Yeniden oyna', viewGallery: 'Galeri', shareAll: 'Ukiyo-e Baskıcısı’nda {n} başyapıtın hepsini bastım! Toplam {total}',
    model: 'Örnek', timeUp: 'Süre doldu (bonus yok)', paperSoFar: 'Şimdiki kâğıt ({n}) + bu kalıp', blankPaper: 'Boş kâğıt + bu kalıp',
    rubToPrint: 'Basmak için kâğıdı ovala', printedPct: '%{n} basıldı',
    del: 'Sil', emptyGallery: 'Henüz baskı yok. Tamamladığın baskılar burada sergilenecek.', removeConfirm: 'Bu baskı galeriden kaldırılsın mı?',
    notPrinted: 'Henüz basılmadı', zukanMeta: '{nb} kalıp · en iyi {best} · {count} oyun',
    continue: 'Devam et (No.{n})', hiscore: 'Rekor {n}',
    credit: 'Orijinal: {artist}, “{title}”. Metropolitan Sanat Müzesi (kamu malı / CC0)',
  },
  html: {
    lead: '<b>Ukiyo-e Baskıcısı</b><br>Örneği incele ve <b>kalıpların baskı sırasını</b> bul.',
    start: 'Başla', howto: 'Nasıl Oynanır', zukan: 'Koleksiyon', gallery: 'Galeri', sound: 'Ses', title: 'Ana ekran',
    foot: 'Tüm baskılar, Metropolitan Sanat Müzesi’nin kamu malı (CC0) eserleridir ve renklerine göre kalıplara ayrılmıştır.',
    privacy: 'Gizlilik Politikası', adPrivacy: 'Reklam ayarları', back: 'Ana ekrana dön',
    zukanNote: 'Tamamladığın her baskı burada görünür.', pause: 'Duraklatıldı', resume: 'Devam et', playStore: 'Android uygulaması (Google Play)',
    howtoBody: `
  <h1>Nasıl Oynanır</h1>
  <p class="lead">Bir ukiyo-e baskısı, oyulmuş birçok ahşap kalıptan her seferinde bir renk basılarak yapılır.<br>Örnek baskıyı incele, <b>kalıpların sırasını</b> bul ve baskıyı kendin yap.</p>
  <ol class="howto-steps">
    <li><span>1</span><div><strong>Örneği incele</strong>Önce bitmiş baskı gösterilir. Kaç kalıptan oluştuğuna bak.</div></li>
    <li><span>2</span><div><strong>Kalıp seç</strong>Oyulmuş kalıplar tek tek gösterilir. ◀ ▶ ile ya da kaydırarak gez, sıradakini seçmek için “Bu kalıbı bas”a dokun.</div></li>
    <li><span>3</span><div><strong>Kendin bas</strong>Kalıbın rengini aktarmak için kâğıdı baren ile eşit şekilde ovala.</div></li>
    <li><span>4</span><div><strong>Tamamlandı</strong>Bir kalıbı yanlış sırada basarsan <b>oyun biter</b>. Bir sonraki baskıya geçmek için tüm kalıpları doğru bas.</div></li>
  </ol>
  <h2>Sıralama ipuçları</h2>
  <ul class="howto-tips">
    <li>Önce <b>ana kalıbı (omohan)</b> bas. Siyah konturları taşır ve her rengin nereye geleceğini gösterir.</li>
    <li>Sonra <b>renk kalıplarını</b> <b>açık renklerden koyu renklere</b> doğru bas. Soluk renklerle ve gökyüzü ya da ten gibi geniş alanlarla başla; koyu renkler ve küçük ayrıntılar sonra gelir.</li>
    <li>Her kalıp <b>önceki renklerin üzerine basılır</b>. Açık renk kalıpları geniş oyulur ve koyu renklerin geleceği alanların altına da uzanır. Koyu bir rengin üstüne basılan açık renk resmi bozar.</li>
    <li>Hiç tekrar yapmadan her kalıbı sonuna kadar basarsan <b>PERFECT!</b> puanı alırsın.</li>
    <li>Bir kalıba geçtiğinde, renginin soluk bir önizlemesi kâğıtta belirir. Onu şimdiye kadarki baskıyla karşılaştır.</li>
    <li>Hızlı cevap ver, <b>hız bonusu</b> (en fazla +50) kazan. Art arda doğru cevaplar <b>kombo bonusunu</b> artırır.</li>
  </ul>
  <h2>Baskılar</h2>
  <p>20 baskı: Katsushika Hokusai ve Utagawa Hiroshige’nin manzaraları, Kitagawa Utamaro ve Suzuki Harunobu’nun güzel kadın portreleri ve Tōshūsai Sharaku’nun kabuki oyuncuları. Az kalıplıdan çok kalıplıya doğru sırayla gelirler. İstediğin zaman bırakıp “Devam et” ile kaldığın yerden sürdürebilirsin.</p>
  <p class="note">Tüm baskılar, Metropolitan Sanat Müzesi’nin kamu malı (CC0) eserleridir ve renklerine göre kalıplara ayrılmıştır.</p>`,
  },
  artists: { utamaro: 'Kitagawa Utamaro', hiroshige: 'Utagawa Hiroshige', hokusai: 'Katsushika Hokusai', harunobu: 'Suzuki Harunobu', sharaku: 'Tōshūsai Sharaku' },
  series: { fuji: 'Fuji Dağı’nın Otuz Altı Görünümü', tokaido: 'Tōkaidō’nun Elli Üç İstasyonu', edo: 'Edo’nun Yüz Ünlü Manzarası', ten: 'Kadın Fizyonomisinin On Türü', okubi: 'Büyük Başlı Aktör Portreleri', falls: 'Çeşitli Eyaletlerin Şelaleleri' },
  genres: { bijin: 'Güzel kadın baskısı', land: 'Manzara', kabuki: 'Kabuki oyuncusu baskısı' },
  works: {
    higasa: 'Şemsiyeli Kadın', kanbara: 'Kanbara: Gece Karı', gaifu: 'Güzel Rüzgâr, Açık Sabah (Kırmızı Fuji)',
    poppin: 'Poppin Üfleyen Genç Kadın', kajikazawa: 'Kai Eyaleti’nde Kajikazawa', shono: 'Shōno: Sağanak Yağmur',
    harunobu: 'Rüzgârda İki Genç Kadın', fujimigahara: 'Owari Eyaleti’nde Fujimigahara', yodogoro: 'Kawatsura Hōgen ve Onisadobō',
    nihonbashi: 'Nihonbashi: Sabah Manzarası', amida: 'Kiso Yolu’nun Uçlarında Amida Şelalesi', torinomachi: 'Asakusa Pirinç Tarlaları ve Torinomachi Panayırı',
    ohashi: 'Shin-Ōhashi Köprüsü ve Atake’de Ani Sağanak', kanagawa: 'Kanagawa Açıklarında Büyük Dalga', oniji: 'Yakko Edobei Rolünde Ōtani Oniji III',
    sanka: 'Zirvenin Altında Fırtına', sanbijin: 'Günümüzün Üç Güzeli', susaki: 'Fukagawa Susaki ve Jūmantsubo',
    katsuragi: 'Nagoya Sanza ve Kurtizan Katsuragi', ebizo: 'Takemura Sadanoshin Rolünde Ichikawa Ebizō',
  },
};
