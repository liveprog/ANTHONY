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
 * La semaine va du lundi au dimanche (c'est l'ordre d'affichage). La salle n'est possible que du
 * jeudi au dimanche ; lundi, mardi et mercredi sont des jours de repos complet. On ne court jamais
 * AVANT la salle, mais on peut courir juste APRÈS : le samedi et le dimanche, un footing facile
 * clôt la journée, le soir, après la séance et sa marche inclinée.
 *
 * Ordre des séances : haut du corps (jeudi), bas du corps (vendredi), tractions · dips · abdos
 * (samedi), full body (dimanche). Il alterne haut et bas : les jambes ne tombent jamais deux jours
 * de suite et les deux séances lourdes de haut du corps sont séparées de 48 h.
 *
 * Durées : jeudi et vendredi sont plus courts ; samedi et dimanche sont des séances COMPLÈTES, car
 * le week-end il y a le temps : ne pas les raccourcir.
 * PAS D'ENCHAÎNEMENTS NI DE SUPERSETS : la salle est partagée, on ne monopolise pas deux machines.
 * Un exercice à la fois, avec son repos. Le mécanisme `enchainement` reste dans le code mais n'est
 * plus utilisé.
 *
 * `id` est l'identité STABLE d'une séance : les temps de repos personnalisés (clé « id:exercice »),
 * la séance en cours et les exceptions datées s'y rattachent. `jour` est le jour où elle a lieu.
 * Les deux ne coïncident plus toujours, volontairement : la séance « lundi » est le haut du corps
 * (jeudi), « mardi » le bas du corps (vendredi), « tractions-vendredi » se fait le samedi. On déplace
 * les séances d'un jour à l'autre sans renommer leurs identifiants, pour que rien ne soit orphelin.
 * Ne pas « corriger » les identifiants.
 */
export const SEMAINE: Jour[] = [
  {
    id: 'repos-lundi',
    jour: 'Lundi',
    titre: 'Repos complet',
    type: 'repos',
    resume: 'Récupération',
    court: 'repos',
    blocs: [],
    note: 'Repos complet : ni salle ni course ce jour-là. Tes quatre séances sont concentrées du jeudi au dimanche, et la récupération de ces trois jours fait partie du programme.'
  },
  {
    id: 'repos-mardi',
    jour: 'Mardi',
    titre: 'Repos complet',
    type: 'repos',
    resume: 'Récupération',
    court: 'repos',
    blocs: [],
    note: 'Repos complet : ni salle ni course ce jour-là. Ces trois jours de récupération préparent la semaine de jeudi à dimanche.'
  },
  {
    id: 'repos-mercredi',
    jour: 'Mercredi',
    titre: 'Repos complet',
    type: 'repos',
    resume: 'Récupération',
    court: 'repos',
    blocs: [],
    note: 'Repos complet : ni salle ni course ce jour-là. Ces trois jours de récupération préparent la semaine de jeudi à dimanche.'
  },
  {
    id: 'lundi',
    jour: 'Jeudi',
    titre: 'Haut du corps',
    type: 'seance',
    resume: 'Épaules, dos, pecs, biceps, triceps',
    court: 'haut du corps',
    duree: '≈ 55 min',
    note: 'Séance dense, sans enchaînements : un seul poste à la fois, pour ne pas bloquer deux machines à la salle. Repos serrés (45 à 120 s). Charge lourde ; dernière série à l’échec sur les tirages et l’isolation ; sur le développé incliné et le militaire, tu gardes 1 à 2 répétitions en réserve. Une série d’échauffement légère avant le premier gros exercice.',
    blocs: [
      {
        titre: 'Épaules et dos',
        exercices: [
          { exerciceId: 'developpe-militaire-halteres', series: 3, reps: '6-8', reposSecondes: 120 },
          {
            exerciceId: 'tirage-vertical',
            series: 3,
            reps: '8-10',
            reposSecondes: 90,
            echec: 'derniere',
          },
        ],
      },
      {
        titre: 'Pecs et dos',
        exercices: [
          { exerciceId: 'developpe-incline-halteres', series: 3, reps: '8-10', reposSecondes: 120 },
          {
            exerciceId: 'ecartes-poulie',
            series: 2,
            reps: '12-15',
            reposSecondes: 60,
            echec: 'derniere',
          },
          {
            exerciceId: 'tirage-horizontal',
            series: 3,
            reps: '8-10',
            reposSecondes: 90,
            echec: 'derniere',
          },
        ],
      },
      {
        titre: 'Épaules et dos (finition)',
        exercices: [
          {
            exerciceId: 'elevations-laterales',
            series: 3,
            reps: '12-15',
            reposSecondes: 60,
            echec: 'derniere',
          },
          { exerciceId: 'face-pull', series: 3, reps: '15', reposSecondes: 45 },
        ],
      },
      {
        titre: 'Bras',
        exercices: [
          {
            exerciceId: 'curl-halteres-alternes',
            series: 3,
            reps: '10-12',
            reposSecondes: 60,
            echec: 'derniere',
          },
          {
            exerciceId: 'extensions-triceps',
            series: 3,
            reps: '10-12',
            reposSecondes: 60,
            echec: 'derniere',
          },
        ],
      },
      {
        titre: 'Fin de séance',
        exercices: [
          {
            exerciceId: 'marche-inclinee',
            series: 1,
            reps: '15-30 min',
            reposSecondes: 0,
            note: 'pente 6 %, 4,5 km/h',
          },
        ],
      },
    ],
  },
  {
    id: 'mardi',
    jour: 'Vendredi',
    titre: 'Bas du corps',
    type: 'seance',
    resume: 'Jambes uniquement',
    court: 'jambes',
    duree: '≈ 40 min',
    note: 'Séance sans enchaînements : un seul poste à la fois, pour ne pas bloquer deux machines à la salle. Tu gardes 1 à 2 répétitions en réserve sur le squat et le soulevé de terre roumain ; dernière série à l’échec sur les mollets et le curl des ischios. Une série d’échauffement légère avant le squat.',
    blocs: [
      {
        titre: 'Squat et mollets',
        exercices: [
          { exerciceId: 'squat-ou-presse', series: 3, reps: '6-8', reposSecondes: 150 },
          {
            exerciceId: 'mollets-debout',
            series: 3,
            reps: '12-15',
            reposSecondes: 60,
            echec: 'derniere',
          },
        ],
      },
      {
        exercices: [
          { exerciceId: 'souleve-de-terre-roumain', series: 3, reps: '8-10', reposSecondes: 120 },
        ],
      },
      {
        titre: 'Fentes et ischios',
        exercices: [
          {
            exerciceId: 'fentes-marchees',
            series: 3,
            reps: '10',
            reposSecondes: 90,
            note: 'par jambe',
          },
          {
            exerciceId: 'leg-curl',
            series: 3,
            reps: '10-12',
            reposSecondes: 60,
            echec: 'derniere',
          },
        ],
      },
      {
        titre: 'Fin de séance',
        exercices: [
          {
            exerciceId: 'marche-inclinee',
            series: 1,
            reps: '15-30 min',
            reposSecondes: 0,
            note: 'pente 6 %, 4,5 km/h',
          },
        ],
      },
    ],
  },
  {
    id: 'tractions-vendredi',
    jour: 'Samedi',
    titre: 'Tractions · Dips · Abdos',
    type: 'seance',
    resume: 'Tractions, dips, biceps, abdos + footing',
    court: 'tractions',
    duree: '≈ 60 min + 20 min',
    note: 'Ta séance pour progresser aux tractions et aux dips (avec de l’aide, puis les descentes lentes), tout en travaillant épaules, biceps et abdos. Le soir, un peu après la salle : footing facile de 20 min.',
    blocs: [
      {
        titre: 'Tractions et dips',
        exercices: [
          {
            exerciceId: 'tractions-assistees',
            series: 4,
            reps: '6-10',
            reposSecondes: 120,
            note: 'paume vers toi — à 3 × 10, baisse l’aide de 5 kg',
          },
          { exerciceId: 'dips-assistes', series: 4, reps: '6-10', reposSecondes: 120 },
        ],
      },
      {
        titre: 'Descentes lentes',
        exercices: [
          {
            exerciceId: 'negatives-tractions',
            series: 3,
            reps: '3-5',
            reposSecondes: 90,
            note: 'descente en 5 s',
          },
          {
            exerciceId: 'negatives-dips',
            series: 3,
            reps: '3-5',
            reposSecondes: 90,
            note: 'descente en 5 s',
          },
        ],
      },
      {
        titre: 'Épaules et biceps',
        exercices: [
          { exerciceId: 'elevations-laterales', series: 3, reps: '12-15', reposSecondes: 60 },
          {
            exerciceId: 'curl-biceps-barre',
            series: 3,
            reps: '10-12',
            reposSecondes: 75,
            echec: 'derniere',
          },
        ],
      },
      {
        titre: 'Abdos',
        exercices: [
          { exerciceId: 'releves-jambes-suspendu', series: 3, reps: '12', reposSecondes: 60 },
          { exerciceId: 'crunch-poulie-haute', series: 3, reps: '15', reposSecondes: 60 },
        ],
      },
      {
        titre: 'Fin de séance',
        exercices: [
          {
            exerciceId: 'marche-inclinee',
            series: 1,
            reps: '15-30 min',
            reposSecondes: 0,
            note: 'pente 6 %, 4,5 km/h',
          },
        ],
      },
      {
        titre: 'Soir · Course',
        exercices: [
          {
            exerciceId: 'footing',
            series: 1,
            reps: '20 min',
            reposSecondes: 0,
            note: 'le soir, un peu après la salle — allure facile, tu peux parler en courant',
          },
        ],
      },
    ],
  },
  {
    id: 'dimanche',
    jour: 'Dimanche',
    titre: 'Full body',
    type: 'seance',
    resume: 'Jambes, haut du corps, abdos + footing',
    court: 'full body',
    duree: '≈ 50 min + 25 min',
    note: 'Séance complète du week-end : pas de paires, des repos normaux. Elle renforce ce que la semaine travaille peu : ischios, mollets et deltoïdes postérieurs. Les abdos de la veille (relevés, crunch) laissent la place à la planche. Tu gardes 1 à 2 répétitions en réserve sur le squat ; dernière série à l’échec sur le curl des ischios et les mollets. Le soir, un peu après la salle : footing facile de 25 min.',
    blocs: [
      {
        exercices: [
          {
            exerciceId: 'squat-ou-presse',
            series: 4,
            reps: '8-10',
            reposSecondes: 150,
            note: 'presse conseillée : les jambes lourdes sont vendredi',
          },
          {
            exerciceId: 'chest-press-incline-machine',
            series: 3,
            reps: '10-12',
            reposSecondes: 90,
          },
          { exerciceId: 'tirage-horizontal', series: 3, reps: '10-12', reposSecondes: 90 },
        ],
      },
      {
        titre: 'Ischios et mollets',
        exercices: [
          {
            exerciceId: 'leg-curl',
            series: 3,
            reps: '10-12',
            reposSecondes: 60,
            echec: 'derniere',
          },
          {
            exerciceId: 'mollets-debout',
            series: 3,
            reps: '12-15',
            reposSecondes: 60,
            echec: 'derniere',
          },
        ],
      },
      {
        titre: 'Épaules et abdos',
        exercices: [
          { exerciceId: 'face-pull', series: 3, reps: '15', reposSecondes: 45 },
          { exerciceId: 'planche', series: 3, reps: '45 s', reposSecondes: 60 },
        ],
      },
      {
        titre: 'Fin de séance',
        exercices: [
          {
            exerciceId: 'marche-inclinee',
            series: 1,
            reps: '30 min',
            reposSecondes: 0,
            note: 'pente 6 %, 4,5 km/h',
          },
        ],
      },
      {
        titre: 'Soir · Course',
        exercices: [
          {
            exerciceId: 'footing',
            series: 1,
            reps: '25 min',
            reposSecondes: 0,
            note: 'le soir, un peu après la salle — allure facile, tu peux parler en courant',
          },
        ],
      },
    ],
  },
]

/** Jours où le programme habituel est remplacé, à une date précise. */
export type Exception = {
  date: string
  jourId: string
  texte: string
}

export const EXCEPTIONS: Exception[] = []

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

export const JOURS_PAR_ID: Record<string, Jour> = Object.fromEntries(SEMAINE.map((j) => [j.id, j]))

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
    titre: 'Jusqu’à l’échec',
    texte:
      'Tu t’arrêtes quand tu ne peux plus faire une répétition propre. Sur les gros exercices (développé incliné, squat, développé militaire, soulevé de terre roumain), tu t’arrêtes 1 à 2 répétitions avant l’échec.',
  },
  {
    titre: 'Un poste à la fois',
    texte:
      'Pas d’enchaînements : la salle est partagée. Tu fais toutes les séries d’un exercice, avec son repos, avant de passer au suivant.',
  },
  {
    titre: 'Progression',
    texte:
      'Quand tu fais le haut de la fourchette de répétitions sur toutes les séries, tu augmentes le poids à la séance suivante.',
  },
  {
    titre: 'Marche inclinée',
    texte:
      'En fin de séance : pente 6 %, vitesse 4,5 km/h, 30 minutes — 15 minutes les soirs d’école.',
  },
]

/** Vrai si l'exercice fait partie d'un bloc enchaîné ce jour-là. */
export function estEnchaine(jourId: string, exerciceId: string): boolean {
  const jour = JOURS_PAR_ID[jourId]
  if (!jour) return false
  return jour.blocs.some(
    (bloc) => bloc.enchainement && bloc.exercices.some((p) => p.exerciceId === exerciceId),
  )
}

/** Libellé du repos affiché à côté d'un exercice. */
export function libelleRepos(secondes: number, enchaine: boolean): string {
  if (secondes > 0) return formaterDuree(secondes)
  return enchaine ? 'Enchaîné — pas de repos' : 'Pas de repos'
}
