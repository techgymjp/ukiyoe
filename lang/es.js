// Español (Latinoamérica)
(window.I18N_LANGS = window.I18N_LANGS || {})['es'] = {
  name: 'Español', locale: 'es-419',
  ui: {
    appName: 'Impresor de Ukiyo-e',
    bar: '<b>N.º{n}</b>/{total}<span>{score} pts</span>', barCombo: '×{n}',
    loading: 'Preparando las planchas…', loadFail: 'No se pudieron cargar las planchas. Abre esta página desde un servidor web.',
    toTitle: 'Inicio', stageRole: 'N.º {n} · ', stageNo: 'N.º {n}', series: ', {s}', sep: ' · ',
    study: 'Observa el modelo. Esta estampa se hizo con <b>{n} planchas</b>.', startPrint: 'Empezar a imprimir',
    pick: 'Plancha <b>{k}</b> de {n}: ¿cuál <b>va ahora</b>?<br><small>Primero la plancha de contornos; luego los colores, de claro a oscuro. Desliza para ver cada plancha sobre el papel.</small>',
    prevBlock: 'Plancha anterior', nextBlock: 'Plancha siguiente', woodblock: 'Plancha de madera', printThis: 'Imprimir esta plancha',
    rubHint: 'Frota el papel con el baren de forma <b>pareja</b>.', finish: 'Terminar',
    correct: '¡Correcto!', speedBonus: 'Bono de rapidez +{n}', combo: '¡Combo ×{n}!', retries: 'Reintentos: {n}',
    perfectHint: 'Imprime cada plancha por completo para un puntaje perfecto', splendid: '¡Espléndido! {score} pts', pts: '{n} pts',
    cleared: 'N.º {n} superada', printed: '¡Impresa! <b>{score} pts</b>', plusSpeed: ' + bono de rapidez <b>{n} pts</b>',
    seeResults: 'Ver resultados', nextPrint: 'Siguiente estampa', share: 'Compartir',
    shareClear: '¡Imprimí la N.º {n} «{title}» en Impresor de Ukiyo-e! {score} pts (total {total})',
    wrongOrder: '¡Orden de planchas incorrecto!',
    keyFirst: 'Imprime primero la <b>plancha de contornos</b>: marca dónde va cada color.',
    lightToDark: 'Con este orden, un color posterior cubre uno más oscuro y la imagen sale mal. Imprime los colores <b>de claro a oscuro</b>.',
    correctOrder: 'El orden correcto:', nth: '#{n}', retryPrint: 'Repetir esta estampa',
    shareOver: '¡Llegué a la N.º {n} «{title}» en Impresor de Ukiyo-e! Puntaje {total}',
    rewardUndo: 'Ver un anuncio para deshacer', left: 'Quedan {n}', retryToast: 'Reintento ({n})',
    master: 'MAESTRO IMPRESOR', allDoneSub: 'Las {n} estampas listas  Total {total}', allCleared: 'Todo superado', allDone: 'Las {n} estampas listas',
    totalScore: 'Puntaje total: <b>{n}</b>.', newHigh: '¡Nuevo récord!', highScore: 'Récord: {n}.',
    playAgain: 'Jugar de nuevo', viewGallery: 'Galería', shareAll: '¡Imprimí las {n} obras maestras en Impresor de Ukiyo-e! Total {total}',
    model: 'Modelo', timeUp: 'Se acabó el tiempo (sin bono)', paperSoFar: 'Papel actual ({n}) + esta plancha', blankPaper: 'Papel en blanco + esta plancha',
    rubToPrint: 'Frota el papel para imprimir', printedPct: 'Impreso {n} %',
    del: 'Eliminar', emptyGallery: 'Aún no hay estampas. Tus impresiones terminadas se exhibirán aquí.', removeConfirm: '¿Quitar esta estampa de la galería?',
    notPrinted: 'Aún sin imprimir', zukanMeta: '{nb} planchas · récord {best} · jugada {count}',
    continue: 'Continuar (N.º {n})', hiscore: 'Récord {n}',
    credit: 'Original: {artist}, «{title}». The Metropolitan Museum of Art (dominio público / CC0)',
  },
  html: {
    lead: '<b>Impresor de Ukiyo-e</b><br>Observa el modelo y descubre <b>en qué orden imprimir las planchas</b>.',
    start: 'Jugar', howto: 'Cómo jugar', zukan: 'Colección', gallery: 'Galería', sound: 'Efectos', title: 'Inicio',
    foot: 'Todas las estampas son obras de dominio público (CC0) de The Metropolitan Museum of Art, separadas en planchas por color.',
    privacy: 'Política de privacidad', adPrivacy: 'Ajustes de anuncios', back: 'Volver al inicio',
    zukanNote: 'Aquí aparece cada estampa que termines.', pause: 'En pausa', resume: 'Seguir', playStore: 'App para Android (Google Play)',
    howtoBody: `
  <h1>Cómo jugar</h1>
  <p class="lead">Una estampa ukiyo-e se imprime color por color, con muchas planchas de madera talladas.<br>Observa la estampa modelo, descubre <b>el orden de las planchas</b> e imprímela con tus propias manos.</p>
  <ol class="howto-steps">
    <li><span>1</span><div><strong>Observa el modelo</strong>Primero se muestra la estampa terminada. Fíjate en cuántas planchas la componen.</div></li>
    <li><span>2</span><div><strong>Elige una plancha</strong>Las planchas talladas se muestran de una en una. Pasa con ◀ ▶ o deslizando, y toca «Imprimir esta plancha» para elegir la siguiente.</div></li>
    <li><span>3</span><div><strong>Imprímela a mano</strong>Frota el papel de forma pareja con el baren para transferir el color de la plancha.</div></li>
    <li><span>4</span><div><strong>Terminada</strong>Si imprimes una plancha en el orden equivocado, es <b>fin del juego</b>. Imprime todas correctamente para pasar a la siguiente estampa.</div></li>
  </ol>
  <h2>Consejos sobre el orden</h2>
  <ul class="howto-tips">
    <li>Imprime primero la <b>plancha de contornos (omohan)</b>. Lleva las líneas negras y marca dónde va cada color.</li>
    <li>Después imprime las <b>planchas de color</b> <b>de los colores claros a los oscuros</b>. Empieza por los tonos pálidos y las zonas grandes, como el cielo o la piel; los colores oscuros y los detalles pequeños van al final.</li>
    <li>Cada plancha <b>se imprime sobre los colores anteriores</b>. Las planchas claras se tallan amplias, por debajo de las zonas donde irán los colores oscuros. Un color claro impreso sobre uno oscuro arruina la imagen.</li>
    <li>Imprime cada plancha hasta el final sin reintentos para lograr un <b>PERFECT!</b></li>
    <li>Al pasar una plancha, aparece una vista previa tenue de su color sobre el papel. Compárala con lo que llevas impreso.</li>
    <li>Responde rápido para ganar un <b>bono de rapidez</b> (hasta +50). Los aciertos seguidos aumentan el <b>bono de combo</b>.</li>
  </ul>
  <h2>Las estampas</h2>
  <p>20 estampas: paisajes de Katsushika Hokusai y Utagawa Hiroshige, bellezas de Kitagawa Utamaro y Suzuki Harunobu, y actores de kabuki de Tōshūsai Sharaku. Aparecen en orden, de pocas planchas a muchas. Puedes parar cuando quieras y retomar con «Continuar».</p>
  <p class="note">Todas las estampas son obras de dominio público (CC0) de The Metropolitan Museum of Art, separadas en planchas por color.</p>`,
  },
  artists: { utamaro: 'Kitagawa Utamaro', hiroshige: 'Utagawa Hiroshige', hokusai: 'Katsushika Hokusai', harunobu: 'Suzuki Harunobu', sharaku: 'Tōshūsai Sharaku' },
  series: { fuji: 'Treinta y seis vistas del monte Fuji', tokaido: 'Las cincuenta y tres estaciones del Tōkaidō', edo: 'Cien famosas vistas de Edo', ten: 'Diez tipos de fisonomía femenina', okubi: 'Retratos de actores en primer plano', falls: 'Recorrido por las cascadas de varias provincias' },
  genres: { bijin: 'Retrato de belleza', land: 'Paisaje', kabuki: 'Retrato de actor de kabuki' },
  works: {
    higasa: 'Mujer con sombrilla', kanbara: 'Kanbara: nieve de noche', gaifu: 'Viento del sur, cielo despejado (Fuji rojo)',
    poppin: 'Joven soplando una poppin', kajikazawa: 'Kajikazawa en la provincia de Kai', shono: 'Shōno: lluvia torrencial',
    harunobu: 'Dos jóvenes en el viento', fujimigahara: 'Fujimigahara en la provincia de Owari', yodogoro: 'Kawatsura Hōgen y Onisadobō',
    nihonbashi: 'Nihonbashi: vista matinal', amida: 'La cascada de Amida en lo más profundo del camino de Kiso', torinomachi: 'Arrozales de Asakusa y la feria de Torinomachi',
    ohashi: 'Aguacero repentino sobre el puente Shin-Ōhashi y Atake', kanagawa: 'La gran ola de Kanagawa', oniji: 'Ōtani Oniji III como Yakko Edobei',
    sanka: 'Tormenta bajo la cumbre', sanbijin: 'Tres bellezas de nuestro tiempo', susaki: 'Fukagawa Susaki y Jūmantsubo',
    katsuragi: 'Nagoya Sanza y la cortesana Katsuragi', ebizo: 'Ichikawa Ebizō como Takemura Sadanoshin',
  },
};
