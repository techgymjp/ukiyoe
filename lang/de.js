// Deutsch
(window.I18N_LANGS = window.I18N_LANGS || {})['de'] = {
  name: 'Deutsch', locale: 'de-DE',
  ui: {
    appName: 'Ukiyo-e-Drucker',
    bar: '<b>Nr. {n}</b>/{total}<span>{score} Pkt.</span>', barCombo: '×{n}',
    loading: 'Die Druckplatten werden vorbereitet…', loadFail: 'Die Druckplatten konnten nicht geladen werden. Bitte öffne die Seite über einen Webserver.',
    toTitle: 'Menü', stageRole: 'Nr. {n} · ', stageNo: 'Nr. {n}', series: ', {s}', sep: ' · ',
    study: 'Sieh dir die Vorlage genau an. Dieser Druck besteht aus <b>{n} Platten</b>.', startPrint: 'Druck starten',
    pick: 'Platte <b>{k}</b> von {n}: Welche Platte <b>kommt als Nächstes</b>?<br><small>Zuerst die Konturplatte (Umrisse), dann die Farben von hell nach dunkel. Blättere, um jede Platte als Vorschau auf dem Papier zu sehen.</small>',
    prevBlock: 'Vorige Platte', nextBlock: 'Nächste Platte', woodblock: 'Druckstock', printThis: 'Platte drucken',
    rubHint: 'Reibe das Papier <b>gleichmäßig</b> mit dem Baren.', finish: 'Fertig',
    correct: 'Richtig!', speedBonus: 'Tempobonus +{n}', combo: '{n}× Combo!', retries: 'Wiederholungen: {n}',
    perfectHint: 'Drucke jede Platte vollständig für die volle Punktzahl', splendid: 'Prächtig! {score} Pkt.', pts: '{n} Pkt.',
    cleared: 'Nr. {n} geschafft', printed: 'Gedruckt! <b>{score} Pkt.</b>', plusSpeed: ' + Tempobonus <b>{n} Pkt.</b>',
    seeResults: 'Ergebnis', nextPrint: 'Nächster Druck', share: 'Teilen',
    shareClear: 'Ich habe Nr. {n} „{title}“ in Ukiyo-e-Drucker gedruckt! {score} Pkt. (gesamt {total})',
    wrongOrder: 'Falsche Reihenfolge!',
    keyFirst: 'Drucke zuerst die <b>Konturplatte (Umrisse)</b>. Sie zeigt, wohin die Farben gehören.',
    lightToDark: 'In dieser Reihenfolge überdeckt eine spätere Farbe eine dunklere, und das Bild wird falsch. Drucke die Farben <b>von hell nach dunkel</b>.',
    correctOrder: 'Die richtige Reihenfolge:', nth: '{n}.', retryPrint: 'Druck wiederholen',
    shareOver: 'Ich habe in Ukiyo-e-Drucker Nr. {n} „{title}“ erreicht! Punkte: {total}',
    rewardUndo: 'Werbung ansehen & rückgängig', left: 'Noch {n}', retryToast: 'Neuer Versuch ({n})',
    master: 'DRUCKMEISTER', allDoneSub: 'Alle {n} Drucke fertig  Gesamt {total}', allCleared: 'Alles geschafft', allDone: 'Alle {n} Drucke fertig',
    totalScore: 'Gesamtpunktzahl: <b>{n}</b>.', newHigh: 'Neuer Rekord!', highScore: 'Rekord: {n}.',
    playAgain: 'Neues Spiel', viewGallery: 'Galerie', shareAll: 'Ich habe alle {n} Meisterwerke in Ukiyo-e-Drucker gedruckt! Gesamt {total}',
    model: 'Vorlage', timeUp: 'Zeit um (kein Bonus)', paperSoFar: 'Bisheriger Druck ({n}) + diese Platte', blankPaper: 'Leeres Papier + diese Platte',
    rubToPrint: 'Reibe das Papier zum Drucken', printedPct: 'Gedruckt: {n} %',
    del: 'Löschen', emptyGallery: 'Noch keine Drucke. Deine fertigen Drucke werden hier ausgestellt.', removeConfirm: 'Diesen Druck aus der Galerie entfernen?',
    notPrinted: 'Noch nicht gedruckt', zukanMeta: '{nb} Platten · Rekord {best} · {count}× gespielt',
    continue: 'Weiter (Nr. {n})', hiscore: 'Rekord {n}',
    credit: 'Original: {artist}, „{title}“. The Metropolitan Museum of Art (gemeinfrei / CC0)',
  },
  html: {
    lead: '<b>Ukiyo-e-Drucker</b><br>Sieh dir die Vorlage an und finde <b>die Reihenfolge der Druckplatten</b>.',
    start: 'Start', howto: 'Anleitung', zukan: 'Sammlung', gallery: 'Galerie', sound: 'Ton', title: 'Menü',
    foot: 'Alle Drucke sind gemeinfreie Werke (CC0) aus dem Metropolitan Museum of Art, nach Farben in Platten zerlegt.',
    privacy: 'Datenschutz', adPrivacy: 'Werbeeinstellungen', back: 'Zum Menü',
    zukanNote: 'Jeder fertige Druck erscheint hier.', pause: 'Pause', resume: 'Weiter', playStore: 'Android-App (Google Play)',
    howtoBody: `
  <h1>Anleitung</h1>
  <p class="lead">Ein Ukiyo-e-Farbholzschnitt entsteht, indem man Farbe für Farbe von vielen geschnitzten Holzplatten druckt.<br>Sieh dir die Vorlage an, finde <b>die Reihenfolge der Platten</b> und drucke das Bild selbst.</p>
  <ol class="howto-steps">
    <li><span>1</span><div><strong>Vorlage ansehen</strong>Zuerst siehst du den fertigen Druck. Achte darauf, aus wie vielen Platten er besteht.</div></li>
    <li><span>2</span><div><strong>Platte wählen</strong>Die geschnitzten Platten werden einzeln gezeigt. Blättere mit ◀ ▶ oder wische und tippe auf „Platte drucken“, um die nächste zu wählen.</div></li>
    <li><span>3</span><div><strong>Selbst drucken</strong>Reibe das Papier gleichmäßig mit dem Baren, um die Farbe der Platte zu übertragen.</div></li>
    <li><span>4</span><div><strong>Fertig</strong>Druckst du eine Platte in der falschen Reihenfolge, ist das Spiel <b>vorbei</b>. Druckst du alle Platten richtig, geht es zum nächsten Bild.</div></li>
  </ol>
  <h2>Tipps zur Reihenfolge</h2>
  <ul class="howto-tips">
    <li>Drucke zuerst die <b>Konturplatte (Omohan)</b>. Sie trägt die schwarzen Umrisse und zeigt, wohin jede Farbe gehört.</li>
    <li>Dann folgen die <b>Farbplatten</b> <b>von hellen zu dunklen Farben</b>. Beginne mit blassen Tönen und großen Flächen wie Himmel oder Haut; dunkle Farben und kleine Details kommen später.</li>
    <li>Jede Platte <b>druckt über die Farben davor</b>. Helle Platten sind großflächig geschnitzt, auch unter den Stellen für dunklere Farben. Eine helle Farbe über einer dunklen verdirbt das Bild.</li>
    <li>Drucke jede Platte vollständig und ohne Wiederholung für ein <b>PERFECT!</b>.</li>
    <li>Beim Blättern erscheint eine blasse Vorschau der Farbe auf dem Papier. Vergleiche sie mit dem bisherigen Druck.</li>
    <li>Antworte schnell für einen <b>Tempobonus</b> (bis +50). Richtige Antworten in Folge erhöhen den <b>Combo-Bonus</b>.</li>
  </ul>
  <h2>Die Bilder</h2>
  <p>20 Drucke: Landschaften von Katsushika Hokusai und Utagawa Hiroshige, Schönheiten von Kitagawa Utamaro und Suzuki Harunobu und Kabuki-Schauspieler von Tōshūsai Sharaku. Sie kommen der Reihe nach, von wenigen Platten zu vielen. Du kannst jederzeit aufhören und mit „Weiter“ fortsetzen.</p>
  <p class="note">Alle Drucke sind gemeinfreie Werke (CC0) aus dem Metropolitan Museum of Art, nach Farben in Platten zerlegt.</p>`,
  },
  artists: { utamaro: 'Kitagawa Utamaro', hiroshige: 'Utagawa Hiroshige', hokusai: 'Katsushika Hokusai', harunobu: 'Suzuki Harunobu', sharaku: 'Tōshūsai Sharaku' },
  series: { fuji: '36 Ansichten des Berges Fuji', tokaido: 'Die 53 Stationen des Tōkaidō', edo: 'Hundert berühmte Ansichten von Edo', ten: 'Zehn Studien weiblicher Physiognomie', okubi: 'Schauspielerporträts (Ōkubi-e)', falls: 'Rundreise zu den Wasserfällen der Provinzen' },
  genres: { bijin: 'Schönheitenbild', land: 'Landschaft', kabuki: 'Kabuki-Schauspieler' },
  works: {
    higasa: 'Frau mit Sonnenschirm', kanbara: 'Kambara: Schnee in der Nacht', gaifu: 'Südwind bei klarem Himmel (Roter Fuji)',
    poppin: 'Junge Frau, die in eine Poppin bläst', kajikazawa: 'Kajikazawa in der Provinz Kai', shono: 'Shōno: Peitschender Regen',
    harunobu: 'Zwei junge Frauen im Wind', fujimigahara: 'Fujimigahara in der Provinz Owari', yodogoro: 'Kawatsura Hōgen und Onisadobō',
    nihonbashi: 'Nihonbashi: Morgenansicht', amida: 'Der Amida-Wasserfall am fernen Ende der Kiso-Straße', torinomachi: 'Reisfelder von Asakusa und das Torinomachi-Fest',
    ohashi: 'Plötzlicher Regen über der Shin-Ōhashi-Brücke bei Atake', kanagawa: 'Die große Welle vor Kanagawa', oniji: 'Ōtani Oniji III. als Yakko Edobei',
    sanka: 'Gewitter unterhalb des Gipfels', sanbijin: 'Drei Schönheiten der Gegenwart', susaki: 'Fukagawa Susaki und Jūmantsubo',
    katsuragi: 'Nagoya Sanza und die Kurtisane Katsuragi', ebizo: 'Ichikawa Ebizō als Takemura Sadanoshin',
  },
};
