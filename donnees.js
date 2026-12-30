export const EXERCICES = {
  ex1: {
    nom: "Tirage assis",
    zone: "Milieu du dos",
    bienfait: "Pour un dos fort et droit",
    poignees: true,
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
    bienfait: "Pour pousser plus fort",
    poignees: true,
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
    bienfait: "Pour des bras plus forts",
    poignees: true,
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
    poignees: false,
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
    bienfait: "Pour des cuisses solides",
    poignees: true,
    cotes: true,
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
    bienfait: "Pour des hanches stables",
    poignees: false,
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
  // Debout.
  ex9: {
    nom: "Squat",
    zone: "Cuisses et fessiers",
    bienfait: "Pour des jambes puissantes",
    poignees: true,
    lieu: "debout",
    montage: [
      "Glissez les deux poignées sur l’élastique.",
      "Debout, passez un seul brin sous les deux chaussures, pieds écartés de la largeur des épaules.",
      "Une poignée devant chaque épaule, coudes pliés. L’autre brin reste devant la poitrine."
    ],
    geste: [
      "Descendez les hanches vers l’arrière, comme pour vous asseoir.",
      "Talons au sol, genoux dans l’axe des pieds.",
      "Remontez en poussant dans les talons."
    ],
    bon: "Dos droit, talons au sol.",
    erreur: "Genoux qui rentrent, dos rond, tête basse.",
    sans: "Sans poignées : tenez l’élastique dans vos poings, devant les épaules.",
    astuce: "L’élastique passe bien au milieu des semelles, pour ne pas s’échapper."
  },
  ex10: {
    nom: "Soulevé de terre",
    zone: "Dos, fessiers et cuisses",
    bienfait: "Pour soulever lourd en gardant le dos droit",
    poignees: true,
    lieu: "debout",
    montage: [
      "Glissez les deux poignées sur l’élastique.",
      "Debout, passez un seul brin sous les deux chaussures, pieds écartés de la largeur du bassin.",
      "Une poignée dans chaque main, bras tendus. L’autre brin pend entre les mains."
    ],
    geste: [
      "Penchez-vous en poussant les hanches en arrière, dos bien plat.",
      "Redressez-vous en serrant les fessiers.",
      "Les bras restent tendus, les poignées près des jambes."
    ],
    bon: "Dos plat, hanches en arrière.",
    erreur: "Dos rond, jambes raides, tête basse.",
    sans: "Sans poignées : prenez l’élastique à pleine main, un tour autour de chaque paume.",
    astuce: "Trop facile ? Écartez un peu plus les pieds pour tendre l’élastique."
  },
  ex11: {
    nom: "Tirage buste penché",
    zone: "Haut du dos et bras",
    bienfait: "Pour un dos solide",
    poignees: true,
    lieu: "debout",
    montage: [
      "Glissez les deux poignées sur l’élastique.",
      "Debout, passez un seul brin sous les deux chaussures, pieds écartés de la largeur du bassin.",
      "Une poignée dans chaque main. Pliez les genoux et penchez le buste, dos plat, bras tendus vers le bas."
    ],
    geste: [
      "Tirez les coudes vers l’arrière, le long du corps.",
      "Serrez les omoplates une seconde.",
      "Redescendez lentement, sans bouger le dos."
    ],
    bon: "Dos plat, coudes le long du corps.",
    erreur: "Dos rond, épaules remontées, tête basse.",
    sans: "Sans poignées : prenez l’élastique à pleine main, un tour autour de chaque paume.",
    astuce: "Le buste ne bouge pas. Tirez avec les coudes, pas avec les mains."
  },
  ex14: {
    nom: "Haussement d’épaules",
    zone: "Trapèzes et épaules",
    bienfait: "Le « shrug », pour des épaules et une nuque solides",
    poignees: true,
    lieu: "debout",
    montage: [
      "Glissez les deux poignées sur l’élastique.",
      "Debout, passez un seul brin sous les deux chaussures, pieds écartés de la largeur du bassin.",
      "Une poignée dans chaque main, bras tendus le long du corps. L’autre brin pend entre les mains."
    ],
    geste: [
      "Montez les deux épaules vers les oreilles, bras tendus.",
      "Restez une seconde en haut.",
      "Redescendez lentement, épaules bien basses."
    ],
    bon: "Bras tendus, épaules vers les oreilles.",
    erreur: "Coudes pliés, dos rond, tête en avant.",
    sans: "Sans poignées : prenez l’élastique à pleine main, un tour autour de chaque paume.",
    astuce: "Montez tout droit, sans faire rouler les épaules. Trop facile ? Écartez un peu plus les pieds."
  },
  ex13: {
    nom: "Extension des triceps",
    zone: "Arrière des bras",
    bienfait: "Pour pousser et attraper en hauteur",
    poignees: false,
    lieu: "debout",
    cotes: true,
    bras: true,
    montage: [
      "Pas de poignées pour cet exercice.",
      "Debout, tenez un bout de la boucle derrière la tête, coude vers le plafond.",
      "L’autre main attrape l’autre bout dans le bas du dos, et ne bouge plus."
    ],
    geste: [
      "Tendez le bras vers le plafond, sans bloquer le coude.",
      "Le coude reste près de l’oreille.",
      "Redescendez lentement derrière la tête."
    ],
    bon: "Corps droit, coude près de l’oreille.",
    erreur: "Coude qui s’écarte loin de la tête, tête en avant.",
    astuce: "Trop dur ? Gardez la même prise et montez un peu la main du bas dans le dos : l’élastique se détend."
  },
  // Au sol.
  ex7: {
    nom: "Pompes avec élastique",
    zone: "Poitrine, bras et gainage",
    bienfait: "Pour garder de la force dans le haut du corps",
    poignees: false,
    plus: true,
    lieu: "sol",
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
    astuce: "L’élastique reste sur les omoplates, jamais sur le cou, et bien calé au creux du pouce. Trop dur ? Finissez sur les genoux."
  },
  ex8: {
    nom: "Pompes sur les genoux",
    zone: "Poitrine et bras",
    bienfait: "Pour apprendre le geste, ou finir quand ça devient dur",
    poignees: false,
    plus: true,
    lieu: "sol",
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
  },
  ex12: {
    nom: "Pont fessier",
    zone: "Fessiers et arrière des cuisses",
    bienfait: "Pour des hanches solides",
    poignees: false,
    lieu: "sol",
    montage: [
      "Pas de poignées pour cet exercice.",
      "Allongez-vous sur un tapis, genoux pliés, pieds à plat.",
      "Posez l’élastique en travers des hanches.",
      "Glissez une main dans chaque bout de la boucle, puis plaquez les paumes au sol, de chaque côté."
    ],
    geste: [
      "Montez le bassin en serrant les fessiers.",
      "Arrêtez-vous quand le corps est droit des épaules aux genoux.",
      "Redescendez lentement."
    ],
    bon: "Corps droit des épaules aux genoux.",
    erreur: "Bassin trop haut, dos cambré, talons décollés.",
    astuce: "Trop facile ? Restez deux secondes en haut."
  }
};
export const ECHAUFFEMENT = [
  { id: "e1", nom: "Ouvertures de bras", duree: 45, consigne: "Debout, ouvrez grand les bras, puis ramenez-les. Prenez de l’ampleur." },
  { id: "e2", nom: "Montées de genoux", duree: 60, consigne: "Montez un genou, puis l’autre, en rythme. Balancez les bras comme en courant." },
  { id: "e3", nom: "Assis-debout", duree: 45, consigne: "Bras croisés, levez-vous d’un élan, puis rasseyez-vous en contrôlant la descente." }
];
export const PROGRAMMES = {
  debout: {
    nom: "Debout",
    court: "Debout",
    titre: "Séance debout",
    resume: "Debout et au sol, 2 séances par semaine",
    jours: { 2: ["ex11", "ex9", "ex14", "ex12", "ex10", "ex13"], 5: ["ex10", "ex12", "ex13", "ex14", "ex9", "ex11"] }
  },
  complet: {
    nom: "Assis",
    court: "Assis",
    titre: "Séance assise",
    resume: "Sur une chaise, 2 séances par semaine",
    jours: { 2: ["ex5", "ex6", "ex1", "ex2", "ex3", "ex4"], 5: ["ex5", "ex3", "ex1", "ex4", "ex2", "ex6"] }
  },
  doux: {
    nom: "Séances courtes",
    court: "Courtes",
    titre: "Séance courte",
    resume: "Assis, 3 par semaine",
    jours: { 1: ["ex1", "ex2"], 3: ["ex5", "ex6"], 5: ["ex3", "ex4"] }
  }
};
export const TEMPOS = {
  tabata: { nom: "Tabata", w: 20, r: 10, n: 8, max: 4 },
  moyen: { nom: "Moyen", w: 30, r: 15, n: 3 },
  perso: { nom: "Perso", w: 30, r: 10, n: 4 }
  // temps choisis dans les réglages
};
export const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
