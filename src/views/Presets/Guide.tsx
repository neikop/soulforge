import { Flex, Heading, Link, SimpleGrid, Stack, Text } from '@chakra-ui/react'

import { type Preset, SKILL_CHAINS } from './data'

const sources = [
  ['NC · Dec 23', 'https://aion2.plaync.com/en-us/board/update/view?articleId=6b2b7f80792f576aeb6565a1'],
  ['NC · Dec 16', 'https://aion2.plaync.com/en-us/board/update/view?articleId=6b224500b91033e0fd9468f2'],
  [SKILL_CHAINS.cleric.source, SKILL_CHAINS.cleric.url],
  [SKILL_CHAINS.chanter.source, SKILL_CHAINS.chanter.url],
  ['Loyd · Chanter', 'https://loyd.gg/en/guides/chanter'],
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
      'Cleric · Judgment Thunder',
      'Use options 2 + 5 at Lv16 for another Divine Punishment. In Conquest, 21 of 23 Clerics at 210k+ CP had Judgment Thunder at Lv16 or higher.',
    ],
    [
      'Chanter · Dark Crush',
      'Spinning Strike and Impactful Crush open 2s each. Marchutan’s Wrath and Ensnaring Mark open 3s each. Use Dark Crush 4 + 5 at 16. Keep two Spinning Strike stacks within 30s. Onslaught 4 cuts its cooldown on hit.',
    ],
    [
      'Chanter · movement',
      'Use Rushing Smash manually. In PvP Farm, option 3 has a 50% chance on hit to open Heat Wave Blow and option 4 resets the cooldown on a kill. Party last-hit credit is unverified. Use Tremor Crush after Dodge when safe.',
    ],
    [
      'Without a Cleric',
      'In Conquest, swap Focused Defense for Healing Touch. Use Recuperation 1 + 2 for cleansing or 1 + 5 for faster reuse. Replace Marchutan’s Wrath with Impeding Authority for repeated damage or Barrier Spell before a burst.',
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
      'PvP Farm',
      'Use Lv20 PvE area attacks on groups of monsters. For 2,000 monsters in one hour aim for 167 credited kills every five minutes. Select another monster manually if targeting stops. The AP ×3 event ended Dec 16.',
    ],
    [
      'Season 2 · Skill chain',
      job === 'cleric'
        ? 'Loyd’s provisional rotation puts Earth Punishment, Divine Aura and Light of Regeneration in B. Leave B3 empty to control healing manually. Charge Bolt separately. The 10 ms delay is a suggestion.'
        : 'GuideMMO calls Dark Crush then Wave Blow with 10 ms between steps. Keep Heat Wave Blow above Wave Blow. Follow Loyd’s advice to time Marchutan’s Wrath and Gust Rampage manually.',
    ],
    [
      'Questlog · Conquest at 70–120k CP',
      job === 'cleric'
        ? 'Summon Resurrection appeared in 7 of 9 recorded loadouts, Absolution in 1. Take the revive for Normal groups. Favor Absolution when extra healing matters more or revives are limited.'
        : 'Focused Defense appeared in 6 of 11 recorded loadouts, Healing Touch in 2. All 11 had a Cleric in the party. The extra heal for parties without a Cleric is a recommendation.',
    ],
    [
      'Questlog · Six Stigmas at 210k+ CP',
      job === 'cleric'
        ? 'All 13 six-slot Clerics had Earth Punishment, Prayer of Amplification and Noble Aura. 10 had Light of Protection. Salvation appeared in 6, while Summon Resurrection, Voice of Doom and Yustiel’s Power each appeared in 5.'
        : 'All 4 six-slot Chanters had Undefeated Mantra, Power of the Storm, Guardian Blessing and Tempest’s Call. 3 had Marchutan’s Wrath and 2 had Focused Defense.',
    ],
    [
      'Questlog · All activities, Dec 24',
      job === 'cleric'
        ? 'Weekly class data below 145k CP, Asia (1,533) and Global (8,229). Summon Resurrection was learned by 56.6% and 46.6%, compared with 22.1% and 25.7% for Absolution.'
        : 'Weekly class data below 145k CP, Asia (2,401) and Global (9,821). Focused Defense was learned by 55.0% and 41.7%, compared with 7.6% and 8.3% for Healing Touch.',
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
        Conquest uses Asia Normal final-boss DPS rankings from Dec 17–23, including earlier patches. This favors
        successful runs. Only uploaders shared loadouts. Just 2 Clerics and 3 Chanters in the damage sample were at
        70–80k CP. Nightmare uses four slots from a public build plus two suggestions. PvP Farm adapts Conquest for
        packs.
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
