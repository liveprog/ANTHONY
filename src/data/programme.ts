import { formaterDuree } from '../lib/format'

/** « derniere » : seule la dernière série va à l'échec. « toutes » : chaque série. */
export type Echec = 'derniere' | 'toutes'

export type Prescription = {
  exerciceId: string
  series: number
  reps: string
  /** Repos après cette série, en secondes. 0 = enchaîné avec l'exercice suivant. */
  reposSecondes: number
  echec?: Echec
  note?: string
  /**
   * Charge de départ, en kilogrammes, tant que l'exercice n'a aucun historique : poids d'assistance
   * pour les tractions et les dips assistés (35 pour les tractions assistées).
   */
  chargeDepart?: number
}

export type Bloc = {
  titre?: string
  tours?: number
  /** Les exercices du bloc s'enchaînent sans repos entre eux. */
  enchainement?: boolean
  note?: string
  exercices: Prescription[]
}

export type TypeJour = 'seance' | 'repos' | 'libre' | 'course'

export type Jour = {
  id: string
  jour: string
  titre: string
  type: TypeJour
  resume: string
  /** Étiquette courte, pour les puces de choix du jour. */
  court: string
  duree?: string
  blocs: Bloc[]
  note?: string
}

/**
 * PROGRAMME EN VIGUEUR : huit semaines, à partir du mardi 22 décembre 2026 (voir DEBUT_CYCLE).
 * Les exercices ne changent pas pendant ces huit semaines ; seules les charges progressent.
 *
 * La semaine va du lundi au dimanche (c'est l'ordre d'affichage) :
 *   lundi     Push + marche inclinée
 *   mardi     Pull + marche inclinée
 *   mercredi  footing facile de 25 minutes, ou street
 *   jeudi     full body + marche inclinée (à remplacer par la séance Legs, une seule par semaine)
 *   vendredi  Push + marche inclinée
 *   samedi    Pull + marche inclinée
 *   dimanche  repos
 *
 * Pas d'enchaînements ni de supersets : la salle est partagée, un exercice à la fois avec son repos.
 * Le mécanisme `enchainement` reste dans le code mais n'est plus utilisé.
 *
 * `id` est l'identité STABLE d'une séance : les temps de repos personnalisés (clé « id:exercice ») et
 * la séance en cours s'y rattachent. `jour` est le jour où elle a lieu. Les identifiants de l'ancien
 * programme ne sont volontairement pas réutilisés : les temps de repos qu'on avait réglés pour
 * l'ancien programme ne s'appliquent donc pas aux nouvelles séances. L'historique (séances faites,
 * charges, répétitions) est rangé par exercice, pas par séance : il n'est pas touché.
 *
 * Aucune abréviation dans ce qui s'affiche : « minutes », « secondes », jamais « min » ou « s ».
 */
const NOTE_MARCHE = 'pente 6 %, vitesse 4,5 km/h'

/** Marche inclinée de fin de séance : 30 minutes, avec minuteur et case à cocher dans l'onglet Séance. */
function marche(): Bloc {
  return {
    titre: 'Marche inclinée',
    exercices: [
      {
        exerciceId: 'marche-inclinee',
        series: 1,
        reps: '30 minutes',
        reposSecondes: 0,
        note: NOTE_MARCHE,
      },
    ],
  }
}

/**
 * Séance Pull : tous les mouvements où l'on tire (dos, arrière des épaules, biceps). 40 minutes maximum
 * de salle, avec des repos adaptés : 1 min 30 sur les tirages, 1 minute sur les isolations.
 */
