export const EXERCICES = {
  ex1: {
    nom: "Tirage assis",
    zone: "Milieu du dos",
    bienfait: "Pour se tenir droit",
    series: 2,
    reps: 10,
    poignees: true,
    effort: "Tirez",
    retour: "Revenez",
    montage: [
      "Glissez les deux poignées sur l’élastique.",
      "Jambes allongées, un peu pliées. Passez l’élastique sous les deux semelles.",
      "Une poignée dans chaque main. Le reste de la boucle pend entre les mains."
    ],
    geste: [
      "Dos droit, tirez les coudes vers l’arrière, près du corps.",
      "Serrez les omoplates une seconde.",
      "Revenez lentement, sans vous pencher."
    ],
    erreur: "Dos rond, épaules remontées vers les oreilles.",
    sans: "Sans poignées : prenez l’élastique à pleine main, un tour autour de chaque paume.",
    astuce: "Pour qu’il ne glisse pas, faites un tour complet autour des chaussures."
  },
  ex2: {
    nom: "Poussée avant",
    zone: "Poitrine et bras",
    bienfait: "Pour se relever d’un fauteuil",
    series: 2,
    reps: 10,
    poignees: true,
    effort: "Poussez",
    retour: "Revenez",
    montage: [
      "Glissez les deux poignées sur l’élastique.",
      "Passez l’élastique dans votre dos, sous les aisselles, entre vous et le dossier.",
      "Une poignée dans chaque main, à hauteur de poitrine."
    ],
    geste: [
      "Dos collé au dossier, poussez droit devant vous.",
      "Gardez les coudes légèrement pliés à la fin.",
      "Revenez lentement jusqu’à la poitrine."
    ],
    erreur: "Buste qui part en avant, dos décollé du dossier.",
    sans: "Sans poignées : tenez l’élastique dans vos poings, paumes face à face.",
    astuce: "L’élastique passe dans votre dos, jamais autour du dossier."
  },
  ex3: {
    nom: "Flexion des bras",
    zone: "Biceps",
    bienfait: "Pour porter les courses",
    series: 2,
    reps: 10,
    poignees: true,
    effort: "Montez",
    retour: "Descendez",
    montage: [
      "Glissez les deux poignées sur l’élastique.",
      "Passez un seul brin sous les deux chaussures, pieds à plat.",
      "Une poignée dans chaque main. L’autre brin pend entre les mains."
    ],
    geste: [
      "Coudes collés au corps, montez les mains vers les épaules.",
      "Le dos reste contre le dossier.",
      "Redescendez lentement."
    ],
    erreur: "Coudes qui s’écartent, buste qui part en arrière.",
    sans: "Sans poignées : prenez l’élastique dans vos mains, paumes vers le haut.",
    astuce: "Trop dur ? Rapprochez les deux pieds pour détendre l’élastique."
  },
  ex4: {
    nom: "Ouverture des bras",
    zone: "Épaules et haut du dos",
    bienfait: "Pour ouvrir la poitrine",
    series: 2,
    reps: 8,
    poignees: false,
    effort: "Ouvrez",
    retour: "Refermez",
    montage: [
      "Pas de poignées pour cet exercice.",
      "Tenez un seul brin devant vous, mains écartées de la largeur des épaules.",
      "Le reste de la boucle pend sous vos mains."
    ],
    geste: [
      "Bras devant vous, écartez les mains sur les côtés.",
      "Les épaules restent basses.",
      "Refermez lentement."
    ],
    erreur: "Bras trop hauts, épaules remontées.",
    astuce: "Trop dur ? Écartez un peu plus les mains au départ."
  },
  ex5: {
    nom: "Presse de jambe",
    zone: "Cuisses",
    bienfait: "Pour les escaliers et la marche",
    series: 2,
    reps: 10,
    poignees: true,
    cotes: true,
    effort: "Poussez",
    retour: "Pliez",
    montage: [
      "Glissez les deux poignées sur l’élastique.",
      "Faites un tour complet autour de la chaussure, sous le milieu du pied.",
      "Gardez les deux mains fixes, contre vos hanches."
    ],
    geste: [
      "Poussez le talon vers l’avant, assez bas.",
      "Gardez le genou un peu plié à la fin.",
      "Repliez lentement la jambe."
    ],
    erreur: "Dos rond, décollé du dossier, tête en avant.",
    sans: "Sans poignées : enroulez l’élastique une fois autour de chaque main.",
    astuce: "Vérifiez le tour autour de la chaussure avant de pousser."
  },
  ex6: {
    nom: "Ouverture des genoux",
    zone: "Hanches et fessiers",
    bienfait: "Pour l’équilibre",
    series: 2,
    reps: 12,
    poignees: false,
    effort: "Ouvrez",
    retour: "Refermez",
    montage: [
      "Pas de poignées pour cet exercice.",
      "Passez l’élastique à plat sous les deux cuisses, juste au-dessus des genoux.",
      "Croisez-le sur le dessus et tenez une boucle dans chaque main."
    ],
    geste: [
      "Pieds à plat, écartez les genoux vers l’extérieur.",
      "Les mains restent posées sur les cuisses.",
      "Refermez lentement."
    ],
    erreur: "Buste penché en avant, tête basse, visage crispé.",
    astuce: "Les pieds ne bougent pas, seuls les genoux s’ouvrent."
  },
  // Pour aller plus loin : au sol. bas = on descend d'abord (3 s), puis on pousse (2 s).
  ex7: {
    nom: "Pompes avec élastique",
    zone: "Poitrine, bras et gainage",
    bienfait: "Pour garder de la force dans le haut du corps",
    series: 2,
    reps: 5,
    poignees: false,
    plus: true,
    bas: true,
    effort: "Poussez",
    retour: "Descendez",
    montage: [
      "Pas de poignées pour cet exercice.",
      "À genoux, passez l’élastique dans votre dos, à plat sur les omoplates.",
      "Glissez une main dans chaque bout de la boucle, puis posez les mains au sol, sous les épaules.",
      "L’élastique est coincé sous vos paumes. Tendez les jambes, sur la pointe des pieds."
    ],
    geste: [
      "Corps droit des épaules aux talons, ventre serré.",
      "Descendez lentement, coudes pas trop écartés.",
      "Poussez en soufflant, sans bloquer les coudes."
    ],
    bon: "Corps droit, ventre serré.",
    erreur: "Bassin qui tombe, dos creusé, tête basse.",
    astuce: "L’élastique reste sur les omoplates, jamais sur le cou. Trop dur ? Finissez la série sur les genoux."
  },
  ex8: {
    nom: "Pompes sur les genoux",
    zone: "Poitrine et bras",
    bienfait: "Pour apprendre le geste ou finir une série",
    series: 2,
    reps: 8,
    poignees: false,
    plus: true,
    bas: true,
    effort: "Poussez",
    retour: "Descendez",
    montage: [
      "Pas de poignées pour cet exercice.",
      "À genoux, passez l’élastique dans votre dos, à plat sur les omoplates.",
      "Glissez une main dans chaque bout de la boucle, puis posez les mains au sol, sous les épaules.",
      "L’élastique est coincé sous vos paumes. Avancez les mains, le corps droit jusqu’aux genoux."
    ],
    geste: [
      "Corps droit des épaules aux genoux, ventre serré.",
      "Descendez lentement, la poitrine vers le sol.",
      "Poussez en soufflant, sans bloquer les coudes."
    ],
    bon: "Corps droit jusqu’aux genoux.",
    erreur: "Fesses en l’air, dos rond, tête basse.",
    astuce: "Mettez un tapis ou une serviette pliée sous les genoux."
  }
};
export const ECHAUFFEMENT = [
  { id: "e1", nom: "Ouvertures de bras", duree: 45, consigne: "Debout, ouvrez grand les bras, puis ramenez-les. Prenez de l’ampleur." },
  { id: "e2", nom: "Montées de genoux", duree: 60, consigne: "Montez un genou, puis l’autre, en rythme. Balancez les bras comme en courant." },
  { id: "e3", nom: "Assis-debout", duree: 45, consigne: "Bras croisés, levez-vous d’un élan, puis rasseyez-vous en contrôlant la descente." }
];
export const PROGRAMMES = {
  complet: {
    nom: "Complet",
    resume: "2 séances par semaine",
    jours: { 2: ["ex5", "ex6", "ex1", "ex2", "ex3", "ex4"], 5: ["ex5", "ex6", "ex1", "ex2", "ex3", "ex4"] }
  },
  doux: {
    nom: "Séances courtes",
    resume: "3 petites séances par semaine",
    jours: { 1: ["ex1", "ex2"], 3: ["ex5", "ex6"], 5: ["ex3", "ex4"] }
  }
};
export const TEMPOS = {
  doux: { nom: "Doux", w: 20, r: 40, n: 3 },
  moyen: { nom: "Moyen", w: 30, r: 30, n: 3 },
  tabata: { nom: "Tabata", w: 20, r: 10, n: 8, max: 4 }
};
export const REPOS = 60;
export const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
