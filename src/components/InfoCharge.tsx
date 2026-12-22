import { exercice } from '../data/exercices'
import type { Prescription } from '../data/programme'
import { infoCharge, texteDerniereSeance } from '../lib/progression'
import type { SeanceLog } from '../lib/types'

/**
 * À côté de chaque exercice : la charge de la dernière séance et la proposition pour la prochaine.
 * Pour les tractions et les dips assistés, la charge est le poids d'assistance (plus bas = mieux).
 */
export default function InfoCharge({
  exerciceId,
  prescription,
  seances,
}: {
  exerciceId: string
  prescription: Prescription | undefined
  seances: SeanceLog[]
}) {
  if (exercice(exerciceId).saisie === 'temps') return null
  const { derniere, proposition } = infoCharge(exerciceId, prescription, seances)
  const assiste = exercice(exerciceId).libelleCharge === 'aide'

  return (
    <div className="mt-1.5 space-y-0.5 text-[12px] leading-snug">
      <p className="text-white/45">
        <span className="font-semibold text-white/60">Dernière séance : </span>
        {derniere ? texteDerniereSeance(exerciceId, derniere) : 'pas encore fait'}
      </p>
      {proposition.genre !== 'aucune' && (
        <p className={proposition.genre === 'hausse' ? 'text-lime-400 font-semibold' : 'text-white/45'}>
          {proposition.genre === 'hausse' ? '↑ ' : ''}
          {proposition.texte}
        </p>
      )}
      {assiste && (
        <p className="text-white/30">Poids d’assistance : plus il est bas, plus tu progresses.</p>
      )}
    </div>
  )
}