function jourPull(id: string, jour: string): Jour {
  return {
    id,
    jour,
    titre: 'Pull',
    type: 'seance',
    resume: 'Dos, arrière des épaules, biceps + marche inclinée',
    court: 'pull',
    duree: 'environ 38 minutes',
    note: 'Pull : tous les mouvements où tu tires vers toi. Dos en premier, quand tu es frais, puis arrière des épaules et biceps, en 40 minutes maximum, suivis de la marche inclinée de 30 minutes. Les temps de repos sont adaptés : 1 minute 30 sur les tirages, 1 minute sur les isolations.',
    blocs: [
      {
        titre: 'Séance',
        exercices: [
          { exerciceId: 'tirage-vertical', series: 3, reps: '10-12', reposSecondes: 90 },
          { exerciceId: 'tirage-horizontal', series: 3, reps: '10-12', reposSecondes: 90 },
          { exerciceId: 'rowing-machine', series: 3, reps: '10-12', reposSecondes: 90 },
          { exerciceId: 'pull-over-poulie', series: 3, reps: '12-15', reposSecondes: 60 },
          { exerciceId: 'pec-deck-inverse', series: 3, reps: '12-15', reposSecondes: 60 },
          { exerciceId: 'curl-biceps-barre', series: 3, reps: '10-12', reposSecondes: 75 },
        ],
      },
      marche(),
    ],
  }
}

/**
 * Séance Push : tous les mouvements où l'on pousse (pecs, épaules, triceps). 40 minutes maximum de
 * salle. Couché à la barre pour la force, incliné aux haltères pour un autre angle et plus de ressenti.
 */
function jourPush(id: string, jour: string): Jour {
  return {
    id,
    jour,
    titre: 'Push',
    type: 'seance',
    resume: 'Pecs, épaules, triceps + marche inclinée',
    court: 'push',
    duree: 'environ 38 minutes',
    note: 'Push : tous les mouvements où tu pousses. Couché à la barre en premier pour la force, puis incliné aux haltères, épaules, isolation des pecs et triceps, en 40 minutes maximum, suivis de la marche inclinée de 30 minutes. Pour sentir tes pecs au couché : omoplates serrées contre le banc, poitrine sortie, descente en 3 secondes.',
    blocs: [
      {
        titre: 'Séance',
        exercices: [
          { exerciceId: 'developpe-couche-barre', series: 3, reps: '8-10', reposSecondes: 120 },
          { exerciceId: 'developpe-incline-halteres', series: 3, reps: '10-12', reposSecondes: 90 },
          { exerciceId: 'developpe-militaire-halteres', series: 3, reps: '10-12', reposSecondes: 90 },
          { exerciceId: 'elevations-laterales', series: 3, reps: '12-15', reposSecondes: 60 },
          { exerciceId: 'pec-deck', series: 3, reps: '12-15', reposSecondes: 60 },
          { exerciceId: 'extensions-triceps', series: 3, reps: '10-12', reposSecondes: 60 },
        ],
      },
      marche(),
    ],
  }
}

