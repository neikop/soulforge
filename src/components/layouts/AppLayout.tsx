import { Box, Button, Grid, HStack, Image, SkipNavLink, Stack, Text } from '@chakra-ui/react'
import { ColorModeButton } from 'components/app'
import { Skeleton } from 'components/ui'
import { Suspense, useEffect } from 'react'
import { FiBookOpen, FiCheckSquare, FiGrid, FiLayers } from 'react-icons/fi'
import { matchPath, NavLink, Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { appRoutes } from 'routes'

const NAV_ITEMS = [
  { icon: FiGrid, ...appRoutes.home },
  { icon: FiLayers, ...appRoutes.arcana },
  { icon: FiCheckSquare, ...appRoutes.genusInsight },
  {
    icon: () => <Image alt="" borderRadius="sm" boxSize={4} src="/skills/icon_co_skill_002.webp" />,
    ...appRoutes.presets,
  },
]

/** Shared app shell with persistent planner navigation, theme controls and a responsive workspace. */
export default function AppLayout() {
  const { hash, pathname } = useLocation()
  const activeNavIndex = NAV_ITEMS.findIndex(({ path }) => matchPath(path, pathname))

  const navigationType = useNavigationType()
  const pageLabel = NAV_ITEMS[activeNavIndex]?.label ?? appRoutes.components.label
  useEffect(() => {
    document.title = pageLabel + ' · Soulforge'
    if (navigationType !== 'POP' && !hash) window.scrollTo(0, 0)
  }, [hash, pageLabel, navigationType])

  return (
    <Grid
      alignContent="start"
      bg="bg.page"
      color="fg.default"
      justifyItems="center"
      minH="100vh"
      templateColumns="minmax(0, 1fr)"
    >
      <SkipNavLink id="main">Skip to content</SkipNavLink>
      <Grid
        _print={{ display: 'none' }}
        as="header"
        bg="bg.page"
        borderBottomColor="border.default"
        borderBottomWidth="1px"
        justifyItems="center"
        position="sticky"
        top={0}
        w="full"
        zIndex="sticky"
      >
        <Grid
          alignItems="center"
          columnGap={{ base: 4, md: 10 }}
          maxW="workspace"
          px={{ base: 3, md: 5, lg: 6 }}
          py={{ base: 3, md: 4 }}
          rowGap={3}
          templateColumns={{ base: 'minmax(0, 1fr) auto', lg: 'auto minmax(0, max-content) minmax(0, 1fr)' }}
          w="full"
        >
          <HStack gap={3}>
            <Image alt="" boxSize={10} flexShrink={0} src="/soulforge.svg" />
            <Stack gap={0}>
              <Text textStyle="title">Soulforge</Text>
              <Text color="fg.muted" textStyle="bodyCompact">
                AION 2 · Planner
              </Text>
            </Stack>
          </HStack>

          <Grid
            aria-label="Soulforge navigation"
            as="nav"
            bg="bg.subtle"
            borderColor="border.default"
            borderRadius="md"
            borderWidth="1px"
            css={{ '--nav-gap': '{spacing.1}' }}
            gap="var(--nav-gap)"
            gridColumn={{ base: '1 / -1', lg: '2' }}
            gridRow={{ base: '2', lg: '1' }}
            p={1}
            templateColumns={`repeat(${NAV_ITEMS.length}, minmax(0, 1fr))`}
          >
            <Box
              _motionReduce={{ transition: 'none' }}
              aria-hidden="true"
              bg="primary.subtle"
              borderRadius="sm"
              gridArea="1 / 1"
              opacity={activeNavIndex < 0 ? 0 : 1}
              pointerEvents="none"
              transform={`translateX(calc(${activeNavIndex * 100}% + ${activeNavIndex} * var(--nav-gap)))`}
              transitionDuration="moderate"
              transitionProperty="transform"
              transitionTimingFunction="ease-in-out"
            />
            {NAV_ITEMS.map(({ icon: ItemIcon, label, path }, index) => {
              const isActive = activeNavIndex === index

              return (
                <Button
                  _active={{ bg: 'primary.solid', color: 'primary.contrast' }}
                  _focusVisible={{ outlineColor: 'primary.focusRing' }}
                  _hover={{ bg: 'bg.hover', color: 'fg.default' }}
                  asChild
                  bg="transparent"
                  color={isActive ? 'primary.fg' : 'fg.muted'}
                  gridArea={`1 / ${index + 1}`}
                  key={path}
                  minW={0}
                  position="relative"
                  px={{ base: 1, md: 3.5 }}
                  size={{ base: 'xs', md: 'md' }}
                  textAlign="center"
                  variant="ghost"
                  whiteSpace={{ base: 'normal', md: 'nowrap' }}
                >
                  <NavLink to={path}>
                    <Box aria-hidden="true" as="span" display={{ base: 'none', sm: 'inline-flex' }}>
                      <ItemIcon />
                    </Box>
                    {label}
                  </NavLink>
                </Button>
              )
            })}
          </Grid>
          <HStack gap={1} gridColumn={{ base: '2', lg: '3' }} gridRow="1" justifySelf="end">
            <Button
              aria-label={appRoutes.components.label}
              asChild
              color={matchPath(appRoutes.components.path, pathname) ? 'primary.fg' : 'fg.muted'}
              size="sm"
              title="Component guide"
              variant="ghost"
            >
              <NavLink to={appRoutes.components.path}>
                <FiBookOpen aria-hidden="true" />
                <Text as="span" display={{ base: 'none', lg: 'inline' }}>
                  {appRoutes.components.label}
                </Text>
              </NavLink>
            </Button>
            <ColorModeButton />
          </HStack>
        </Grid>
      </Grid>

      <Box
        _print={{ p: 0 }}
        as="main"
        id="main"
        maxW="workspace"
        minW={0}
        pb={12}
        pt={{ base: 5, md: 7 }}
        px={{ base: 3, md: 5, lg: 6 }}
        tabIndex={-1}
        w="full"
      >
        <Suspense
          fallback={
            <Stack aria-busy="true" aria-label="Loading page" gap={6} minH="60vh" role="status">
              <Skeleton height={24} />
              <Skeleton height="60vh" />
            </Stack>
          }
        >
          <Box
            _motionReduce={{ animation: 'none' }}
            animationDuration="moderate"
            animationName="fade-in"
            key={pathname}
          >
            <Outlet />
          </Box>
        </Suspense>
      </Box>
    </Grid>
  )
}
