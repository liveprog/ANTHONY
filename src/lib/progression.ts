import { exercice } from '../data/exercices'
import type { Prescription } from '../data/programme'
import { dernieresSeries } from './donnees'
import { nombre } from './format'
import type { SeanceLog, SerieLog } from './types'

/** Augmentation proposée quand le haut de la fourchette est atteint (kilogrammes). */
export const PAS_HAUSSE = 2.5
/** Pour les exercices assistés : assistance retirée (kilogrammes). */
export const PAS_ASSISTANCE = 5

/** « 10-12 » -> 12 ; « 10 » -> 10 ; « 6-10 » -> 10. Le dernier nombre de l'écriture. */
export function hautDeFourchette(reps: string): number {
  const nombres = reps.match(/\d+/g)
  return nombres ? Number(nombres[nombres.length - 1]) : 0
}

/** « 10-12 » -> 10 : le bas de la fourchette, pour repartir après une hausse de charge. */
export function basDeFourchette(reps: string): number {
  const n = reps.match(/\d+/)
  return n ? Number(n[0]) : 0
}

/** Pour les tractions et les dips assistés, la charge notée est le poids d'assistance. */
export function estAssiste(exerciceId: string): boolean {
  return exercice(exerciceId).libelleCharge === 'aide'
}

export type Proposition = {
  genre: 'hausse' | 'identique' | 'depart' | 'aucune'
  /** Charge à préremplir, en kilogrammes. */
  charge: number
  /** Phrase affichée à côté de l'exercice. */
  texte: string
}

function kilos(valeur: number): string {
  return `${nombre(valeur, valeur % 1 ? 1 : 0)} kg`
}

/** « 40 kg · 12, 12, 11 répétitions », « 35 kg d’assistance · 8, 8, 7 répétitions »... */
export function texteDerniereSeance(exerciceId: string, series: SerieLog[]): string {
  const ex = exercice(exerciceId)
  if (ex.saisie === 'temps') {
    return series.map((s) => `${Math.round((s.secondes || 0) / 60)} minutes`).join(' · ')
  }
  const charges = series.map((s) => s.poids || 0)
  const reps = series.map((s) => s.reps || 0)
  const identiques = charges.every((c) => c === charges[0])
  const suffixe = ex.libelleCharge === 'aide' ? ' d’assistance' : ex.libelleCharge === 'lest' ? ' de lest' : ''
  const unite = (n: number) => `${kilos(n)}${suffixe}`
  if (identiques) {
    const debut = charges[0] > 0 ? `${unite(charges[0])} · ` : ex.saisie === 'charge' ? '0 kg · ' : ''
    return `${debut}${reps.join(', ')} répétitions`
  }
  return series
    .map((s) => `${s.poids > 0 ? unite(s.poids) : '0 kg'} × ${s.reps || 0}`)
    .join(' · ')
}

export type InfoCharge = {
  derniere: SerieLog[] | null
  proposition: Proposition
}

/**
 * Dernière séance d'un exercice et proposition pour la prochaine :
 * - haut de la fourchette atteint sur toutes les séries -> +2,5 kg (assisté : 5 kg d'assistance en moins) ;
 * - sinon, même charge ;
 * - jamais fait : charge de départ du programme, s'il y en a une.
 * « Toutes les séries » : au moins trois séries validées (ou toutes celles du programme s'il y en a moins).
 */
export function infoCharge(
  exerciceId: string,
  prescription: Prescription | undefined,
  seances: SeanceLog[],
): InfoCharge {
  const ex = exercice(exerciceId)
  const aucune: Proposition = { genre: 'aucune', charge: 0, texte: '' }
  if (ex.saisie === 'temps' || !prescription) return { derniere: null, proposition: aucune }

  const derniere = dernieresSeries(exerciceId, seances)
  const assiste = estAssiste(exerciceId)

  if (!derniere) {
    if (prescription.chargeDepart != null) {
      return {
        derniere: null,
        proposition: {
          genre: 'depart',
          charge: prescription.chargeDepart,
          texte: `Départ : ${kilos(prescription.chargeDepart)}${assiste ? ' d’assistance' : ''}`,
        },
      }
    }
    return { derniere: null, proposition: aucune }
  }

  const charge = derniere[derniere.length - 1].poids || 0
  const haut = hautDeFourchette(prescription.reps)
  const requises = Math.min(prescription.series, 3)
  const tousAuHaut =
    haut > 0 && derniere.length >= requises && derniere.every((s) => (s.reps || 0) >= haut)

  if (charge <= 0) {
    // Poids du corps : pas de charge à augmenter, on garde l'objectif de répétitions.
    return { derniere, proposition: aucune }
  }

  if (tousAuHaut) {
    const suivante = assiste
      ? Math.max(0, charge - PAS_ASSISTANCE)
      : Math.round((charge + PAS_HAUSSE) * 100) / 100
    if (assiste && charge === 0) return { derniere, proposition: aucune }
    return {
      derniere,
      proposition: {
        genre: 'hausse',
        charge: suivante,
        texte: assiste
          ? `${haut} répétitions sur toutes les séries : essaie ${kilos(suivante)} d’assistance (${PAS_ASSISTANCE} kg de moins).`
          : `${haut} répétitions sur toutes les séries : essaie ${kilos(suivante)} (${nombre(PAS_HAUSSE, 1)} kg de plus).`,
      },
    }
  }

  return {
    derniere,
    proposition: {
      genre: 'identique',
      charge,
      texte: `Même charge : ${kilos(charge)}${assiste ? ' d’assistance' : ''}, jusqu’à ${haut} répétitions sur toutes les séries.`,
    },
  }
}
