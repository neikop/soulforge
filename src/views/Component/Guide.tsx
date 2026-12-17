import { Box, Grid, HStack, Link, Stack, Text } from '@chakra-ui/react'
import { PageHeader } from 'components/layouts'
import { useEffect, useState } from 'react'

import { guideSections } from './constants'
import {
  ButtonSection,
  DatePickerSection,
  FeedbackSection,
  FileUploadSection,
  FormSection,
  InputSection,
  OverlaySection,
  OverviewSection,
  PaginationSection,
  SelectSection,
  SharedUiSection,
  SkeletonSection,
  TableSection,
  TokenSection,
  TypographySection,
} from './sections'

const Guide = () => {
  const [activeSectionId, setActiveSectionId] = useState<(typeof guideSections)[number]['id']>(guideSections[0].id)

  useEffect(() => {
    const sections = guideSections.flatMap(({ id }) => {
      const element = document.getElementById(id)
      return element ? [{ id, element }] : []
    })

    function updateActiveSection() {
      const threshold = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 1
      let nextActiveSection: (typeof guideSections)[number]['id'] = guideSections[0].id

      for (const section of sections) {
        if (section.element.getBoundingClientRect().top <= threshold) {
          nextActiveSection = section.id
        } else {
          break
        }
      }

      setActiveSectionId(nextActiveSection)
    }

    const anchor = sections.find(({ id }) => '#' + id === window.location.hash)
    anchor?.element.scrollIntoView()
    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  return (
    <Stack gap={{ base: 5, md: 6 }}>
      <PageHeader context="Design system" title="Component Guide" />
      <Grid
        alignItems="start"
        gap={{ base: 8, xl: 10 }}
        templateColumns={{ base: 'minmax(0, 1fr)', xl: 'minmax(0, 1fr) 17rem' }}
      >
        <Stack gap={{ base: 8, md: 10 }}>
          <OverviewSection />
          <TypographySection />
          <SkeletonSection />
          <ButtonSection />
          <InputSection />
          <SelectSection />
          <DatePickerSection />
          <FileUploadSection />
          <TableSection />
          <PaginationSection />
          <FeedbackSection />
          <OverlaySection />
          <SharedUiSection />
          <TokenSection />
          <FormSection />
        </Stack>

        <Stack
          aria-label="Component guide sections"
          as="nav"
          display={{ base: 'none', xl: 'flex' }}
          position="sticky"
          top="28"
        >
          <Stack gap={4} layerStyle="panel" maxH="calc(100vh - 8rem)" overflowY="auto" p={4}>
            <Text color="fg.subtle" textStyle="meta">
              On this page
            </Text>

            <Stack gap={2}>
              {guideSections.map((section) => (
                <Link
                  _hover={{ color: 'primary.main', textDecoration: 'none' }}
                  alignSelf="flex-start"
                  aria-current={activeSectionId === section.id ? 'location' : undefined}
                  color={activeSectionId === section.id ? 'primary.main' : 'fg.muted'}
                  display="inline-flex"
                  href={`#${section.id}`}
                  key={section.id}
                  textDecoration="none"
                >
                  <HStack
                    _hover={{ background: 'primary.surface' }}
                    background={activeSectionId === section.id ? 'primary.surface' : 'bg.canvas'}
                    borderRadius="md"
                    gap={3}
                    px={3}
                    py={2}
                  >
                    <Text color={activeSectionId === section.id ? 'primary.main' : 'fg.subtle'} textStyle="meta">
                      {section.order}
                    </Text>
                    <Text textStyle="title">{section.label}</Text>
                  </HStack>
                </Link>
              ))}
            </Stack>
          </Stack>
        </Stack>

        <Box h="50vh" />
      </Grid>
    </Stack>
  )
}

export default Guide