export const SEMAINE: Jour[] = [
  jourPush('push-lundi', 'Lundi'),
  jourPull('pull-mardi', 'Mardi'),
  {
    id: 'footing-mercredi',
    jour: 'Mercredi',
    titre: 'Footing facile ou street',
    type: 'course',
    resume: 'Footing de 25 minutes ou street',
    court: 'footing',
    duree: '25 minutes',
    note: 'Footing facile de 25 minutes, allure de conversation : tu dois pouvoir parler en courant. Si tu préfères, tu peux faire du street à la place.',
    blocs: [
      {
        titre: 'Footing facile',
        exercices: [
          {
            exerciceId: 'footing',
            series: 1,
            reps: '25 minutes',
            reposSecondes: 0,
            note: 'ou street, au choix',
          },
        ],
      },
    ],
  },
  {
    // L'identifiant reste « jambes-jeudi » (identité stable, voir plus haut). « Full body » veut dire :
    // surtout du haut du corps, avec 2 ou 3 exercices de jambes. Jamais une séance de jambes.
    id: 'jambes-jeudi',
    jour: 'Jeudi',
    titre: 'Full body',
    type: 'seance',
    resume: 'Haut du corps, squat, soulevé de terre roumain, abdos + marche inclinée',
    court: 'full body',
    duree: 'environ 58 minutes',
    note: 'Full body : surtout le haut du corps, sans négliger les jambes (squat et soulevé de terre roumain). Tractions et dips en début de séance, quand tu es frais, puis pecs, dos, jambes et abdos, suivis de la marche inclinée de 30 minutes. Pour les tractions et les dips assistés, la charge notée est le poids d’assistance : plus il est bas, plus tu progresses.',
    blocs: [
      {
        titre: 'Séance',
        exercices: [
          {
            exerciceId: 'tractions-assistees',
            series: 3,
            reps: '8',
            reposSecondes: 120,
            chargeDepart: 35,
          },
          { exerciceId: 'dips-assistes', series: 3, reps: '8', reposSecondes: 120 },
          { exerciceId: 'developpe-incline-halteres', series: 3, reps: '10-12', reposSecondes: 120 },
          { exerciceId: 'tirage-horizontal', series: 3, reps: '10-12', reposSecondes: 120 },
          { exerciceId: 'squat', series: 3, reps: '10-12', reposSecondes: 150 },
          { exerciceId: 'souleve-de-terre-roumain', series: 3, reps: '10', reposSecondes: 120 },
          { exerciceId: 'releves-jambes-suspendu', series: 3, reps: '12', reposSecondes: 60 },
        ],
      },
      marche(),
    ],
  },
  jourPush('push-vendredi', 'Vendredi'),
  jourPull('pull-samedi', 'Samedi'),
  {
    id: 'repos-dimanche',
    jour: 'Dimanche',
    titre: 'Repos',
    type: 'repos',
    resume: 'Récupération',
    court: 'repos',
    blocs: [],
    note: 'Jour de repos complet : la semaine reprend lundi avec le Push.',
  },
]

/**
 * Anciennes séances du mardi (full body), du samedi (pecs, épaules) et du dimanche (dos) : plus dans la
 * semaine, mais gardées car les variantes datées du 23, 27 et 29 décembre dérivent du mardi et du dimanche.
 */
