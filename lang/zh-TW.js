// 繁體中文（台灣）
(window.I18N_LANGS = window.I18N_LANGS || {})['zh-TW'] = {
  name: '繁體中文', locale: 'zh-TW',
  ui: {
    appName: '浮世繪職人',
    bar: '<b>第{n}幅</b>/{total}<span>{score}分</span>', barCombo: '×{n}',
    loading: '正在準備版木…', loadFail: '無法載入版木。請透過網頁伺服器開啟此頁面。',
    toTitle: '標題', stageRole: '第{n}幅・', stageNo: '第{n}幅', series: '《{s}》', sep: '・',
    study: '仔細觀察範本。這幅浮世繪由 <b>{n} 塊版</b>疊印而成。', startPrint: '開始拓印',
    pick: '第 <b>{k}</b> 版／共 {n} 版：<b>下一塊要印哪一版</b>？<br><small>先印刻有輪廓線的主版，色版則由淺色到深色。翻動版木時，紙上會淡淡顯示印出的顏色。</small>',
    prevBlock: '上一版', nextBlock: '下一版', woodblock: '版木', printThis: '印這一版',
    rubHint: '用馬連把紙<b>均勻地</b>摩擦拓印。', finish: '完成拓印',
    correct: '正確！', speedBonus: '速度加分 +{n}', combo: '{n} 連擊！', retries: '重來 {n} 次',
    perfectHint: '每一版都完整印好就能拿滿分', splendid: '漂亮！ {score} 分', pts: '{n} 分',
    cleared: '第{n}幅 過關', printed: '印好了！ <b>{score} 分</b>', plusSpeed: '＋速度加分 <b>{n} 分</b>',
    seeResults: '查看結果', nextPrint: '下一幅', share: '分享',
    shareClear: '我在「浮世繪職人」印好了第{n}幅〈{title}〉！ {score} 分（總分 {total} 分）',
    wrongOrder: '版的順序錯了！',
    keyFirst: '要先印<b>主版（輪廓線）</b>，作為上色位置的基準。',
    lightToDark: '照這個順序，後印的顏色會蓋過先印的深色，畫面就和完成圖不同了。色版要<b>由淺到深</b>印。',
    correctOrder: '正確順序：', nth: '第{n}', retryPrint: '重印這一幅',
    shareOver: '我在「浮世繪職人」挑戰到第{n}幅〈{title}〉！ 得分 {total} 分',
    rewardUndo: '看廣告，撤回這一版', left: '剩 {n} 次', retryToast: '重來（第{n}次）',
    master: '拓印名匠', allDoneSub: '全 {n} 幅印製完成　總分 {total} 分', allCleared: '全部過關', allDone: '全 {n} 幅印製完成',
    totalScore: '總分 <b>{n}</b> 分。', newHigh: '刷新最高分！', highScore: '最高分為 {n} 分。',
    playAgain: '從頭再玩', viewGallery: '看畫廊', shareAll: '我在「浮世繪職人」印完了全部 {n} 幅名作！ 總分 {total} 分',
    model: '範本', timeUp: '時間到（無加分）', paperSoFar: '目前的拓印（{n} 版）＋這一版', blankPaper: '白紙＋這一版',
    rubToPrint: '摩擦紙面來拓印', printedPct: '印製 {n}%',
    del: '刪除', emptyGallery: '還沒有作品。印好的浮世繪會掛在這裡。', removeConfirm: '要把這幅作品從畫廊移除嗎？',
    notPrinted: '尚未印製', zukanMeta: '{nb} 塊版・最高 {best} 分・{count} 次',
    continue: '繼續（第{n}幅）', hiscore: '最高分 {n} 分',
    credit: '原作：{artist}〈{title}〉。大都會藝術博物館（公有領域／CC0）',
  },
  html: {
    lead: '<b>浮世繪職人</b><br>觀察範本，找出<b>印版的順序</b>。',
    start: '開始', howto: '玩法說明', zukan: '圖鑑', gallery: '畫廊', sound: '音效', title: '標題',
    foot: '所有版畫均為大都會藝術博物館的公有領域（CC0）作品，並依顏色分解成多塊版。',
    privacy: '隱私權政策', adPrivacy: '廣告設定', back: '回到標題',
    zukanNote: '印好的每一幅作品都會收錄在這裡。', pause: '暫停', resume: '繼續', playStore: 'Android 應用程式（Google Play）',
    howtoBody: `
  <h1>玩法說明</h1>
  <p class="lead">浮世繪是用許多塊雕好的版木，一次一色疊印而成的木版畫。<br>觀察範本，找出<b>印版的順序</b>，親手把它印出來。</p>
  <ol class="howto-steps">
    <li><span>1</span><div><strong>觀察範本</strong>一開始會顯示完成的作品。看看它由幾塊版組成。</div></li>
    <li><span>2</span><div><strong>選擇版木</strong>雕好的版木會一塊一塊顯示。用 ◀ ▶ 或滑動翻看，點「印這一版」選出下一塊版。</div></li>
    <li><span>3</span><div><strong>親手拓印</strong>用馬連均勻摩擦紙面，把版上的顏色轉印到紙上。</div></li>
    <li><span>4</span><div><strong>完成</strong>印錯順序就會<b>遊戲結束</b>。每一版都印對，就能前往下一幅。</div></li>
  </ol>
  <h2>順序的訣竅</h2>
  <ul class="howto-tips">
    <li>先印<b>主版（墨線版）</b>。上面刻著黑色輪廓線，是所有顏色的位置基準。</li>
    <li>接著把<b>色版</b><b>由淺色印到深色</b>。天空、肌膚等淺色、大面積的部分先印，深色和細節之後再印。</li>
    <li>每一版都會<b>疊印在先前的顏色上</b>。淺色版會刻得比較寬，連深色要印的地方底下也有。若在深色上再印淺色，畫面就會毀掉。</li>
    <li>不重來、每一版都印到最後，就能拿到 <b>PERFECT!</b></li>
    <li>翻動版木時，紙上會淡淡浮現這一版的顏色。和目前的拓印比較看看。</li>
    <li>答得快可獲得<b>速度加分</b>（最多 +50）。連續答對還能累積<b>連擊加分</b>。</li>
  </ul>
  <h2>收錄作品</h2>
  <p>共 20 幅：葛飾北齋與歌川廣重的風景畫、喜多川歌麿與鈴木春信的美人畫，以及東洲齋寫樂的歌舞伎役者繪。依版數由少到多依序登場。隨時可以中斷，之後再從「繼續」接著玩。</p>
  <p class="note">所有版畫均為大都會藝術博物館的公有領域（CC0）作品，並依顏色分解成多塊版。</p>`,
  },
  artists: { utamaro: '喜多川歌麿', hiroshige: '歌川廣重', hokusai: '葛飾北齋', harunobu: '鈴木春信', sharaku: '東洲齋寫樂' },
  series: { fuji: '富嶽三十六景', tokaido: '東海道五十三次', edo: '名所江戶百景', ten: '婦人相學十體', okubi: '役者大首繪', falls: '諸國瀑布巡覽' },
  genres: { bijin: '美人畫', land: '風景畫', kabuki: '歌舞伎役者繪' },
  works: {
    higasa: '撐陽傘的女子', kanbara: '蒲原 夜之雪', gaifu: '凱風快晴（赤富士）',
    poppin: '吹玻璃笛的少女', kajikazawa: '甲州石班澤', shono: '庄野 白雨',
    harunobu: '風中的兩位少女', fujimigahara: '尾州不二見原', yodogoro: '川連法眼與鬼佐渡坊',
    nihonbashi: '日本橋 朝之景', amida: '木曾路深處的阿彌陀瀑布', torinomachi: '淺草田圃與酉之市',
    ohashi: '大橋安宅驟雨', kanagawa: '神奈川沖浪裏', oniji: '三代目大谷鬼次之奴江戶兵衛',
    sanka: '山下白雨', sanbijin: '當時三美人', susaki: '深川洲崎十萬坪',
    katsuragi: '名古屋山三與傾城葛城', ebizo: '市川蝦藏之竹村定之進',
  },
};
