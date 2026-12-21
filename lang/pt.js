// Português (Brasil)
(window.I18N_LANGS = window.I18N_LANGS || {})['pt'] = {
  name: 'Português', locale: 'pt-BR',
  ui: {
    appName: 'Impressor de Ukiyo-e',
    bar: '<b>Nº{n}</b>/{total}<span>{score} pts</span>', barCombo: '×{n}',
    loading: 'Preparando as matrizes…', loadFail: 'Não foi possível carregar as matrizes. Abra esta página a partir de um servidor web.',
    toTitle: 'Início', stageRole: 'Nº {n} · ', stageNo: 'Nº {n}', series: ', {s}', sep: ' · ',
    study: 'Observe o modelo. Esta gravura é feita com <b>{n} matrizes</b>.', startPrint: 'Começar a imprimir',
    pick: 'Matriz <b>{k}</b> de {n}: qual <b>vem agora</b>?<br><small>Primeiro a matriz de contorno; depois as cores, da clara à escura. Deslize para ver cada matriz no papel.</small>',
    prevBlock: 'Matriz anterior', nextBlock: 'Próxima matriz', woodblock: 'Matriz de madeira', printThis: 'Imprimir esta matriz',
    rubHint: 'Esfregue o papel com o baren de forma <b>uniforme</b>.', finish: 'Concluir',
    correct: 'Correto!', speedBonus: 'Bônus de rapidez +{n}', combo: 'Combo ×{n}!', retries: 'Tentativas: {n}',
    perfectHint: 'Imprima cada matriz por completo para a nota máxima', splendid: 'Esplêndido! {score} pts', pts: '{n} pts',
    cleared: 'Nº {n} concluída', printed: 'Impressa! <b>{score} pts</b>', plusSpeed: ' + bônus de rapidez <b>{n} pts</b>',
    seeResults: 'Ver resultado', nextPrint: 'Próxima gravura', share: 'Compartilhar',
    shareClear: 'Imprimi a Nº {n} “{title}” no Impressor de Ukiyo-e! {score} pts (total {total})',
    wrongOrder: 'Ordem das matrizes errada!',
    keyFirst: 'Imprima primeiro a <b>matriz de contorno</b>: ela mostra onde vai cada cor.',
    lightToDark: 'Nesta ordem, uma cor posterior cobre uma mais escura e a imagem sai errada. Imprima as cores <b>da clara à escura</b>.',
    correctOrder: 'A ordem correta:', nth: '#{n}', retryPrint: 'Refazer esta gravura',
    shareOver: 'Cheguei à Nº {n} “{title}” no Impressor de Ukiyo-e! Pontuação {total}',
    rewardUndo: 'Ver anúncio para desfazer', left: 'Restam {n}', retryToast: 'Nova tentativa ({n})',
    master: 'MESTRE IMPRESSOR', allDoneSub: 'Todas as {n} gravuras prontas  Total {total}', allCleared: 'Tudo concluído', allDone: 'Todas as {n} gravuras prontas',
    totalScore: 'Pontuação total: <b>{n}</b>.', newHigh: 'Novo recorde!', highScore: 'Recorde: {n}.',
    playAgain: 'Jogar de novo', viewGallery: 'Galeria', shareAll: 'Imprimi as {n} obras-primas no Impressor de Ukiyo-e! Total {total}',
    model: 'Modelo', timeUp: 'Tempo esgotado (sem bônus)', paperSoFar: 'Papel atual ({n}) + esta matriz', blankPaper: 'Papel em branco + esta matriz',
    rubToPrint: 'Esfregue o papel para imprimir', printedPct: 'Impresso {n}%',
    del: 'Excluir', emptyGallery: 'Ainda não há gravuras. Suas impressões prontas ficarão expostas aqui.', removeConfirm: 'Remover esta gravura da galeria?',
    notPrinted: 'Ainda não impressa', zukanMeta: '{nb} matrizes · recorde {best} · jogada {count}x',
    continue: 'Continuar (Nº {n})', hiscore: 'Recorde {n}',
    credit: 'Original: {artist}, “{title}”. The Metropolitan Museum of Art (domínio público / CC0)',
  },
  html: {
    lead: '<b>Impressor de Ukiyo-e</b><br>Observe o modelo e descubra <b>a ordem de impressão das matrizes</b>.',
    start: 'Jogar', howto: 'Como jogar', zukan: 'Coleção', gallery: 'Galeria', sound: 'Efeitos', title: 'Início',
    foot: 'Todas as gravuras são obras de domínio público (CC0) do The Metropolitan Museum of Art, separadas em matrizes por cor.',
    privacy: 'Política de privacidade', adPrivacy: 'Config. de anúncios', back: 'Voltar ao início',
    zukanNote: 'Cada gravura que você concluir aparece aqui.', pause: 'Pausado', resume: 'Continuar', playStore: 'App Android (Google Play)',
    howtoBody: `
  <h1>Como jogar</h1>
  <p class="lead">Uma gravura ukiyo-e é impressa uma cor de cada vez, com várias matrizes de madeira entalhadas.<br>Observe a gravura modelo, descubra <b>a ordem das matrizes</b> e imprima você mesmo.</p>
  <ol class="howto-steps">
    <li><span>1</span><div><strong>Observe o modelo</strong>Primeiro aparece a gravura pronta. Veja de quantas matrizes ela é feita.</div></li>
    <li><span>2</span><div><strong>Escolha uma matriz</strong>As matrizes entalhadas aparecem uma por vez. Passe com ◀ ▶ ou deslizando, e toque em “Imprimir esta matriz” para escolher a próxima.</div></li>
    <li><span>3</span><div><strong>Imprima você mesmo</strong>Esfregue o papel de forma uniforme com o baren para transferir a cor da matriz.</div></li>
    <li><span>4</span><div><strong>Pronto</strong>Imprimir uma matriz fora de ordem é <b>fim de jogo</b>. Imprima todas na ordem certa para passar à próxima gravura.</div></li>
  </ol>
  <h2>Dicas sobre a ordem</h2>
  <ul class="howto-tips">
    <li>Imprima primeiro a <b>matriz de contorno (omohan)</b>. Ela traz as linhas pretas e mostra onde vai cada cor.</li>
    <li>Depois imprima as <b>matrizes de cor</b> <b>das cores claras para as escuras</b>. Comece pelos tons pálidos e pelas áreas grandes, como o céu ou a pele; cores escuras e pequenos detalhes vêm depois.</li>
    <li>Cada matriz <b>é impressa sobre as cores anteriores</b>. As matrizes claras são entalhadas largas, por baixo das áreas onde irão as cores escuras. Uma cor clara impressa sobre uma escura estraga a imagem.</li>
    <li>Imprima cada matriz até o fim, sem novas tentativas, para um <b>PERFECT!</b></li>
    <li>Ao passar uma matriz, uma prévia suave da cor aparece no papel. Compare com o que já foi impresso.</li>
    <li>Responda rápido para ganhar <b>bônus de rapidez</b> (até +50). Acertos seguidos aumentam o <b>bônus de combo</b>.</li>
  </ul>
  <h2>As gravuras</h2>
  <p>20 gravuras: paisagens de Katsushika Hokusai e Utagawa Hiroshige, belas mulheres de Kitagawa Utamaro e Suzuki Harunobu, e atores de kabuki de Tōshūsai Sharaku. Elas vêm em ordem, de poucas matrizes para muitas. Você pode parar quando quiser e retomar com “Continuar”.</p>
  <p class="note">Todas as gravuras são obras de domínio público (CC0) do The Metropolitan Museum of Art, separadas em matrizes por cor.</p>`,
  },
  artists: { utamaro: 'Kitagawa Utamaro', hiroshige: 'Utagawa Hiroshige', hokusai: 'Katsushika Hokusai', harunobu: 'Suzuki Harunobu', sharaku: 'Tōshūsai Sharaku' },
  series: { fuji: 'Trinta e seis vistas do monte Fuji', tokaido: 'As cinquenta e três estações do Tōkaidō', edo: 'Cem famosas vistas de Edo', ten: 'Dez tipos de fisionomia feminina', okubi: 'Retratos de atores em close', falls: 'Uma viagem pelas cachoeiras das províncias' },
  genres: { bijin: 'Retrato de beldade', land: 'Paisagem', kabuki: 'Retrato de ator de kabuki' },
  works: {
    higasa: 'Mulher com sombrinha', kanbara: 'Kanbara: neve à noite', gaifu: 'Vento sul, céu claro (Fuji vermelho)',
    poppin: 'Jovem soprando uma poppin', kajikazawa: 'Kajikazawa na província de Kai', shono: 'Shōno: chuva torrencial',
    harunobu: 'Duas jovens ao vento', fujimigahara: 'Fujimigahara na província de Owari', yodogoro: 'Kawatsura Hōgen e Onisadobō',
    nihonbashi: 'Nihonbashi: vista matinal', amida: 'Cachoeira de Amida no alto da estrada de Kiso', torinomachi: 'Arrozais de Asakusa e a festa de Torinomachi',
    ohashi: 'Chuva repentina sobre a ponte Shin-Ōhashi e Atake', kanagawa: 'A grande onda de Kanagawa', oniji: 'Ōtani Oniji III como Yakko Edobei',
    sanka: 'Tempestade abaixo do cume', sanbijin: 'Três beldades da atualidade', susaki: 'Fukagawa Susaki e Jūmantsubo',
    katsuragi: 'Nagoya Sanza e a cortesã Katsuragi', ebizo: 'Ichikawa Ebizō como Takemura Sadanoshin',
  },
};
