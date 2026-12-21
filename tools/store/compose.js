// 15 言語のストア画像を作る：スクリーンショット（日本語・英語以外）とフィーチャーグラフィック（全言語）
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const ROOT = '/home/user/ukiyoe/docs/store/play';
const CODE = { 'ja-JP': 'ja', 'en-US': 'en', 'es-419': 'es', 'pt-BR': 'pt', 'de-DE': 'de', 'fr-FR': 'fr', 'it-IT': 'it', 'ko-KR': 'ko', 'zh-TW': 'zh-TW', id: 'id', 'ru-RU': 'ru', vi: 'vi', 'tr-TR': 'tr', th: 'th', ar: 'ar' };
const JA_EN = {
  'ja-JP': ['北斎の<em>浮世絵</em>を<br>自分で摺る', '版を摺る<em>順番</em>を見抜く<br>木版画パズル', 'ばれんでこすって<br>色を摺り重ねる', '北斎・広重・歌麿・写楽<br><em>名作浮世絵</em> 全20図', '摺り上げた浮世絵は<br><em>図鑑</em>に集まる'],
  'en-US': ['Print <em>Hokusai</em><br>yourself', 'Find the <em>block order</em><br>Japanese woodblock puzzle', 'Rub with the baren<br>and layer the colors', 'Hokusai, Hiroshige, Sharaku<br>20 <em>ukiyo-e</em> masterpieces', 'Collect every <em>Japanese print</em><br>you finish'],
};
const DIR = __dirname;
const FONTS = {
  latin: ['Noto Serif', 'Noto+Serif:wght@700;800'],
  ko: ['Noto Serif KR', 'Noto+Serif+KR:wght@700;800'],
  tc: ['Noto Serif TC', 'Noto+Serif+TC:wght@700;800'],
  th: ['Noto Serif Thai', 'Noto+Serif+Thai:wght@700;800'],
  ar: ['Noto Naskh Arabic', 'Noto+Naskh+Arabic:wght@700'],
  ja: ['Shippori Mincho', 'Shippori+Mincho:wght@700;800'],
};
// title：Google Play に登録済みのタイトル（Check Google Play で取得したもの）をそのまま使う
const L = {
  'ja-JP': { font: 'ja', title: '浮世絵職人 - 北斎・広重の木版画パズル', sub: '版の<b>順番</b>を見抜いて、<br>名作を摺り上げよう' },
  'en-US': { font: 'latin', title: 'Ukiyo-e Printer: Block Puzzle', sub: 'Find the <b>block order</b>.<br>Print the masterpiece.' },
  'es-419': { font: 'latin', title: 'Ukiyo-e: Puzle de xilografía', sub: 'Descubre el <b>orden de los bloques</b>.<br>Imprime la obra maestra.',
    caps: ['Imprime tú mismo<br>las obras maestras de Hokusai', 'Descubre el <em>orden de los bloques</em><br>en este puzle de xilografía japonesa', 'Frota con el baren<br>y superpone los colores', '20 obras maestras del ukiyo-e<br>de Sharaku, Utamaro e Hiroshige', 'Colecciona cada estampa<br>que terminas'] },
  'pt-BR': { font: 'latin', title: 'Ukiyo-e: Puzzle de Xilogravura', sub: 'Descubra a <b>ordem dos blocos</b>.<br>Imprima a obra-prima.',
    caps: ['Imprima você mesmo<br>as obras-primas de Hokusai', 'Descubra a <em>ordem dos blocos</em><br>neste puzzle de xilogravura japonesa', 'Esfregue com o baren<br>e sobreponha as cores', '20 obras-primas do ukiyo-e<br>de Sharaku, Utamaro e Hiroshige', 'Colecione cada gravura<br>que você terminar'] },
  'de-DE': { font: 'latin', title: 'Ukiyo-e-Drucker: Holzschnitt', sub: 'Finde die <b>Reihenfolge</b>.<br>Drucke das Meisterwerk.',
    caps: ['Drucke Hokusais Meisterwerke<br>mit eigener Hand', 'Finde die richtige <em>Reihenfolge</em><br>der Druckstöcke', 'Reibe mit dem Baren<br>und schichte die Farben', '20 Ukiyo-e-Meisterwerke von<br>Sharaku, Utamaro und Hiroshige', 'Sammle jeden Druck,<br>den du vollendest'] },
  'fr-FR': { font: 'latin', title: "Ukiyo-e : puzzle d'estampes", sub: "Trouvez l'<b>ordre des planches</b>.<br>Imprimez le chef-d'œuvre.",
    caps: ["Imprimez vous-même<br>les chefs-d'œuvre d'Hokusai", "Trouvez l'<em>ordre des planches</em><br>de ce puzzle d'estampes japonaises", 'Frottez avec le baren<br>et superposez les couleurs', "20 chefs-d'œuvre de l'ukiyo-e<br>de Sharaku, Utamaro et Hiroshige", 'Collectionnez chaque estampe<br>que vous terminez'] },
  'it-IT': { font: 'latin', title: 'Ukiyo-e: puzzle di xilografie', sub: "Trova l'<b>ordine delle matrici</b>.<br>Stampa il capolavoro.",
    caps: ['Stampa con le tue mani<br>i capolavori di Hokusai', "Trova l'<em>ordine giusto</em> delle matrici<br>in un puzzle di xilografia giapponese", 'Strofina con il baren<br>e sovrapponi i colori', '20 capolavori ukiyo-e<br>di Sharaku, Utamaro e Hiroshige', 'Colleziona ogni stampa<br>che completi'] },
  'ko-KR': { font: 'ko', title: '우키요에 장인: 목판화 퍼즐', sub: '판의 <b>순서</b>를 맞히고<br>명작을 찍어 보세요',
    caps: ['호쿠사이의 명작을<br>직접 찍어 보세요', '판을 찍는 <em>순서</em>를 맞히는<br>일본 목판화 퍼즐', '바렌으로 문질러<br>색을 겹쳐 찍어요', '샤라쿠·우타마로·히로시게<br>우키요에 명작 20점', '완성한 우키요에는<br>도감에 모여요'] },
  'zh-TW': { font: 'tc', title: '浮世繪職人：木版畫拼圖', sub: '看穿版木的<b>順序</b>，<br>拓印出名作',
    caps: ['親手拓印<br>北齋的名作', '看穿版木的<em>拓印順序</em><br>日本木版畫拼圖', '用馬連摩擦<br>層層疊上色彩', '寫樂・歌麿・廣重<br>浮世繪名作共20幅', '完成的浮世繪<br>都會收進圖鑑'] },
  'id': { font: 'latin', title: 'Ukiyo-e: Teka-teki Cukil Kayu', sub: 'Temukan <b>urutan baloknya</b>.<br>Cetak mahakaryanya.',
    caps: ['Cetak sendiri<br>mahakarya Hokusai', 'Temukan <em>urutan balok</em> yang benar<br>dalam teka-teki cukil kayu Jepang', 'Gosok dengan baren<br>dan tumpuk warnanya', '20 mahakarya ukiyo-e karya<br>Sharaku, Utamaro, Hiroshige', 'Kumpulkan setiap cetakan<br>yang kamu selesaikan'] },
  'ru-RU': { font: 'latin', title: 'Укиё-э: пазл-гравюра', sub: 'Найдите <b>порядок досок</b>.<br>Напечатайте шедевр.',
    caps: ['Напечатайте шедевры Хокусая<br>своими руками', 'Угадайте <em>порядок досок</em><br>в японской гравюре-головоломке', 'Трите бареном<br>и накладывайте цвета', '20 шедевров укиё-э:<br>Сяраку, Утамаро, Хиросигэ', 'Собирайте каждую гравюру,<br>которую закончили'] },
  'vi': { font: 'latin', title: 'Ukiyo-e: Xếp Hình Khắc Gỗ', sub: 'Tìm <b>thứ tự bản khắc</b>.<br>In nên kiệt tác.',
    caps: ['Tự tay in<br>kiệt tác của Hokusai', 'Tìm đúng <em>thứ tự bản khắc</em><br>trong trò xếp hình tranh khắc gỗ', 'Chà bằng baren<br>và in chồng từng lớp màu', '20 kiệt tác ukiyo-e của<br>Sharaku, Utamaro, Hiroshige', 'Sưu tầm mọi bức tranh<br>bạn hoàn thành'] },
  'tr-TR': { font: 'latin', title: 'Ukiyo-e: Ahşap Baskı Bulmacası', sub: '<b>Kalıpların sırasını</b> bul.<br>Başyapıtı bas.',
    caps: ["Hokusai'nin başyapıtlarını<br>kendin bas", '<em>Kalıpların doğru sırasını</em> bul:<br>Japon ahşap baskı bulmacası', 'Baren ile ovala<br>ve renkleri üst üste bas', "Sharaku, Utamaro, Hiroshige'den<br>20 ukiyo-e başyapıtı", 'Tamamladığın her baskıyı<br>koleksiyonuna ekle'] },
  'th': { font: 'th', title: 'อุกิโยเอะ: ปริศนาภาพพิมพ์ไม้', sub: 'หา<b>ลำดับแม่พิมพ์</b><br>แล้วพิมพ์ผลงานชิ้นเอก',
    caps: ['พิมพ์ผลงานชิ้นเอกของโฮกุไซ<br>ด้วยมือคุณเอง', 'หา<em>ลำดับแม่พิมพ์</em>ที่ถูกต้อง<br>ปริศนาภาพพิมพ์ไม้ญี่ปุ่น', 'ถูด้วยบาเร็น<br>แล้วพิมพ์สีซ้อนกันทีละชั้น', 'ผลงานชิ้นเอกอุกิโยเอะ 20 ภาพ<br>จากชาราคุ อุตามาโระ ฮิโรชิเงะ', 'สะสมทุกภาพ<br>ที่คุณพิมพ์เสร็จ'] },
  'ar': { font: 'ar', rtl: true, title: 'أوكييو-إي: لغز الطباعة الخشبية', sub: 'اكتشف <b>ترتيب القوالب</b>.<br>اطبع التحفة الفنية.',
    caps: ['اطبع روائع هوكوساي<br>بيدك', 'اكتشف <em>الترتيب الصحيح</em> للقوالب<br>في لغز الطباعة الخشبية اليابانية', 'افرك بأداة البارين<br>وراكم الألوان طبقة فوق طبقة', '٢٠ تحفة من فن الأوكييو-إي<br>لشاراكو وأوتامارو وهيروشيغه', 'اجمع كل لوحة<br>تُكملها'] },
};
const b64 = (f, t = 'png') => `data:image/${t};base64,` + fs.readFileSync(f).toString('base64');
const link = f => `<link href="https://fonts.googleapis.com/css2?family=${FONTS[f][1]}&display=block" rel="stylesheet">`;
const only = process.argv[2] ? process.argv[2].split(',') : Object.keys(L);
(async () => {
  
function splitTitle(t){if(t.startsWith('浮世絵職人 - '))return ['浮世絵職人 -','北斎・広重の','木版画パズル'].map(x=>`<span style="display:block;white-space:nowrap">${x}</span>`).join('');const m=t.match(/^(.*?(?: - |\s?:\s|：))(.*)$/);const parts=m?[m[1].trim(),m[2].trim()]:[t];return parts.map(x=>`<span style="display:block;white-space:nowrap">${x}</span>`).join('');}
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const wave = b64('/home/user/ukiyoe/assets/fresh/kanagawa.jpg', 'jpeg');
  for (const loc of only) {
    const c = L[loc]; const sj = path.join(DIR, 'copy', loc + '.json');
    if (fs.existsSync(sj)) { const j = JSON.parse(fs.readFileSync(sj, 'utf8')); c.caps = j.caps; c.sub = j.fgSub; } else c.caps = JA_EN[loc];
    const fam = FONTS[c.font][0], dir = c.rtl ? 'rtl' : 'ltr';
    const out = path.join(ROOT, loc); fs.mkdirSync(path.join(out, 'screenshots'), { recursive: true });
    // スクリーンショット
    if (c.caps) for (let i = 0; i < 5; i++) {
      await p.setViewportSize({ width: 1080, height: 1920 });
      await p.setContent(`<html dir="${dir}" lang="${loc}"><head>${link(c.font)}<style>
        body{margin:0;font-family:'${fam}',serif}
        .s{width:1080px;height:1920px;position:relative;overflow:hidden;background:radial-gradient(circle at 20% 0%,#fbf5e8 0,#f3e9d6 60%)}
        .s:before{content:'';position:absolute;left:0;right:0;top:0;height:14px;background:#c0392b}
        .cap{position:absolute;top:56px;left:40px;right:40px;height:240px;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:800;line-height:1.3;color:#2a211b}
        .cap em{font-style:normal;color:#c0392b}
        .ph{position:absolute;left:50%;top:330px;transform:translateX(-50%);height:1520px;border-radius:44px;border:14px solid #2a211b;box-shadow:0 30px 70px rgba(60,30,10,.35)}
        </style></head><body><div class="s"><div class="cap"><div id="t">${c.caps[i]}</div></div><img class="ph" src="${b64(path.join(DIR, 'raw', `${CODE[loc]}_${i + 1}.png`))}"></div></body></html>`, { waitUntil: 'networkidle' });
      await p.evaluate(async () => { await document.fonts.ready; const t = document.getElementById('t'), box = t.parentElement; let s = 72; t.style.fontSize = s + 'px'; while ((t.scrollWidth > box.clientWidth || t.offsetHeight > box.clientHeight) && s > 40) { s -= 2; t.style.fontSize = s + 'px'; } });
      await p.waitForTimeout(150);
      await p.screenshot({ path: path.join(out, 'screenshots', `${i + 1}.jpg`), type: 'jpeg', quality: 90 });
    }
    // フィーチャーグラフィック 1024x500
    await p.setViewportSize({ width: 1024, height: 500 });
    const side = c.rtl ? 'left' : 'right', other = c.rtl ? 'right' : 'left';
    await p.setContent(`<html dir="${dir}" lang="${loc}"><head>${link(c.font)}<style>
      body{margin:0;font-family:'${fam}',serif}
      .f{width:1024px;height:500px;position:relative;overflow:hidden;background:#f3e9d6}
      .w{position:absolute;${side}:0;top:0;height:500px;width:520px;object-fit:cover;object-position:28% 50%;${c.rtl ? 'transform:scaleX(-1);' : ''}
         -webkit-mask-image:linear-gradient(90deg,transparent 0,#000 20%)}
      .t{position:absolute;${other}:48px;top:0;bottom:0;width:430px;display:flex;flex-direction:column;justify-content:center;gap:22px}
      .seal{width:84px;height:84px;display:grid;place-items:center;background:#c0392b;color:#fff8ec;border-radius:10px;font:800 60px 'Shippori Mincho',serif}
      h1{margin:0;font-weight:800;color:#2a211b;line-height:1.18}
      p{margin:0;font-size:30px;line-height:1.4;font-weight:700;color:#2a211b}
      p b{color:#c0392b}</style>${link('ja')}</head><body><div class="f"><img class="w" src="${wave}"><div class="t"><div class="seal">浮</div><h1 id="h">${splitTitle(c.title)}</h1><p>${c.sub}</p></div></div></body></html>`, { waitUntil: 'networkidle' });
    await p.evaluate(async () => { await document.fonts.ready; const h = document.getElementById('h'); let s = 60; h.style.fontSize = s + 'px'; const lh = () => parseFloat(getComputedStyle(h).lineHeight); while ((h.scrollWidth > h.clientWidth || h.offsetHeight > lh() * h.children.length + 2) && s > 24) { s -= 2; h.style.fontSize = s + 'px'; } });
    await p.waitForTimeout(150);
    await p.screenshot({ path: path.join(out, 'feature-graphic.png') });
    console.log('done', loc);
  }
  await b.close();
})();
