import { Flex, Heading, Link, SimpleGrid, Stack, Text } from '@chakra-ui/react'

import type { Preset } from './data'

const sources = [
  ['NC · Dec 23', 'https://aion2.plaync.com/en-us/board/update/view?articleId=6b2b7f80792f576aeb6565a1'],
  ['NC · Dec 16', 'https://aion2.plaync.com/en-us/board/update/view?articleId=6b224500b91033e0fd9468f2'],
  ['GuideMMO · Chanter', 'https://guidemmo.com/guide-aede-aion-2-en/'],
  ['RaidRelay · Cleric', 'https://raidrelay.com/aion-2-cleric-guide'],
  ['RaidRelay · Chanter', 'https://raidrelay.com/aion-2-chanter-guide'],
  ['Questlog · Skills', 'https://questlog.gg/aion-2/en/skill-builder'],
  ['RaidRelay · Conquest', 'https://raidrelay.com/aion-2-conquest-guide'],
]
export function Guide({ preset }: { preset: Preset }) {
  const { job } = preset
  const cards = [
    [
      'Global · December 23, 2026',
      'Six Stigma slots. Tempest’s Call no longer reduces Heal Boost. Recuperation base healing and Noble Aura PvE damage increased by 50% each. Use NC patch notes over older tooltips.',
    ],
    [
      'Undefeated Mantra + Light of Protection',
      'Damage Boost does not stack. Higher skill level wins, Mantra wins ties. When Mantra wins, replace Light with Power Burst or extra healing. Verify Damage Tolerance and other bonuses in the stats panel.',
    ],
    [
      'Power of the Storm + Earth’s Blessing',
      'Each buff blocks the other on the recipient. Earth Punishment grants Earth’s Blessing from Lv10. Cast Power first for speed, wait for it to expire, then hit with Earth Punishment. Its direct hit and DoT are separate.',
    ],
    [
      'Chain of Torment + Earth’s Promise',
      'Chain takes priority over the Chanter passive’s Damage Tolerance reduction. Keep Chain for Condemnation. Stacking Defense reductions from Mark and Fracturing Blow is unverified.',
    ],
    [
      'Cleric · 2s and 3s windows',
      'Debilitating Mark opens Condemnation for 2s and Chain of Torment for 3s. At 16 use 4 + 5. Option 4 adds 300 Skill Critical Hit and 5 removes the cooldown. Keep the windows separate. Earth Punishment 5 speeds up DoT ticks.',
    ],
    [
      'Cleric · filler',
      'Keep Judgment Thunder while Bolt or Condemnation is under 16. Once both have option 5, compare identical 60–90s runs with and without it. Check DPS, MP and full Bolts. There is no verified Combat Speed or CDR cutoff.',
    ],
    [
      'Chanter · Dark Crush',
      'Spinning Strike and Impactful Crush open 2s each. Marchutan’s Wrath and Ensnaring Mark open 3s each. Use Dark Crush 4 + 5 at 16. Keep two Spinning Strike stacks within 30s. Onslaught 4 cuts its cooldown on hit.',
    ],
    [
      'Chanter · movement',
      'Rushing Smash 3 has a 50% chance on hit to open Heat Wave Blow. Option 4 resets cooldown on defeating an enemy. Party last-hit credit is unverified. Skip charge option 2. Block also opens Heat Wave Blow. Use Rushing Smash manually.',
    ],
    [
      'Without a Cleric',
      'Use Recuperation 1 + 2 for cleansing or 1 + 5 for faster reuse. Keep Healing Touch. Replace Marchutan’s Wrath with Impeding Authority for repeated damage or Barrier Spell before a burst.',
    ],
    [
      'Nightmare',
      'Layer I allows direct level selection. Layer II does not. In solo, half your Back Attack Damage Boost adds to Front Attack Damage Boost. Cleric gains 15 percentage points of PvE Damage Boost. Move up only after consistent clears.',
    ],
    [
      'Conquest',
      'Urugugu Canyon and Vakron Sky Island Normal open at 60k CP and pay bound Kina. Fire Temple and Ferocious Horn Den Normal open at 80k. From 120k try Krao Cave or Draupnir Hard. Full-rate tradeable Kina per claim rises from 200k at Fire and Horn to 480k on Hard.',
    ],
    [
      'Outer Abyss',
      'Assumes normalized Lv20 throughout. Verify in the zone. For 2,000 monsters in one hour aim for 167 credited kills every five minutes. Select another monster manually if targeting stops. The AP ×3 event ended Dec 16.',
    ],
    [
      'Macro evidence',
      'RaidRelay tested placing Condemnation below Chain of Torment. At 247,822 CP one minute yielded 69 casts versus 62 in reverse. Their macro included a heal. These setups keep heals manual. GuideMMO lists Dark Crush → Wave Blow at 10 ms. Animation cancel timing remains unverified.',
    ],
    [
      'Questlog · Dec 23 snapshot',
      job === 'cleric'
        ? 'Asia 1,553 builds, Global 8,278. Condemnation damage share 15.7% and 14.7%. Judgment Thunder 12.0% and 12.1%. Both samples favored Lv16 Condemnation.'
        : 'Asia 2,405 builds, Global 9,824. Dark Crush damage share 9.6% and 9.3%. Spinning Strike 14.8% and 15.1%. Both samples favored Lv16 Dark Crush.',
    ],
  ]
  return (
    <Stack gap={4}>
      <SimpleGrid columns={{ base: 1, md: 2 }} gap={3}>
        {cards.map(([title, detail]) => (
          <Stack gap={2} key={title} layerStyle="panel" p={4}>
            <Heading as="h2" textStyle="titleCompact">
              {title}
            </Heading>
            <Text textStyle="body">{detail}</Text>
          </Stack>
        ))}
      </SimpleGrid>
      <Text color="fg.muted" textStyle="bodyCompact">
        Weekly samples below 145k CP include earlier patches and mixed activities. Damage shares do not measure pick
        rates. Presets are recommendations for Lv45 alts.
      </Text>
      <Flex gap={4} wrap="wrap">
        {[
          ...sources,
          ['Shugo · Tooltips', 'https://shugo.gg/skills/' + job],
          ...['as', 'global'].map((region) => [
            region === 'as' ? 'Questlog · Asia' : 'Questlog · Global',
            'https://questlog.gg/aion-2/en/combat-logs/classes/' + job + '?region=' + region + '&period=week&bracket=1',
          ]),
        ].map(([label, url]) => (
          <Link href={url} key={label} rel="noreferrer" target="_blank">
            {label}
          </Link>
        ))}
      </Flex>
    </Stack>
  )
}