const ANCIENS_JOURS: Jour[] = [
  {
    id: 'haut-samedi',
    jour: 'Samedi',
    titre: 'Pecs, épaules, triceps',
    type: 'seance',
    resume: 'Pecs, épaules, dips, tractions + marche inclinée',
    court: 'pecs',
    duree: 'environ 56 minutes',
    note: 'Séance pecs, épaules et triceps, suivie de la marche inclinée de 30 minutes. Pour les dips et les tractions assistés, la charge notée est le poids d’assistance : plus il est bas, plus tu progresses.',
    blocs: [
      {
        titre: 'Séance',
        exercices: [
          { exerciceId: 'developpe-couche-barre', series: 3, reps: '10-12', reposSecondes: 150 },
          { exerciceId: 'developpe-incline-halteres', series: 3, reps: '10-12', reposSecondes: 120 },
          { exerciceId: 'developpe-militaire-halteres', series: 3, reps: '10-12', reposSecondes: 120 },
          { exerciceId: 'dips-assistes', series: 3, reps: '8', reposSecondes: 120 },
          {
            exerciceId: 'tractions-assistees',
            series: 3,
            reps: '8',
            reposSecondes: 120,
            chargeDepart: 35,
          },
          { exerciceId: 'pec-deck', series: 2, reps: '12-15', reposSecondes: 75 },
        ],
      },
      marche(),
    ],
  },
  {
    id: 'fullbody-mardi',
    jour: 'Mardi',
    titre: 'Full body',
    type: 'seance',
    resume: 'Pecs, dos, jambes, épaules, bras + marche inclinée',
    court: 'full body',
    duree: 'environ 58 minutes',
    note: 'Séance complète sur tout le corps, suivie de la marche inclinée de 30 minutes. Pour les tractions et les dips assistés, la charge notée est le poids d’assistance : plus il est bas, plus tu progresses.',
    blocs: [
      {
        titre: 'Séance',
        exercices: [
          { exerciceId: 'developpe-couche-barre', series: 3, reps: '10-12', reposSecondes: 150 },
          {
            exerciceId: 'tractions-assistees',
            series: 3,
            reps: '8',
            reposSecondes: 120,
            chargeDepart: 35,
          },
          { exerciceId: 'squat-ou-presse', series: 3, reps: '10-12', reposSecondes: 120 },
          { exerciceId: 'developpe-militaire-halteres', series: 3, reps: '10-12', reposSecondes: 90 },
          { exerciceId: 'dips-assistes', series: 3, reps: '8', reposSecondes: 120 },
          { exerciceId: 'tirage-vertical', series: 3, reps: '10-12', reposSecondes: 90 },
          { exerciceId: 'tirage-horizontal', series: 3, reps: '10-12', reposSecondes: 90 },
          { exerciceId: 'pec-deck', series: 2, reps: '12-15', reposSecondes: 60 },
          { exerciceId: 'curl-biceps-barre', series: 2, reps: '10-12', reposSecondes: 60 },
        ],
      },
      marche(),
    ],
  },
  {
    id: 'dos-dimanche',
    jour: 'Dimanche',
    titre: 'Dos, biceps, abdos',
    type: 'seance',
    resume: 'Tractions, dips, dos, abdos + marche inclinée',
    court: 'dos',
    duree: 'environ 46 minutes',
    note: 'Séance dos, biceps et abdos, suivie de la marche inclinée de 30 minutes. Pour les tractions et les dips assistés, la charge notée est le poids d’assistance : plus il est bas, plus tu progresses.',
    blocs: [
      {
        titre: 'Séance',
        exercices: [
          {
            exerciceId: 'tractions-assistees',
            series: 3,
            reps: '8',
            reposSecondes: 120,
            chargeDepart: 35,
          },
          { exerciceId: 'dips-assistes', series: 3, reps: '8', reposSecondes: 120 },
          { exerciceId: 'tirage-vertical', series: 3, reps: '10-12', reposSecondes: 120 },
          { exerciceId: 'tirage-horizontal', series: 3, reps: '10-12', reposSecondes: 120 },
          { exerciceId: 'crunch-poulie-haute', series: 3, reps: '15', reposSecondes: 60 },
        ],
      },
      marche(),
    ],
  },
]

/** Jours où le programme habituel est remplacé, à une date précise. */
export type Exception = {
  date: string
  jourId: string
  texte: string
}

export const EXCEPTIONS: Exception[] = [
  {
    date: '2026-12-22',
    jourId: 'footing-mercredi',
    texte: 'Cette semaine seulement : tu n’as pas pu aller à la salle ce mardi, le footing prend sa place.',
  },
  {
    date: '2026-12-23',
    jourId: 'fullbody-sans-presse',
    texte:
      'Cette semaine seulement : le full body est décalé à ce mercredi, sans la presse à cuisses pour garder les jambes fraîches avant le jeudi.',
  },
  {
    date: '2026-12-30',
    jourId: 'pull-mercredi',
    texte:
      'Mercredi 30 décembre seulement : séance Pull (dos, arrière des épaules, biceps) à la place du footing, en 40 minutes maximum.',
  },
  {
    date: '2026-12-29',
    jourId: 'fullbody-sans-machine',
    texte:
      'Mardi 29 décembre seulement : la machine à tractions et dips assistés est en panne. Le tirage vertical remplace les tractions, le développé incliné haltères et les extensions triceps remplacent les dips, et la presse à cuisses saute pour tenir en une heure.',
  },
  {
    date: '2026-12-27',
    jourId: 'dos-sans-machine',
    texte:
      'Dimanche 27 décembre seulement : la machine à tractions et dips assistés est en panne, le curl biceps à la barre et les extensions triceps la remplacent.',
  },
]

function cleDate(d: Date): string {
  const mois = `${d.getMonth() + 1}`.padStart(2, '0')
  const jour = `${d.getDate()}`.padStart(2, '0')
  return `${d.getFullYear()}-${mois}-${jour}`
}

