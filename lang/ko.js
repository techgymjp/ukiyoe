// 한국어 (Korean)
(window.I18N_LANGS = window.I18N_LANGS || {})['ko'] = {
  name: '한국어', locale: 'ko-KR',
  ui: {
    appName: '우키요에 장인',
    bar: '<b>{n}번</b>/{total}<span>{score}점</span>', barCombo: '×{n}',
    loading: '목판을 준비하고 있어요…', loadFail: '목판을 불러오지 못했습니다. 웹 서버를 통해 이 페이지를 열어 주세요.',
    toTitle: '타이틀', stageRole: '{n}번 · ', stageNo: '{n}번', series: ' 「{s}」', sep: ' · ',
    study: '본보기를 잘 살펴보세요. 이 판화는 <b>{n}장의 판</b>을 겹쳐 찍어 만들었어요.', startPrint: '찍기 시작',
    pick: '<b>{k}</b>번째 판 / 전체 {n}판: <b>다음에 찍을 판</b>은?<br><small>윤곽선을 새긴 주판이 먼저, 색판은 옅은 색에서 진한 색 순서로. 넘기면 종이에 찍힌 색이 흐릿하게 미리 보여요.</small>',
    prevBlock: '이전 판', nextBlock: '다음 판', woodblock: '목판', printThis: '이 판 찍기',
    rubHint: '바렌으로 종이를 <b>골고루</b> 문질러 찍으세요.', finish: '완성',
    correct: '정답!', speedBonus: '스피드 보너스 +{n}', combo: '{n} 콤보!', retries: '다시 하기 {n}회',
    perfectHint: '모든 판을 끝까지 찍으면 만점', splendid: '훌륭해요! {score}점', pts: '{n}점',
    cleared: '{n}번 클리어', printed: '완성! <b>{score}점</b>', plusSpeed: ' + 스피드 보너스 <b>{n}점</b>',
    seeResults: '결과 보기', nextPrint: '다음 판화로', share: '공유',
    shareClear: '우키요에 장인에서 {n}번 「{title}」을 완성했어요! {score}점 (총점 {total}점)',
    wrongOrder: '판 순서가 틀렸어요!',
    keyFirst: '먼저 <b>주판(윤곽선)</b>을 찍어야 색을 올릴 자리를 잡을 수 있어요.',
    lightToDark: '이 순서로는 나중에 찍은 색이 먼저 찍은 진한 색을 덮어서 그림이 달라져요. 색판은 <b>옅은 색에서 진한 색으로</b> 찍으세요.',
    correctOrder: '올바른 순서:', nth: '{n}번째', retryPrint: '이 판화 다시 하기',
    shareOver: '우키요에 장인에서 {n}번 「{title}」까지 도전! 점수 {total}점',
    rewardUndo: '광고 보고 이 판 되돌리기', left: '남은 횟수 {n}', retryToast: '다시 하기 ({n}회째)',
    master: '판화 명장', allDoneSub: '전체 {n}점 완성  총점 {total}점', allCleared: '모두 클리어', allDone: '전체 {n}점 완성',
    totalScore: '총점 <b>{n}</b>점.', newHigh: '최고 점수 경신!', highScore: '최고 점수는 {n}점.',
    playAgain: '처음부터 하기', viewGallery: '갤러리', shareAll: '우키요에 장인에서 명작 {n}점을 모두 완성했어요! 총점 {total}점',
    model: '본보기', timeUp: '시간 초과 (보너스 없음)', paperSoFar: '지금까지 찍은 종이 ({n}판) + 이 판', blankPaper: '빈 종이 + 이 판',
    rubToPrint: '종이를 문질러 찍으세요', printedPct: '찍힘 {n}%',
    del: '삭제', emptyGallery: '아직 작품이 없어요. 완성한 판화가 여기에 걸려요.', removeConfirm: '이 작품을 갤러리에서 뺄까요?',
    notPrinted: '아직 찍지 않음', zukanMeta: '판 {nb}장 · 최고 {best}점 · {count}회',
    continue: '이어서 하기 ({n}번)', hiscore: '최고 점수 {n}점',
    credit: '원작: {artist}, 「{title}」. 메트로폴리탄 미술관 (퍼블릭 도메인 / CC0)',
  },
  html: {
    lead: '<b>우키요에 장인</b><br>본보기를 보고 <b>판을 찍는 순서</b>를 맞혀 보세요.',
    start: '시작', howto: '게임 방법', zukan: '도감', gallery: '갤러리', sound: '효과음', title: '타이틀',
    foot: '모든 판화는 메트로폴리탄 미술관의 퍼블릭 도메인(CC0) 작품을 색별로 판을 나눈 것입니다.',
    privacy: '개인정보 처리방침', adPrivacy: '광고 설정', back: '타이틀로',
    zukanNote: '완성한 판화가 모두 여기에 모입니다.', pause: '일시 정지', resume: '계속하기', playStore: 'Android 앱 (Google Play)',
    howtoBody: `
  <h1>게임 방법</h1>
  <p class="lead">우키요에는 여러 장의 목판으로 한 색씩 겹쳐 찍어 만드는 판화입니다.<br>본보기 그림을 보고 <b>판의 순서</b>를 알아내 직접 찍어 보세요.</p>
  <ol class="howto-steps">
    <li><span>1</span><div><strong>본보기 보기</strong>먼저 완성된 판화가 나옵니다. 몇 장의 판으로 이루어졌는지 확인하세요.</div></li>
    <li><span>2</span><div><strong>판 고르기</strong>새긴 목판이 한 장씩 나옵니다. ◀ ▶ 버튼이나 스와이프로 넘기고, 「이 판 찍기」를 눌러 다음 판을 고르세요.</div></li>
    <li><span>3</span><div><strong>직접 찍기</strong>바렌으로 종이를 골고루 문질러 판의 색을 옮기세요.</div></li>
    <li><span>4</span><div><strong>완성</strong>순서가 틀린 판을 찍으면 <b>게임 오버</b>. 모든 판을 올바르게 찍으면 다음 판화로 넘어갑니다.</div></li>
  </ol>
  <h2>순서의 요령</h2>
  <ul class="howto-tips">
    <li>먼저 <b>주판(오모한)</b>을 찍으세요. 검은 윤곽선이 새겨져 있어 모든 색의 기준이 됩니다.</li>
    <li>그다음 <b>색판</b>을 <b>옅은 색에서 진한 색 순서로</b> 찍으세요. 하늘이나 피부처럼 옅고 넓은 부분이 먼저, 진한 색과 작은 부분은 나중입니다.</li>
    <li>판은 <b>앞서 찍은 색 위에 겹쳐 찍힙니다</b>. 옅은 색 판은 진한 색이 올라갈 부분 아래까지 넓게 새겨져 있어서, 진한 색 위에 옅은 색을 찍으면 그림이 망가집니다.</li>
    <li>다시 하기 없이 모든 판을 끝까지 찍으면 <b>PERFECT!</b></li>
    <li>판을 넘기면 그 색이 종이 위에 흐릿하게 미리 보입니다. 지금까지 찍은 종이와 비교해 보세요.</li>
    <li>빨리 답하면 <b>스피드 보너스</b>(최대 +50). 연속으로 맞히면 <b>콤보 보너스</b>가 올라갑니다.</li>
  </ul>
  <h2>수록 작품</h2>
  <p>가쓰시카 호쿠사이와 우타가와 히로시게의 풍경화, 기타가와 우타마로와 스즈키 하루노부의 미인화, 도슈사이 샤라쿠의 가부키 배우 그림까지 총 20점. 판이 적은 작품부터 많은 작품 순으로 나옵니다. 언제든 멈추고 「이어서 하기」로 다시 시작할 수 있어요.</p>
  <p class="note">모든 판화는 메트로폴리탄 미술관의 퍼블릭 도메인(CC0) 작품을 색별로 판을 나눈 것입니다.</p>`,
  },
  artists: { utamaro: '기타가와 우타마로', hiroshige: '우타가와 히로시게', hokusai: '가쓰시카 호쿠사이', harunobu: '스즈키 하루노부', sharaku: '도슈사이 샤라쿠' },
  series: { fuji: '후가쿠 36경', tokaido: '도카이도 53역참', edo: '명소 에도 100경', ten: '부인상학 십체', okubi: '오쿠비에 배우 초상', falls: '여러 지방의 폭포 순례' },
  genres: { bijin: '미인화', land: '풍경화', kabuki: '가부키 배우 그림' },
  works: {
    higasa: '양산을 든 여인', kanbara: '간바라: 밤의 눈', gaifu: '개풍쾌청 (붉은 후지)',
    poppin: '폿핀을 부는 여인', kajikazawa: '가이 지방의 가지카자와', shono: '쇼노: 소나기',
    harunobu: '바람 속의 두 여인', fujimigahara: '오와리 지방의 후지미가하라', yodogoro: '가와쓰라 호겐과 오니사도보',
    nihonbashi: '니혼바시: 아침 풍경', amida: '기소 길 깊은 곳의 아미다 폭포', torinomachi: '아사쿠사 논과 도리노마치 장날',
    ohashi: '오하시 다리와 아타케의 소나기', kanagawa: '가나가와 해변의 높은 파도 아래', oniji: '얏코 에도베에 역의 3대 오타니 오니지',
    sanka: '산 아래 소나기', sanbijin: '당대의 세 미인', susaki: '후카가와 스사키와 주만쓰보',
    katsuragi: '나고야 산자와 유녀 가쓰라기', ebizo: '다케무라 사다노신 역의 이치카와 에비조',
  },
};
