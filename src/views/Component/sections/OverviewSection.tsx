import { Accordion, Badge, Box, Button, Checkbox, HStack, SimpleGrid, Stack, Tabs, Text } from '@chakra-ui/react'
import { Switch } from 'components/ui'
import { useState } from 'react'
import { FiCheck } from 'react-icons/fi'

import { DocsCard, SectionHeading } from '../shared'

export function OverviewSection() {
  const [selectedStats, setSelectedStats] = useState<Record<string, boolean>>({ owned: true, 'number-aplus': true })

  function handleToggleStat(key: string) {
    setSelectedStats((previous) => ({ ...previous, [key]: !previous[key] }))
  }

  return (
    <Stack gap={5} id="overview">
      <SectionHeading
        eyebrow="Overview"
        subtitle="A shared navy and cyan palette, compact spacing and clear type hierarchy keep every screen consistent."
        title="One system across every screen"
      />

      <SimpleGrid columns={{ base: 1, lg: 3 }} gap={5}>
        <DocsCard title="Layout">
          <Text color="fg.subtle" textStyle="body">
            Every page uses the same header, navigation and workspace width. Tables scroll within their own surface on
            smaller screens.
          </Text>
        </DocsCard>

        <DocsCard title="Typography">
          <Text color="fg.subtle" textStyle="body">
            Titles use bold, labels use mid and supporting text uses normal. Compact text roles keep planner tables
            readable.
          </Text>
        </DocsCard>

        <DocsCard title="Color">
          <Text color="fg.subtle" textStyle="body">
            Cyan marks active controls. Gold, green, purple and blue identify priority tiers. Both light and dark modes
            use the same roles.
          </Text>
        </DocsCard>
      </SimpleGrid>

      <DocsCard title="Planner controls">
        <Tabs.Root defaultValue="priorities" variant="planner">
          <Tabs.List aria-label="Planner control example">
            <Tabs.Indicator />
            <Tabs.Trigger value="priorities">Priorities</Tabs.Trigger>
            <Tabs.Trigger value="progress">Progress</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="priorities">
            <HStack flexWrap="wrap" gap={3}>
              {(['top', 's', 'aplus', 'a'] as const).map((tone, index) => (
                <Button
                  aria-pressed={selectedStats[tone] === true}
                  data-tone={tone}
                  key={tone}
                  onClick={() => handleToggleStat(tone)}
                  variant="stat"
                >
                  {['S+', 'S', 'A+', 'A'][index]} · Stat option
                  {selectedStats[tone] && <FiCheck aria-hidden="true" data-checkmark="" />}
                </Button>
              ))}
              <Button
                aria-pressed={selectedStats.owned === true}
                data-tone="s"
                onClick={() => handleToggleStat('owned')}
                variant="stat"
              >
                Owned stat
                {selectedStats.owned && <FiCheck aria-hidden="true" data-checkmark="" />}
              </Button>
              <Button data-tone="a" disabled variant="stat">
                Unavailable stat
              </Button>
            </HStack>
          </Tabs.Content>
          <Tabs.Content value="progress">
            <Text color="fg.muted" textStyle="body">
              Check a target below to preview its completed state.
            </Text>
          </Tabs.Content>
        </Tabs.Root>
        <SimpleGrid columns={{ base: 1, md: 3 }} gap={3}>
          <Checkbox.Root data-tone="top" variant="target">
            <Checkbox.HiddenInput />
            <Checkbox.Control>
              <Checkbox.Indicator />
            </Checkbox.Control>
            <Checkbox.Label>Target to keep · S+</Checkbox.Label>
          </Checkbox.Root>
          <Checkbox.Root data-tone="s" defaultChecked variant="target">
            <Checkbox.HiddenInput />
            <Checkbox.Control>
              <Checkbox.Indicator />
            </Checkbox.Control>
            <Checkbox.Label>Completed target · S</Checkbox.Label>
          </Checkbox.Root>
          <Checkbox.Root data-tone="a" disabled variant="target">
            <Checkbox.HiddenInput />
            <Checkbox.Control>
              <Checkbox.Indicator />
            </Checkbox.Control>
            <Checkbox.Label>Unavailable target · A</Checkbox.Label>
          </Checkbox.Root>
        </SimpleGrid>
      </DocsCard>
      <DocsCard title="Target rows">
        <Stack gap={1}>
          {(['skill', 'aplus', 'top'] as const).map((tone, index) => (
            <Button
              aria-pressed={Boolean(selectedStats['number-' + tone])}
              data-tone={tone}
              disabled={index === 2}
              key={tone}
              onClick={() => handleToggleStat('number-' + tone)}
              variant="numberedRow"
            >
              <Text as="span" data-number="">
                {index + 1}
              </Text>
              {['First option', 'Second option', 'Unavailable option'][index]}
            </Button>
          ))}
        </Stack>
        <Stack data-tone="s" gap={1} layerStyle="tierCard" p={2}>
          {(['s', 'pvp'] as const).map((tone) => (
            <Button
              aria-pressed={Boolean(selectedStats['row-' + tone])}
              data-tone={tone}
              key={tone}
              onClick={() => handleToggleStat('row-' + tone)}
              variant="targetRow"
            >
              <Text as="span">{tone === 's' ? 'Primary target' : 'PvP target'}</Text>
              <Text as="span" textStyle="meta">
                1–3%
              </Text>
              {selectedStats['row-' + tone] && <FiCheck aria-hidden="true" />}
            </Button>
          ))}
        </Stack>
      </DocsCard>
      <DocsCard title="Collapsible sections">
        <Text color="fg.muted" textStyle="bodyCompact">
          Section headers provide a full hover and focus area. Enter or Space toggles a section. Arrow keys move between
          headers. Spaced cards use no dividers. Expand and collapse use the theme's slow timing and respect reduced
          motion. Independent actions stay outside the trigger.
        </Text>
        <Accordion.Root collapsible defaultValue={['visibility']} multiple>
          <Accordion.Item value="visibility">
            <Box as="h3">
              <Accordion.ItemTrigger>
                <Accordion.ItemIndicator />
                <Text as="span" flex={1}>
                  Visibility
                </Text>
                <Badge>2</Badge>
              </Accordion.ItemTrigger>
            </Box>
            <Accordion.ItemContent>
              <Accordion.ItemBody>
                <Stack align="start" gap={1}>
                  <Switch defaultChecked size="sm">
                    Show names
                  </Switch>
                  <Switch size="sm">Show borders</Switch>
                  <Switch disabled size="sm">
                    Unavailable option
                  </Switch>
                  <Switch defaultChecked readOnly size="sm">
                    Locked option
                  </Switch>
                </Stack>
              </Accordion.ItemBody>
            </Accordion.ItemContent>
          </Accordion.Item>
          <Accordion.Item value="progress">
            <Box as="h3">
              <Accordion.ItemTrigger>
                <Accordion.ItemIndicator />
                <Text as="span" flex={1}>
                  Progress
                </Text>
              </Accordion.ItemTrigger>
            </Box>
            <Accordion.ItemContent>
              <Accordion.ItemBody>
                Multiple sections can remain open. Closing a section keeps its controls mounted.
              </Accordion.ItemBody>
            </Accordion.ItemContent>
          </Accordion.Item>
          <Accordion.Item disabled value="unavailable">
            <Box as="h3">
              <Accordion.ItemTrigger>
                <Accordion.ItemIndicator />
                <Text as="span" flex={1}>
                  Unavailable section
                </Text>
              </Accordion.ItemTrigger>
            </Box>
            <Accordion.ItemContent>
              <Accordion.ItemBody>This section is disabled.</Accordion.ItemBody>
            </Accordion.ItemContent>
          </Accordion.Item>
        </Accordion.Root>
      </DocsCard>
    </Stack>
  )
}