/** Exceptions d'aujourd'hui ou à venir : une exception passée ne doit plus s'afficher. */
export function exceptionsAVenir(date = new Date()): Exception[] {
  const aujourdhui = cleDate(date)
  return EXCEPTIONS.filter((e) => e.date >= aujourdhui)
}

export function exceptionPour(date = new Date()): Exception | undefined {
  return EXCEPTIONS.find((e) => e.date === cleDate(date))
}

/**
 * Séances qui n'existent que par exception (absentes de la liste « La semaine ») : le full body du
 * mercredi 23 décembre 2026, sans la presse à cuisses, et la séance dos du dimanche 27 décembre 2026,
 * sans la machine assistée (en panne) : curl barre et extensions triceps à la place des tractions et des dips assistés.
 */
const FULLBODY = ANCIENS_JOURS.find((j) => j.id === 'fullbody-mardi') as Jour
const DOS = ANCIENS_JOURS.find((j) => j.id === 'dos-dimanche') as Jour
export const JOURS_EXCEPTIONNELS: Jour[] = [
  {
    ...FULLBODY,
    id: 'fullbody-sans-presse',
    jour: 'Mercredi',
    resume: 'Full body sans la presse + marche inclinée',
    duree: 'environ 50 minutes',
    note: 'Full body décalé au mercredi, sans la presse à cuisses : tu travailles les jambes le lendemain. Pour les tractions et les dips assistés, la charge notée est le poids d’assistance : plus il est bas, plus tu progresses.',
    blocs: FULLBODY.blocs.map((b) => ({
      ...b,
      exercices: b.exercices.filter((p) => p.exerciceId !== 'squat-ou-presse'),
    })),
  },
  jourPull('pull-mercredi', 'Mercredi'),
  {
    ...FULLBODY,
    id: 'fullbody-sans-machine',
    resume: 'Full body sans machine assistée + marche inclinée',
    duree: 'environ 54 minutes',
    note: 'Full body du mardi 29 décembre, une heure maximum. La machine à tractions et dips assistés ne marche pas : le tirage vertical (4 séries) remplace les tractions, le développé incliné haltères et les extensions triceps remplacent les dips. La presse à cuisses est retirée pour tenir en une heure.',
    blocs: FULLBODY.blocs.map((b) => ({
      ...b,
      exercices: b.exercices
        .filter((p) => p.exerciceId !== 'tirage-vertical' && p.exerciceId !== 'squat-ou-presse')
        .flatMap((p): Prescription[] =>
          p.exerciceId === 'tractions-assistees'
            ? [{ exerciceId: 'tirage-vertical', series: 4, reps: '10-12', reposSecondes: 120 }]
            : p.exerciceId === 'dips-assistes'
              ? [
                  { exerciceId: 'developpe-incline-halteres', series: 3, reps: '10-12', reposSecondes: 120 },
                  { exerciceId: 'extensions-triceps', series: 3, reps: '10-12', reposSecondes: 75 },
                ]
              : p.exerciceId === 'curl-biceps-barre'
                ? [{ ...p, series: 3, reposSecondes: 90 }]
                : [p],
        ),
    })),
  },
  {
    ...DOS,
    id: 'dos-sans-machine',
    resume: 'Dos, curl, triceps, abdos + marche inclinée',
    note: 'Séance dos, biceps et abdos, suivie de la marche inclinée de 30 minutes. La machine à tractions et dips assistés ne marche pas aujourd’hui : le curl biceps à la barre et les extensions triceps la remplacent.',
    blocs: DOS.blocs.map((b) => ({
      ...b,
      exercices: b.exercices.map((p) =>
        p.exerciceId === 'tractions-assistees'
          ? { exerciceId: 'curl-biceps-barre', series: 3, reps: '10-12', reposSecondes: 90 }
          : p.exerciceId === 'dips-assistes'
            ? { exerciceId: 'extensions-triceps', series: 3, reps: '10-12', reposSecondes: 75 }
            : p,
      ),
    })),
  },
]

