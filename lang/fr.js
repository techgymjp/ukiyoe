// Français
(window.I18N_LANGS = window.I18N_LANGS || {})['fr'] = {
  name: 'Français', locale: 'fr-FR',
  ui: {
    appName: 'Imprimeur d’ukiyo-e',
    bar: '<b>N° {n}</b>/{total}<span>{score} pts</span>', barCombo: '×{n}',
    loading: 'Préparation des planches…', loadFail: 'Impossible de charger les planches. Ouvrez cette page depuis un serveur web.',
    toTitle: 'Accueil', stageRole: 'N° {n} · ', stageNo: 'N° {n}', series: ', {s}', sep: ' · ',
    study: 'Observez bien le modèle. Cette estampe compte <b>{n} planches</b>.', startPrint: 'Commencer',
    pick: 'Planche <b>{k}</b> sur {n} : laquelle <b>vient ensuite</b> ?<br><small>La planche de trait (contours) d’abord, puis les couleurs du clair au foncé. Faites défiler pour voir chaque planche en aperçu sur le papier.</small>',
    prevBlock: 'Planche précédente', nextBlock: 'Planche suivante', woodblock: 'Planche', printThis: 'Imprimer celle-ci',
    rubHint: 'Frottez le papier <b>uniformément</b> avec le baren.', finish: 'Terminer',
    correct: 'Bravo !', speedBonus: 'Bonus de vitesse +{n}', combo: 'Combo ×{n} !', retries: 'Reprises : {n}',
    perfectHint: 'Imprimez chaque planche jusqu’au bout pour un score parfait', splendid: 'Superbe ! {score} pts', pts: '{n} pts',
    cleared: 'N° {n} réussi', printed: 'Imprimé ! <b>{score} pts</b>', plusSpeed: ' + bonus de vitesse <b>{n} pts</b>',
    seeResults: 'Résultats', nextPrint: 'Estampe suivante', share: 'Partager',
    shareClear: 'J’ai imprimé le n° {n} « {title} » dans Imprimeur d’ukiyo-e ! {score} pts (total {total})',
    wrongOrder: 'Mauvais ordre !',
    keyFirst: 'Imprimez d’abord la <b>planche de trait (contours)</b> : elle indique où placer les couleurs.',
    lightToDark: 'Dans cet ordre, une couleur imprimée plus tard recouvre une couleur plus foncée et l’image est ratée. Imprimez les couleurs <b>du clair au foncé</b>.',
    correctOrder: 'Le bon ordre :', nth: '{n}e', retryPrint: 'Refaire cette estampe',
    shareOver: 'J’ai atteint le n° {n} « {title} » dans Imprimeur d’ukiyo-e ! Score {total}',
    rewardUndo: 'Voir une pub pour annuler', left: 'Encore {n}', retryToast: 'Reprise ({n})',
    master: 'MAÎTRE IMPRIMEUR', allDoneSub: 'Les {n} estampes terminées  Total {total}', allCleared: 'Tout réussi', allDone: 'Les {n} estampes terminées',
    totalScore: 'Score total : <b>{n}</b>.', newHigh: 'Nouveau record !', highScore: 'Record : {n}.',
    playAgain: 'Rejouer', viewGallery: 'Galerie', shareAll: 'J’ai imprimé les {n} chefs-d’œuvre dans Imprimeur d’ukiyo-e ! Total {total}',
    model: 'Modèle', timeUp: 'Temps écoulé (pas de bonus)', paperSoFar: 'Papier actuel ({n}) + cette planche', blankPaper: 'Papier vierge + cette planche',
    rubToPrint: 'Frottez le papier pour imprimer', printedPct: 'Imprimé à {n} %',
    del: 'Supprimer', emptyGallery: 'Aucune estampe pour l’instant. Vos estampes terminées seront exposées ici.', removeConfirm: 'Retirer cette estampe de la galerie ?',
    notPrinted: 'Pas encore imprimée', zukanMeta: '{nb} planches · record {best} · {count} parties',
    continue: 'Continuer (n° {n})', hiscore: 'Record {n}',
    credit: 'Original : {artist}, « {title} ». The Metropolitan Museum of Art (domaine public / CC0)',
  },
  html: {
    lead: '<b>Imprimeur d’ukiyo-e</b><br>Observez le modèle et trouvez <b>l’ordre d’impression des planches</b>.',
    start: 'Jouer', howto: 'Règles', zukan: 'Collection', gallery: 'Galerie', sound: 'Son', title: 'Accueil',
    foot: 'Toutes les estampes sont des œuvres du domaine public (CC0) du Metropolitan Museum of Art, séparées en planches par couleur.',
    privacy: 'Confidentialité', adPrivacy: 'Publicité', back: 'Accueil',
    zukanNote: 'Chaque estampe terminée apparaît ici.', pause: 'Pause', resume: 'Reprendre', playStore: 'Appli Android (Google Play)',
    howtoBody: `
  <h1>Règles du jeu</h1>
  <p class="lead">Une estampe ukiyo-e s’imprime couleur par couleur, à partir de nombreuses planches de bois gravées.<br>Observez le modèle, trouvez <b>l’ordre des planches</b> et imprimez-la vous-même.</p>
  <ol class="howto-steps">
    <li><span>1</span><div><strong>Observez le modèle</strong>L’estampe terminée s’affiche d’abord. Regardez de combien de planches elle se compose.</div></li>
    <li><span>2</span><div><strong>Choisissez une planche</strong>Les planches gravées s’affichent une par une. Faites-les défiler avec ◀ ▶ ou d’un glissement, puis touchez « Imprimer celle-ci » pour choisir la suivante.</div></li>
    <li><span>3</span><div><strong>Imprimez vous-même</strong>Frottez le papier uniformément avec le baren pour transférer la couleur de la planche.</div></li>
    <li><span>4</span><div><strong>Terminé</strong>Une planche imprimée dans le mauvais ordre, et c’est <b>perdu</b>. Imprimez toutes les planches correctement pour passer à l’estampe suivante.</div></li>
  </ol>
  <h2>Conseils sur l’ordre</h2>
  <ul class="howto-tips">
    <li>Imprimez d’abord la <b>planche de trait (omohan)</b>. Elle porte les contours noirs et indique où va chaque couleur.</li>
    <li>Imprimez ensuite les <b>planches de couleur</b> <b>des couleurs claires aux couleurs foncées</b>. Commencez par les tons pâles et les grandes surfaces comme le ciel ou la peau ; les couleurs sombres et les petits détails viennent après.</li>
    <li>Chaque planche <b>s’imprime par-dessus les couleurs précédentes</b>. Les planches claires sont gravées larges, sous les zones où iront les couleurs foncées. Une couleur claire imprimée sur une foncée gâche l’image.</li>
    <li>Imprimez chaque planche jusqu’au bout, sans reprise, pour un <b>PERFECT!</b>.</li>
    <li>Quand vous faites défiler une planche, un léger aperçu de sa couleur apparaît sur le papier. Comparez-le au papier actuel.</li>
    <li>Répondez vite pour un <b>bonus de vitesse</b> (jusqu’à +50). Les bonnes réponses à la suite augmentent le <b>bonus de combo</b>.</li>
  </ul>
  <h2>Les estampes</h2>
  <p>20 estampes : paysages de Katsushika Hokusai et d’Utagawa Hiroshige, beautés de Kitagawa Utamaro et de Suzuki Harunobu, acteurs de kabuki de Tōshūsai Sharaku. Elles se suivent des moins nombreuses en planches aux plus nombreuses. Vous pouvez arrêter à tout moment et reprendre avec « Continuer ».</p>
  <p class="note">Toutes les estampes sont des œuvres du domaine public (CC0) du Metropolitan Museum of Art, séparées en planches par couleur.</p>`,
  },
  artists: { utamaro: 'Kitagawa Utamaro', hiroshige: 'Utagawa Hiroshige', hokusai: 'Katsushika Hokusai', harunobu: 'Suzuki Harunobu', sharaku: 'Tōshūsai Sharaku' },
  series: { fuji: 'Trente-six vues du mont Fuji', tokaido: 'Les Cinquante-trois Relais du Tōkaidō', edo: 'Cent vues célèbres d’Edo', ten: 'Dix études de physionomie féminine', okubi: 'Portraits d’acteurs en buste (ōkubi-e)', falls: 'Voyage aux cascades des provinces' },
  genres: { bijin: 'Portrait de beauté', land: 'Paysage', kabuki: 'Acteur de kabuki' },
  works: {
    higasa: 'Femme à l’ombrelle', kanbara: 'Kanbara : neige de nuit', gaifu: 'Vent du sud, ciel clair (Le Fuji rouge)',
    poppin: 'Jeune femme soufflant dans une poppin', kajikazawa: 'Kajikazawa dans la province de Kai', shono: 'Shōno : averse',
    harunobu: 'Deux jeunes femmes dans le vent', fujimigahara: 'Fujimigahara dans la province d’Owari', yodogoro: 'Kawatsura Hōgen et Onisadobō',
    nihonbashi: 'Nihonbashi : vue du matin', amida: 'La cascade d’Amida au bout de la route de Kiso', torinomachi: 'Rizières d’Asakusa et fête de Torinomachi',
    ohashi: 'Averse soudaine sur le pont Shin-Ōhashi à Atake', kanagawa: 'La Grande Vague de Kanagawa', oniji: 'Ōtani Oniji III dans le rôle de Yakko Edobei',
    sanka: 'Orage sous le sommet', sanbijin: 'Trois beautés de notre temps', susaki: 'Fukagawa Susaki et Jūmantsubo',
    katsuragi: 'Nagoya Sanza et la courtisane Katsuragi', ebizo: 'Ichikawa Ebizō dans le rôle de Takemura Sadanoshin',
  },
};
