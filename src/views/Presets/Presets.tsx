import { Button, Flex, Image, Stack, Tabs, Text } from '@chakra-ui/react'
import { PageHeader } from 'components/layouts'
import { useSearchParams } from 'react-router-dom'

import { JOBS, MODES } from './data'
import { Guide } from './Guide'
import { getPreset } from './planner'
import { Setup } from './Setup'
import { Skills } from './Skills'
import { Stigmas } from './Stigmas'

const SECTIONS = {
  setup: 'Setup',
  skills: 'Skills',
  stigma: 'Stigma',
  party: 'Party & notes',
}

export default function Presets() {
  const [params, setParams] = useSearchParams()
  const preset = getPreset(params.get('class'), params.get('mode'))
  const { job, mode } = preset
  const tab = params.get('tab')
  const section = tab && Object.hasOwn(SECTIONS, tab) ? tab : 'setup'
  function handleNavigate(key: 'class' | 'mode' | 'tab', value: string) {
    // A second click can arrive before React renders the previous navigation.
    const next = new URLSearchParams(window.location.search)
    if (next.get(key) === value) return
    next.set(key, value)
    setParams(next)
  }
  return (
    <Stack gap={4}>
      <PageHeader context="Global S2 · Dec 23, 2026 · Lv45" title="Presets" />
      <Flex align="center" gap={3} justify="space-between" wrap="wrap">
        <Flex aria-label="Class" gap={2} role="group" w={{ base: 'full', md: 'auto' }}>
          {Object.entries(JOBS).map(([id, name]) => (
            <Button
              aria-pressed={job === id}
              flex={1}
              justifyContent="start"
              key={id}
              minH={16}
              minW={{ base: 0, sm: 48 }}
              onClick={() => handleNavigate('class', id)}
              overflow="hidden"
              position="relative"
              px={{ base: 2, sm: 3 }}
              variant={job === id ? 'surface' : 'outline'}
            >
              <Image alt="" boxSize={{ base: 6, sm: 8 }} src={'/skills/ut_class_' + id + '_large.webp'} />
              <Text as="span" textStyle="titleCompact">
                {name}
              </Text>
              <Image
                alt=""
                h="full"
                objectFit="cover"
                objectPosition="top"
                position="absolute"
                right={0}
                src={'/skills/' + id + '.webp'}
                top={0}
                w={{ base: 12, sm: 20 }}
              />
            </Button>
          ))}
        </Flex>
        <Flex aria-label="Activity" flexWrap="wrap" gap={1} role="group">
          {Object.entries(MODES).map(([id, label]) => (
            <Button
              aria-pressed={mode === id}
              color={mode === id ? 'primary.fg' : 'fg.muted'}
              key={id}
              onClick={() => handleNavigate('mode', id)}
              size={{ base: 'xs', sm: 'sm' }}
              variant={mode === id ? 'subtle' : 'ghost'}
            >
              {label}
            </Button>
          ))}
        </Flex>
      </Flex>
      <Tabs.Root
        lazyMount
        onValueChange={({ value }) => handleNavigate('tab', value)}
        unmountOnExit
        value={section}
        variant="planner"
      >
        <Flex align="center" gap={3} justify="space-between" wrap="wrap">
          <Tabs.List aria-label="Preset details">
            {Object.entries(SECTIONS).map(([value, label]) => (
              <Tabs.Trigger key={value} value={value}>
                {label}
              </Tabs.Trigger>
            ))}
            <Tabs.Indicator />
          </Tabs.List>
          <Text color="fg.muted" textStyle="actionCompact">
            {JOBS[job] + ' · ' + preset.focus}
          </Text>
        </Flex>
        <Tabs.Content value="setup">
          <Setup preset={preset} />
        </Tabs.Content>
        <Tabs.Content value="skills">
          <Skills preset={preset} />
        </Tabs.Content>
        <Tabs.Content value="stigma">
          <Stigmas preset={preset} />
        </Tabs.Content>
        <Tabs.Content value="party">
          <Guide job={job} />
        </Tabs.Content>
      </Tabs.Root>
    </Stack>
  )
}
