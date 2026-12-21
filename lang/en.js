// English (fallback language for any missing string)
(window.I18N_LANGS = window.I18N_LANGS || {}).en = {
  name: 'English', locale: 'en-US',
  ui: {
    appName: 'Ukiyo-e Printer',
    bar: '<b>No.{n}</b>/{total}<span>{score} pts</span>', barCombo: '×{n}',
    loading: 'Preparing the woodblocks…', loadFail: 'Could not load the woodblocks. Please open this page from a web server.',
    toTitle: 'Title', stageRole: 'No.{n} · ', stageNo: 'No.{n}', series: ', {s}', sep: ' · ',
    study: 'Study the model. This print is made of <b>{n} blocks</b>.', startPrint: 'Start printing',
    pick: 'Block <b>{k}</b> of {n}: which block <b>comes next</b>?<br><small>The key block (outlines) comes first, then colors from light to dark. Flip to preview each block on the paper.</small>',
    prevBlock: 'Previous block', nextBlock: 'Next block', woodblock: 'Woodblock', printThis: 'Print this block',
    rubHint: 'Rub the paper <b>evenly</b> with the baren.', finish: 'Finish',
    correct: 'Correct!', speedBonus: 'Speed bonus +{n}', combo: '{n} combo!', retries: 'Retries: {n}',
    perfectHint: 'Print every block fully for a perfect score', splendid: 'Splendid! {score} pts', pts: '{n} pts',
    cleared: 'No.{n} cleared', printed: 'Printed! <b>{score} pts</b>', plusSpeed: ' + speed bonus <b>{n} pts</b>',
    seeResults: 'See results', nextPrint: 'Next print', share: 'Share',
    shareClear: 'I printed No.{n} “{title}” in Ukiyo-e Printer! {score} pts (total {total})',
    wrongOrder: 'Wrong block order!',
    keyFirst: 'Print the <b>key block (outlines)</b> first; it guides where the colors go.',
    lightToDark: 'In this order a later color prints over a darker one and the picture comes out wrong. Print colors <b>from light to dark</b>.',
    correctOrder: 'The correct order:', nth: '#{n}', retryPrint: 'Retry this print',
    shareOver: 'I reached No.{n} “{title}” in Ukiyo-e Printer! Score {total}',
    rewardUndo: 'Watch an ad to undo this block', left: '{n} left', retryToast: 'Retry ({n})',
    master: 'MASTER PRINTER', allDoneSub: 'All {n} prints done  Total {total}', allCleared: 'All cleared', allDone: 'All {n} prints done',
    totalScore: 'Total score <b>{n}</b>.', newHigh: 'New high score!', highScore: 'High score: {n}.',
    playAgain: 'Play again', viewGallery: 'Gallery', shareAll: 'I printed all {n} masterpieces in Ukiyo-e Printer! Total {total}',
    model: 'Model', timeUp: 'Time up (no bonus)', paperSoFar: 'Paper so far ({n}) + this block', blankPaper: 'Blank paper + this block',
    rubToPrint: 'Rub the paper to print', printedPct: 'Printed {n}%',
    del: 'Delete', emptyGallery: 'No prints yet. Your finished prints will hang here.', removeConfirm: 'Remove this print from the gallery?',
    notPrinted: 'Not printed yet', zukanMeta: '{nb} blocks · best {best} · played {count}',
    continue: 'Continue (No.{n})', hiscore: 'High score {n}',
    credit: 'Original: {artist}, “{title}”. The Metropolitan Museum of Art (public domain / CC0)',
  },
  html: {
    lead: '<b>Ukiyo-e Printer</b><br>Study the model and work out <b>the order to print the blocks</b>.',
    start: 'Start', howto: 'How to Play', zukan: 'Collection', gallery: 'Gallery', sound: 'SFX', title: 'Title',
    foot: 'All prints are public-domain (CC0) works from The Metropolitan Museum of Art, separated into blocks by color.',
    privacy: 'Privacy Policy', adPrivacy: 'Ad settings', back: 'Back to Title',
    zukanNote: 'Every print you finish appears here.', pause: 'Paused', resume: 'Resume', playStore: 'Android app (Google Play)',
    howtoBody: `
  <h1>How to Play</h1>
  <p class="lead">An ukiyo-e print is made by printing one color at a time from many carved woodblocks.<br>Study the model print, work out <b>the order of the blocks</b>, and print it yourself.</p>
  <ol class="howto-steps">
    <li><span>1</span><div><strong>Study the model</strong>The finished print is shown first. Look at how many blocks it is made of.</div></li>
    <li><span>2</span><div><strong>Choose a block</strong>The carved blocks are shown one at a time. Flip with ◀ ▶ or swipe, and tap “Print this block” to choose the next one.</div></li>
    <li><span>3</span><div><strong>Print it yourself</strong>Rub the paper evenly with the baren to transfer the block’s color.</div></li>
    <li><span>4</span><div><strong>Finished</strong>Print a block in the wrong order and it’s <b>game over</b>. Print every block correctly to move on to the next print.</div></li>
  </ol>
  <h2>Tips on the order</h2>
  <ul class="howto-tips">
    <li>First print the <b>key block (omohan)</b>. It carries the black outlines and guides where every color goes.</li>
    <li>Then print the <b>color blocks</b> <b>from light colors to dark colors</b>. Start with pale colors and large areas such as the sky or skin; dark colors and small details come later.</li>
    <li>Each block <b>prints over the colors before it</b>. Light blocks are carved wide, under the areas where darker colors will go. A light color printed over a dark one spoils the picture.</li>
    <li>Print every block to the end without a retry for a <b>PERFECT!</b> score.</li>
    <li>When you flip a block, a faint preview of its color appears on the paper. Compare it with the paper so far.</li>
    <li>Answer quickly for a <b>speed bonus</b> (up to +50). Correct streaks raise the <b>combo bonus</b>.</li>
  </ul>
  <h2>The prints</h2>
  <p>20 prints: landscapes by Katsushika Hokusai and Utagawa Hiroshige, beauties by Kitagawa Utamaro and Suzuki Harunobu, and kabuki actors by Tōshūsai Sharaku. They come in order, from few blocks to many. You can stop anytime and pick up again with “Continue”.</p>
  <p class="note">All prints are public-domain (CC0) works from The Metropolitan Museum of Art, separated into blocks by color.</p>`,
  },
  artists: { utamaro: 'Kitagawa Utamaro', hiroshige: 'Utagawa Hiroshige', hokusai: 'Katsushika Hokusai', harunobu: 'Suzuki Harunobu', sharaku: 'Tōshūsai Sharaku' },
  series: { fuji: 'Thirty-six Views of Mount Fuji', tokaido: 'Fifty-three Stations of the Tōkaidō', edo: 'One Hundred Famous Views of Edo', ten: 'Ten Classes of Women’s Physiognomy', okubi: 'Large-head Actor Portraits', falls: 'A Tour of Waterfalls in Various Provinces' },
  genres: { bijin: 'Beauty print', land: 'Landscape', kabuki: 'Kabuki actor print' },
  works: {
    higasa: 'Woman with a Parasol', kanbara: 'Kanbara: Night Snow', gaifu: 'Fine Wind, Clear Morning (Red Fuji)',
    poppin: 'Young Woman Blowing a Poppin', kajikazawa: 'Kajikazawa in Kai Province', shono: 'Shōno: Driving Rain',
    harunobu: 'Two Young Women in the Wind', fujimigahara: 'Fujimigahara in Owari Province', yodogoro: 'Kawatsura Hōgen and Onisadobō',
    nihonbashi: 'Nihonbashi: Morning View', amida: 'Amida Falls in the Far Reaches of the Kiso Road', torinomachi: 'Asakusa Ricefields and Torinomachi Festival',
    ohashi: 'Sudden Shower over Shin-Ōhashi Bridge and Atake', kanagawa: 'The Great Wave off Kanagawa', oniji: 'Ōtani Oniji III as Yakko Edobei',
    sanka: 'Storm below the Summit', sanbijin: 'Three Beauties of the Present Day', susaki: 'Fukagawa Susaki and Jūmantsubo',
    katsuragi: 'Nagoya Sanza and the Courtesan Katsuragi', ebizo: 'Ichikawa Ebizō as Takemura Sadanoshin',
  },
};