export const JOURS_PAR_ID: Record<string, Jour> = Object.fromEntries(
  [...SEMAINE, ...ANCIENS_JOURS, ...JOURS_EXCEPTIONNELS].map((j) => [j.id, j]),
)

/** Index JS getDay() (0 = dimanche) -> nom du jour, tel qu'écrit dans `jour`. */
const NOMS_JOURS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']

/** Nom du vrai jour de la semaine (pas celui de la séance : le vendredi d'une exception, c'est « Vendredi »). */
export function nomDuJour(date = new Date()): string {
  return NOMS_JOURS[date.getDay()]
}

export function jourDuJour(date = new Date()): Jour {
  const exception = exceptionPour(date)
  if (exception && JOURS_PAR_ID[exception.jourId]) return JOURS_PAR_ID[exception.jourId]
  const nom = NOMS_JOURS[date.getDay()]
  return SEMAINE.find((j) => j.jour === nom) ?? SEMAINE[0]
}

/**
 * Un jour de la liste « La semaine » devient la séance d'exception si on est ce jour-là et qu'une
 * exception est prévue : la case du mardi ouvre le footing ou la variante du jour, pas la séance habituelle.
 */
export function jourEffectif(id: string, date = new Date()): Jour {
  const habituel = JOURS_PAR_ID[id]
  const exception = exceptionPour(date)
  if (exception && habituel && SEMAINE.some((j) => j.id === id) && habituel.jour === nomDuJour(date)) {
    return JOURS_PAR_ID[exception.jourId] ?? habituel
  }
  return habituel
}

export function toutesLesPrescriptions(jour: Jour): Prescription[] {
  return jour.blocs.flatMap((b) => b.exercices)
}

export function prescriptionDe(jourId: string, exerciceId: string): Prescription | undefined {
  const jour = JOURS_PAR_ID[jourId]
  if (!jour) return undefined
  return toutesLesPrescriptions(jour).find((p) => p.exerciceId === exerciceId)
}

/** Jours du programme où l'exercice apparaît, avec sa prescription. */
export function joursAvecExercice(exerciceId: string): { jour: Jour; prescription: Prescription }[] {
  return SEMAINE.flatMap((jour) =>
    toutesLesPrescriptions(jour)
      .filter((p) => p.exerciceId === exerciceId)
      .map((prescription) => ({ jour, prescription })),
  )
}

/** Clés « jour:exercice » de repos personnalisés qui correspondent encore à un exercice du programme. */
export function reposPersonnalisesActifs(repos: Record<string, number>): string[] {
  return Object.keys(repos).filter((cle) => {
    const [jourId, exerciceId] = cle.split(':')
    return !!jourId && !!exerciceId && !!prescriptionDe(jourId, exerciceId)
  })
}

/** Exercice enchaîné juste après celui-ci, dans le même bloc. */
export function exerciceEnchaineApres(jourId: string, exerciceId: string): string | null {
  const jour = JOURS_PAR_ID[jourId]
  if (!jour) return null
  for (const bloc of jour.blocs) {
    if (!bloc.enchainement) continue
    const i = bloc.exercices.findIndex((p) => p.exerciceId === exerciceId)
    if (i === -1) continue
    const suivant = bloc.exercices[i + 1] ?? bloc.exercices[0]
    return suivant.exerciceId === exerciceId ? null : suivant.exerciceId
  }
  return null
}

