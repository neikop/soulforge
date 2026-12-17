import { useStoredProgress } from 'hooks/useStoredProgress'
import { createProgressStore } from 'storage/progressStore'

import type { ArcanaCard, ArcanaCardId, ArcanaSetId, ArcanaSkill } from './data'

import {
  adjustCardRolls,
  ARCANA_EQUIPPED_SETS_KEY,
  ARCANA_STORAGE_KEY,
  parseArcanaRolls,
  parseEquippedArcanaSets,
} from './progress'

const rollsStore = createProgressStore(ARCANA_STORAGE_KEY, parseArcanaRolls)
const equippedSetsStore = createProgressStore(ARCANA_EQUIPPED_SETS_KEY, parseEquippedArcanaSets)

export function useArcanaProgress() {
  const [rolls, setRolls] = useStoredProgress(rollsStore, 'Arcana rolls')
  const [equippedSets, setEquippedSets] = useStoredProgress(equippedSetsStore, 'Arcana sets')

  function adjustRoll(card: ArcanaCard, skill: ArcanaSkill, delta: -1 | 1) {
    setRolls((previous) => adjustCardRolls(previous, card, skill, delta))
  }

  function selectSet(cardId: ArcanaCardId, set: ArcanaSetId | null) {
    setEquippedSets((previous) => ({ ...previous, [cardId]: set }))
  }

  return { adjustRoll, equippedSets, rolls, selectSet }
}
