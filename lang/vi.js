// Tiếng Việt
(window.I18N_LANGS = window.I18N_LANGS || {})['vi'] = {
  name: 'Tiếng Việt', locale: 'vi-VN',
  ui: {
    appName: 'Thợ in Ukiyo-e',
    bar: '<b>#{n}</b>/{total}<span>{score} điểm</span>', barCombo: '×{n}',
    loading: 'Đang chuẩn bị bản khắc gỗ…', loadFail: 'Không tải được bản khắc gỗ. Hãy mở trang này qua một máy chủ web.',
    toTitle: 'Trang chủ', stageRole: 'Số {n} · ', stageNo: 'Số {n}', series: ', {s}', sep: ' · ',
    study: 'Hãy quan sát tranh mẫu. Bức tranh này gồm <b>{n} bản khắc</b>.', startPrint: 'Bắt đầu in',
    pick: 'Bản <b>{k}</b>/{n}: bản nào <b>in tiếp theo</b>?<br><small>Bản nét (đường viền) in trước, sau đó là các màu từ nhạt đến đậm. Lật từng bản để xem trước màu trên giấy.</small>',
    prevBlock: 'Bản trước', nextBlock: 'Bản sau', woodblock: 'Bản khắc gỗ', printThis: 'In bản này',
    rubHint: 'Dùng baren chà giấy <b>thật đều tay</b>.', finish: 'Hoàn tất',
    correct: 'Chính xác!', speedBonus: 'Thưởng tốc độ +{n}', combo: 'Combo {n}!', retries: 'Thử lại: {n}',
    perfectHint: 'In trọn vẹn mọi bản để đạt điểm tuyệt đối', splendid: 'Xuất sắc! {score} điểm', pts: '{n} điểm',
    cleared: 'Hoàn thành số {n}', printed: 'In xong! <b>{score} điểm</b>', plusSpeed: ' + thưởng tốc độ <b>{n} điểm</b>',
    seeResults: 'Xem kết quả', nextPrint: 'Tranh tiếp theo', share: 'Chia sẻ',
    shareClear: 'Mình đã in xong tranh số {n} “{title}” trong Thợ in Ukiyo-e! {score} điểm (tổng {total})',
    wrongOrder: 'Sai thứ tự bản khắc!',
    keyFirst: 'Hãy in <b>bản nét (đường viền)</b> trước; nó định vị chỗ cho từng màu.',
    lightToDark: 'Theo thứ tự này, màu in sau sẽ đè lên màu đậm hơn và bức tranh bị sai. Hãy in màu <b>từ nhạt đến đậm</b>.',
    correctOrder: 'Thứ tự đúng:', nth: '#{n}', retryPrint: 'Chơi lại tranh này',
    shareOver: 'Mình đã đi đến tranh số {n} “{title}” trong Thợ in Ukiyo-e! Điểm {total}',
    rewardUndo: 'Xem quảng cáo để hoàn tác bản này', left: 'Còn {n} lượt', retryToast: 'Thử lại ({n})',
    master: 'BẬC THẦY IN TRANH', allDoneSub: 'Đã in xong cả {n} tranh  Tổng {total}', allCleared: 'Hoàn thành tất cả', allDone: 'Đã in xong cả {n} tranh',
    totalScore: 'Tổng điểm <b>{n}</b>.', newHigh: 'Kỷ lục mới!', highScore: 'Kỷ lục: {n}.',
    playAgain: 'Chơi lại', viewGallery: 'Phòng tranh', shareAll: 'Mình đã in xong cả {n} kiệt tác trong Thợ in Ukiyo-e! Tổng {total}',
    model: 'Tranh mẫu', timeUp: 'Hết giờ (không thưởng)', paperSoFar: 'Giấy hiện tại ({n}) + bản này', blankPaper: 'Giấy trắng + bản này',
    rubToPrint: 'Chà giấy để in', printedPct: 'Đã in {n}%',
    del: 'Xóa', emptyGallery: 'Chưa có tranh nào. Những bức bạn in xong sẽ được treo ở đây.', removeConfirm: 'Gỡ bức tranh này khỏi phòng tranh?',
    notPrinted: 'Chưa in', zukanMeta: '{nb} bản · cao nhất {best} · đã chơi {count}',
    continue: 'Tiếp tục (số {n})', hiscore: 'Kỷ lục {n}',
    credit: 'Bản gốc: {artist}, “{title}”. Bảo tàng Nghệ thuật Metropolitan (phạm vi công cộng / CC0)',
  },
  html: {
    lead: '<b>Thợ in Ukiyo-e</b><br>Quan sát tranh mẫu và tìm ra <b>thứ tự in các bản khắc</b>.',
    start: 'Bắt đầu', howto: 'Cách chơi', zukan: 'Bộ sưu tập', gallery: 'Phòng tranh', sound: 'Tiếng', title: 'Trang chủ',
    foot: 'Mọi bức tranh đều là tác phẩm thuộc phạm vi công cộng (CC0) của Bảo tàng Nghệ thuật Metropolitan, được tách thành từng bản khắc theo màu.',
    privacy: 'Chính sách quyền riêng tư', adPrivacy: 'Cài đặt quảng cáo', back: 'Về trang chủ',
    zukanNote: 'Mọi bức tranh bạn hoàn thành đều hiện ở đây.', pause: 'Tạm dừng', resume: 'Tiếp tục', playStore: 'Ứng dụng Android (Google Play)',
    howtoBody: `
  <h1>Cách chơi</h1>
  <p class="lead">Tranh ukiyo-e được tạo ra bằng cách in từng màu một từ nhiều bản khắc gỗ.<br>Hãy quan sát tranh mẫu, tìm ra <b>thứ tự các bản khắc</b> và tự tay in bức tranh.</p>
  <ol class="howto-steps">
    <li><span>1</span><div><strong>Quan sát tranh mẫu</strong>Bức tranh hoàn chỉnh được hiện ra trước. Hãy xem nó gồm bao nhiêu bản khắc.</div></li>
    <li><span>2</span><div><strong>Chọn bản khắc</strong>Các bản khắc hiện ra lần lượt từng bản. Lật bằng ◀ ▶ hoặc vuốt, rồi chạm “In bản này” để chọn bản tiếp theo.</div></li>
    <li><span>3</span><div><strong>Tự tay in</strong>Dùng baren chà đều lên giấy để màu của bản khắc thấm sang.</div></li>
    <li><span>4</span><div><strong>Hoàn thành</strong>In sai thứ tự một bản là <b>thua cuộc</b>. In đúng tất cả các bản để sang bức tranh tiếp theo.</div></li>
  </ol>
  <h2>Mẹo về thứ tự</h2>
  <ul class="howto-tips">
    <li>Đầu tiên hãy in <b>bản nét (omohan)</b>. Bản này mang các đường viền đen và định vị chỗ cho mọi màu.</li>
    <li>Sau đó in <b>các bản màu</b> <b>từ màu nhạt đến màu đậm</b>. Bắt đầu với màu nhạt và các mảng lớn như bầu trời hay làn da; màu đậm và chi tiết nhỏ để sau.</li>
    <li>Mỗi bản <b>in chồng lên các màu trước đó</b>. Bản màu nhạt được khắc rộng, nằm dưới cả những vùng sẽ có màu đậm. In màu nhạt đè lên màu đậm sẽ làm hỏng bức tranh.</li>
    <li>In trọn vẹn mọi bản mà không phải thử lại để đạt <b>PERFECT!</b></li>
    <li>Khi lật một bản, màu của nó hiện mờ trên giấy để xem trước. Hãy so sánh với tờ giấy đã in.</li>
    <li>Trả lời nhanh để nhận <b>thưởng tốc độ</b> (tối đa +50). Đúng liên tiếp sẽ tăng <b>thưởng combo</b>.</li>
  </ul>
  <h2>Các bức tranh</h2>
  <p>20 bức tranh: phong cảnh của Katsushika Hokusai và Utagawa Hiroshige, mỹ nhân của Kitagawa Utamaro và Suzuki Harunobu, diễn viên kabuki của Tōshūsai Sharaku. Tranh xuất hiện theo thứ tự từ ít bản khắc đến nhiều bản khắc. Bạn có thể dừng bất cứ lúc nào và chơi tiếp bằng nút “Tiếp tục”.</p>
  <p class="note">Mọi bức tranh đều là tác phẩm thuộc phạm vi công cộng (CC0) của Bảo tàng Nghệ thuật Metropolitan, được tách thành từng bản khắc theo màu.</p>`,
  },
  artists: { utamaro: 'Kitagawa Utamaro', hiroshige: 'Utagawa Hiroshige', hokusai: 'Katsushika Hokusai', harunobu: 'Suzuki Harunobu', sharaku: 'Tōshūsai Sharaku' },
  series: { fuji: 'Ba mươi sáu cảnh núi Phú Sĩ', tokaido: 'Năm mươi ba trạm trên đường Tōkaidō', edo: 'Một trăm danh thắng Edo', ten: 'Mười kiểu tướng mạo phụ nữ', okubi: 'Chân dung diễn viên cận mặt', falls: 'Du ngoạn thác nước các xứ' },
  genres: { bijin: 'Tranh mỹ nhân', land: 'Tranh phong cảnh', kabuki: 'Tranh diễn viên kabuki' },
  works: {
    higasa: 'Thiếu nữ cầm dù', kanbara: 'Kanbara: Tuyết đêm', gaifu: 'Gió nhẹ, sáng trong (Phú Sĩ đỏ)',
    poppin: 'Thiếu nữ thổi đồ chơi poppin', kajikazawa: 'Kajikazawa ở xứ Kai', shono: 'Shōno: Mưa xối xả',
    harunobu: 'Hai thiếu nữ trong gió', fujimigahara: 'Fujimigahara ở xứ Owari', yodogoro: 'Kawatsura Hōgen và Onisadobō',
    nihonbashi: 'Nihonbashi: Cảnh buổi sáng', amida: 'Thác Amida nơi tận cùng đường Kiso', torinomachi: 'Ruộng lúa Asakusa và phiên chợ Torinomachi',
    ohashi: 'Mưa rào bất chợt trên cầu Shin-Ōhashi và Atake', kanagawa: 'Sóng lừng ngoài khơi Kanagawa', oniji: 'Ōtani Oniji III vai Yakko Edobei',
    sanka: 'Giông bão dưới đỉnh núi', sanbijin: 'Ba mỹ nhân thời nay', susaki: 'Fukagawa Susaki và Jūmantsubo',
    katsuragi: 'Nagoya Sanza và kỹ nữ Katsuragi', ebizo: 'Ichikawa Ebizō vai Takemura Sadanoshin',
  },
};