export const REGLES = [
  {
    titre: 'Un poste à la fois',
    texte:
      'Pas d’enchaînements : la salle est partagée. Tu fais toutes les séries d’un exercice, avec son repos, avant de passer au suivant.',
  },
  {
    titre: 'Progression automatique',
    texte:
      'Quand tu atteins le haut de la fourchette de répétitions sur toutes les séries, l’application te propose 2,5 kg de plus à la séance suivante. Pour les tractions et les dips assistés, elle te propose 5 kg d’assistance en moins. Sinon, tu gardes la même charge.',
  },
  {
    titre: 'Quarante minutes maximum',
    texte:
      'Les séances Push et Pull tiennent en 40 minutes maximum, hors marche inclinée, avec des temps de repos adaptés à chaque exercice.',
  },
  {
    titre: 'Tractions et dips',
    texte:
      'Le jeudi : 3 séries de 8 tractions assistées et 3 séries de 8 dips assistés, avec 1 ou 2 répétitions en réserve (sans aller à l’échec). Dès que tu fais 3 séries de 8 propres, l’assistance baisse de 5 kg.',
  },
  {
    titre: 'Tractions et dips assistés',
    texte:
      'La charge que tu notes est le poids d’assistance : plus il est bas, plus tu progresses. Départ des tractions assistées : 35 kg d’assistance.',
  },
  {
    titre: 'Marche inclinée',
    texte:
      'Après chaque séance de salle : 30 minutes, pente 6 %, vitesse 4,5 km/h, avec un minuteur et une case à cocher dans l’onglet Séance.',
  },
  {
    titre: 'Huit semaines',
    texte:
      'Tu gardes les mêmes exercices pendant huit semaines, à partir du mardi 22 décembre 2026. Seules les charges évoluent.',
  },
]

/** Premier jour du cycle de huit semaines : le mardi 22 décembre 2026. */
export const DEBUT_CYCLE = '2026-12-22'
export const SEMAINES_DU_CYCLE = 8

export type EtatCycle =
  | { etat: 'avant'; joursAvant: number }
  | { etat: 'en-cours'; semaine: number }
  | { etat: 'termine' }

/**
 * Semaine du cycle pour une date. La semaine 1 commence le mardi 22 décembre 2026 ; chaque semaine
 * dure sept jours à partir d'un mardi (du mardi au lundi suivant).
 */
export function etatDuCycle(date = new Date()): EtatCycle {
  const [a, m, j] = DEBUT_CYCLE.split('-').map(Number)
  // Midi UTC pour les deux dates : le changement d'heure ne décale pas le nombre de jours.
  const debut = Date.UTC(a, m - 1, j, 12)
  const jour = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), 12)
  const ecart = Math.round((jour - debut) / 86_400_000)
  if (ecart < 0) return { etat: 'avant', joursAvant: -ecart }
  const semaine = Math.floor(ecart / 7) + 1
  if (semaine > SEMAINES_DU_CYCLE) return { etat: 'termine' }
  return { etat: 'en-cours', semaine }
}

export function libelleCycle(date = new Date()): string {
  const cycle = etatDuCycle(date)
  if (cycle.etat === 'en-cours') return `Semaine ${cycle.semaine} sur ${SEMAINES_DU_CYCLE}`
  if (cycle.etat === 'termine')
    return `Les ${SEMAINES_DU_CYCLE} semaines sont terminées`
  return cycle.joursAvant === 1
    ? 'Début demain, mardi 22 décembre'
    : 'Début le mardi 22 décembre 2026'
}

/** Vrai si l'exercice fait partie d'un bloc enchaîné ce jour-là. */
export function estEnchaine(jourId: string, exerciceId: string): boolean {
  const jour = JOURS_PAR_ID[jourId]
  if (!jour) return false
  return jour.blocs.some(
    (bloc) => bloc.enchainement && bloc.exercices.some((p) => p.exerciceId === exerciceId),
  )
}

/** « 3 séries · 10-12 répétitions », « 1 série · 30 minutes » : ce qu'on lit à côté d'un exercice. */
export function libellePrescription(p: Prescription): string {
  const series = `${p.series} série${p.series > 1 ? 's' : ''}`
  const reps = /^[\d-]+$/.test(p.reps) ? `${p.reps} répétitions` : p.reps
  return `${series} · ${reps}`
}

/** Libellé du repos affiché à côté d'un exercice. */
export function libelleRepos(secondes: number, enchaine: boolean): string {
  if (secondes > 0) return formaterDuree(secondes)
  return enchaine ? 'Enchaîné — pas de repos' : 'Pas de repos'
}
