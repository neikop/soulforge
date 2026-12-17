import { toaster } from 'components/ui'
import { useEffect, useState } from 'react'

import type { ArcanaCard, ArcanaCardId, ArcanaSetId, ArcanaSkill } from './data'

import {
  adjustCardRolls,
  ARCANA_EQUIPPED_SETS_KEY,
  ARCANA_STORAGE_KEY,
  parseArcanaRolls,
  parseEquippedArcanaSets,
} from './progress'

function readRolls() {
  try {
    return parseArcanaRolls(localStorage.getItem(ARCANA_STORAGE_KEY))
  } catch {
    // Browser storage can be unavailable.
    return {}
  }
}

function readEquippedSets() {
  try {
    return parseEquippedArcanaSets(localStorage.getItem(ARCANA_EQUIPPED_SETS_KEY))
  } catch {
    // Browser storage can be unavailable.
    return {}
  }
}

export function useArcanaProgress() {
  const [rolls, setRolls] = useState(readRolls)
  const [equippedSets, setEquippedSets] = useState(readEquippedSets)

  useEffect(() => {
    try {
      localStorage.setItem(ARCANA_STORAGE_KEY, JSON.stringify(rolls))
    } catch {
      toaster.create({
        id: 'arcana-roll-storage',
        type: 'warning',
        title: 'This browser cannot save Arcana rolls.',
        description: 'Your rolls will only last for this session.',
      })
    }
  }, [rolls])

  useEffect(() => {
    try {
      localStorage.setItem(ARCANA_EQUIPPED_SETS_KEY, JSON.stringify(equippedSets))
    } catch {
      toaster.create({
        id: 'arcana-equipped-sets-storage',
        type: 'warning',
        title: 'This browser cannot save your Arcana sets.',
        description: 'Your selections will only last for this session.',
      })
    }
  }, [equippedSets])

  function adjustRoll(card: ArcanaCard, skill: ArcanaSkill, delta: -1 | 1) {
    setRolls((previous) => adjustCardRolls(previous, card, skill, delta))
  }

  function selectSet(cardId: ArcanaCardId, set: ArcanaSetId | null) {
    setEquippedSets((previous) => ({ ...previous, [cardId]: set }))
  }

  return { adjustRoll, equippedSets, rolls, selectSet }
}
