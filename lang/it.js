// Italiano
(window.I18N_LANGS = window.I18N_LANGS || {})['it'] = {
  name: 'Italiano', locale: 'it-IT',
  ui: {
    appName: 'Stampatore di Ukiyo-e',
    bar: '<b>N.{n}</b>/{total}<span>{score} pt</span>', barCombo: '×{n}',
    loading: 'Preparo le matrici…', loadFail: 'Impossibile caricare le matrici. Apri questa pagina da un server web.',
    toTitle: 'Home', stageRole: 'N. {n} · ', stageNo: 'N. {n}', series: ', {s}', sep: ' · ',
    study: 'Osserva il modello. Questa stampa è composta da <b>{n} matrici</b>.', startPrint: 'Inizia a stampare',
    pick: 'Matrice <b>{k}</b> di {n}: quale <b>viene ora</b>?<br><small>Prima la matrice dei contorni, poi i colori dal chiaro allo scuro. Scorri per vedere ogni matrice sulla carta.</small>',
    prevBlock: 'Matrice precedente', nextBlock: 'Matrice successiva', woodblock: 'Matrice in legno', printThis: 'Stampa questa matrice',
    rubHint: 'Strofina la carta con il baren in modo <b>uniforme</b>.', finish: 'Completa',
    correct: 'Giusto!', speedBonus: 'Bonus velocità +{n}', combo: 'Combo ×{n}!', retries: 'Tentativi: {n}',
    perfectHint: 'Stampa ogni matrice fino in fondo per il punteggio pieno', splendid: 'Splendido! {score} pt', pts: '{n} pt',
    cleared: 'N. {n} completata', printed: 'Stampata! <b>{score} pt</b>', plusSpeed: ' + bonus velocità <b>{n} pt</b>',
    seeResults: 'Vedi risultati', nextPrint: 'Stampa successiva', share: 'Condividi',
    shareClear: 'Ho stampato la N. {n} «{title}» in Stampatore di Ukiyo-e! {score} pt (totale {total})',
    wrongOrder: 'Ordine delle matrici sbagliato!',
    keyFirst: 'Stampa prima la <b>matrice dei contorni</b>: indica dove va ogni colore.',
    lightToDark: 'Con questo ordine un colore successivo copre uno più scuro e l’immagine viene sbagliata. Stampa i colori <b>dal chiaro allo scuro</b>.',
    correctOrder: 'L’ordine corretto:', nth: '#{n}', retryPrint: 'Riprova questa stampa',
    shareOver: 'Ho raggiunto la N. {n} «{title}» in Stampatore di Ukiyo-e! Punteggio {total}',
    rewardUndo: 'Guarda un annuncio per annullare', left: 'Ne restano {n}', retryToast: 'Nuovo tentativo ({n})',
    master: 'MAESTRO STAMPATORE', allDoneSub: 'Tutte le {n} stampe finite  Totale {total}', allCleared: 'Tutto completato', allDone: 'Tutte le {n} stampe finite',
    totalScore: 'Punteggio totale: <b>{n}</b>.', newHigh: 'Nuovo record!', highScore: 'Record: {n}.',
    playAgain: 'Gioca ancora', viewGallery: 'Galleria', shareAll: 'Ho stampato tutti i {n} capolavori in Stampatore di Ukiyo-e! Totale {total}',
    model: 'Modello', timeUp: 'Tempo scaduto (niente bonus)', paperSoFar: 'Carta attuale ({n}) + questa matrice', blankPaper: 'Carta bianca + questa matrice',
    rubToPrint: 'Strofina la carta per stampare', printedPct: 'Stampato {n}%',
    del: 'Elimina', emptyGallery: 'Ancora nessuna stampa. Le tue stampe finite saranno esposte qui.', removeConfirm: 'Togliere questa stampa dalla galleria?',
    notPrinted: 'Non ancora stampata', zukanMeta: '{nb} matrici · record {best} · giocata {count} volte',
    continue: 'Continua (N. {n})', hiscore: 'Record {n}',
    credit: 'Originale: {artist}, «{title}». The Metropolitan Museum of Art (pubblico dominio / CC0)',
  },
  html: {
    lead: '<b>Stampatore di Ukiyo-e</b><br>Osserva il modello e scopri <b>in che ordine stampare le matrici</b>.',
    start: 'Gioca', howto: 'Come si gioca', zukan: 'Collezione', gallery: 'Galleria', sound: 'Effetti', title: 'Home',
    foot: 'Tutte le stampe sono opere di pubblico dominio (CC0) del Metropolitan Museum of Art, separate in matrici per colore.',
    privacy: 'Informativa sulla privacy', adPrivacy: 'Impostazioni annunci', back: 'Torna alla home',
    zukanNote: 'Qui compare ogni stampa che completi.', pause: 'In pausa', resume: 'Riprendi', playStore: 'App Android (Google Play)',
    howtoBody: `
  <h1>Come si gioca</h1>
  <p class="lead">Una stampa ukiyo-e si realizza un colore alla volta, con molte matrici di legno intagliate.<br>Osserva la stampa modello, scopri <b>l’ordine delle matrici</b> e stampala con le tue mani.</p>
  <ol class="howto-steps">
    <li><span>1</span><div><strong>Osserva il modello</strong>Per prima cosa vedi la stampa finita. Guarda da quante matrici è composta.</div></li>
    <li><span>2</span><div><strong>Scegli una matrice</strong>Le matrici intagliate compaiono una alla volta. Scorrile con ◀ ▶ o con uno swipe, e tocca «Stampa questa matrice» per scegliere la prossima.</div></li>
    <li><span>3</span><div><strong>Stampala a mano</strong>Strofina la carta in modo uniforme con il baren per trasferire il colore della matrice.</div></li>
    <li><span>4</span><div><strong>Finito</strong>Se stampi una matrice nell’ordine sbagliato è <b>game over</b>. Stampale tutte correttamente per passare alla stampa successiva.</div></li>
  </ol>
  <h2>Consigli sull’ordine</h2>
  <ul class="howto-tips">
    <li>Stampa prima la <b>matrice dei contorni (omohan)</b>. Porta le linee nere e indica dove va ogni colore.</li>
    <li>Poi stampa le <b>matrici dei colori</b> <b>dai colori chiari a quelli scuri</b>. Comincia dai toni tenui e dalle aree grandi, come il cielo o la pelle; i colori scuri e i piccoli dettagli vengono dopo.</li>
    <li>Ogni matrice <b>si stampa sopra i colori precedenti</b>. Le matrici chiare sono intagliate ampie, sotto le zone dove andranno i colori scuri. Un colore chiaro stampato sopra uno scuro rovina l’immagine.</li>
    <li>Stampa ogni matrice fino in fondo senza ritentare per ottenere un <b>PERFECT!</b></li>
    <li>Quando scorri una matrice, sulla carta appare un’anteprima leggera del suo colore. Confrontala con quanto già stampato.</li>
    <li>Rispondi in fretta per il <b>bonus velocità</b> (fino a +50). Le risposte giuste di fila fanno salire il <b>bonus combo</b>.</li>
  </ul>
  <h2>Le stampe</h2>
  <p>20 stampe: paesaggi di Katsushika Hokusai e Utagawa Hiroshige, bellezze femminili di Kitagawa Utamaro e Suzuki Harunobu, e attori kabuki di Tōshūsai Sharaku. Arrivano in ordine, da poche matrici a molte. Puoi fermarti quando vuoi e riprendere con «Continua».</p>
  <p class="note">Tutte le stampe sono opere di pubblico dominio (CC0) del Metropolitan Museum of Art, separate in matrici per colore.</p>`,
  },
  artists: { utamaro: 'Kitagawa Utamaro', hiroshige: 'Utagawa Hiroshige', hokusai: 'Katsushika Hokusai', harunobu: 'Suzuki Harunobu', sharaku: 'Tōshūsai Sharaku' },
  series: { fuji: 'Trentasei vedute del monte Fuji', tokaido: 'Le cinquantatré stazioni del Tōkaidō', edo: 'Cento vedute famose di Edo', ten: 'Dieci studi di fisionomie femminili', okubi: 'Ritratti di attori a mezzo busto', falls: 'Viaggio tra le cascate delle province' },
  genres: { bijin: 'Ritratto di bellezza', land: 'Paesaggio', kabuki: 'Ritratto di attore kabuki' },
  works: {
    higasa: 'Donna con parasole', kanbara: 'Kanbara: neve di notte', gaifu: 'Vento del sud, cielo sereno (Fuji rosso)',
    poppin: 'Giovane donna che soffia in un poppin', kajikazawa: 'Kajikazawa nella provincia di Kai', shono: 'Shōno: pioggia battente',
    harunobu: 'Due giovani donne nel vento', fujimigahara: 'Fujimigahara nella provincia di Owari', yodogoro: 'Kawatsura Hōgen e Onisadobō',
    nihonbashi: 'Nihonbashi: veduta mattutina', amida: 'La cascata di Amida nel profondo della strada di Kiso', torinomachi: 'Risaie di Asakusa e la festa di Torinomachi',
    ohashi: 'Acquazzone improvviso sul ponte Shin-Ōhashi e Atake', kanagawa: 'La grande onda di Kanagawa', oniji: 'Ōtani Oniji III nel ruolo di Yakko Edobei',
    sanka: 'Temporale sotto la vetta', sanbijin: 'Tre bellezze del nostro tempo', susaki: 'Fukagawa Susaki e Jūmantsubo',
    katsuragi: 'Nagoya Sanza e la cortigiana Katsuragi', ebizo: 'Ichikawa Ebizō nel ruolo di Takemura Sadanoshin',
  },
};
