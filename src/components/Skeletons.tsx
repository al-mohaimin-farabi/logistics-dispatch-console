import { Box, Grid, Skeleton, Stack } from '@mui/material'
import { homePaths, pageWidths } from '../features/auth/roles'
import { StatRow } from './StatCards'

// grey shapes where the number cards will be
function CardsSkeleton({ count, height }: { count: number; height: number }) {
  return (
    <StatRow perLine={count === 6 ? { xs: 2, sm: 3, lg: 6 } : { xs: 1, sm: 3 }}>
      {Array.from({ length: count }, (_, index) => (
        <Skeleton key={index} variant="rounded" height={height} />
      ))}
    </StatRow>
  )
}

// grey shapes of the admin page: cards, board, filters and table rows
export function AdminSkeleton() {
  return (
    <Stack spacing={3} role="status" aria-label="Loading shipments">
      <CardsSkeleton count={6} height={98} />
      <Grid container spacing={1.5}>
        {[1, 2].map((side) => (
          <Grid key={side} size={{ xs: 12, md: 6 }}>
            <Skeleton variant="rounded" height={360} />
          </Grid>
        ))}
      </Grid>
      <Stack spacing={1}>
        <Skeleton variant="rounded" height={110} />
        {[1, 2, 3, 4, 5, 6].map((row) => (
          <Skeleton key={row} variant="rounded" height={44} />
        ))}
      </Stack>
    </Stack>
  )
}

// grey shapes of the driver page: cards and the stops
export function DriverSkeleton() {
  return (
    <Stack spacing={3} role="status" aria-label="Loading shipments">
      <CardsSkeleton count={3} height={88} />
      <Stack spacing={1.5}>
        {[1, 2, 3].map((stop) => (
          <Skeleton key={stop} variant="rounded" height={72} />
        ))}
      </Stack>
    </Stack>
  )
}

// grey shapes of a page with its top bar, while the login is checked
function PageSkeleton({ pathname }: { pathname: string }) {
  return (
    <Box>
      <Skeleton variant="rectangular" sx={{ height: { xs: 56, sm: 64 } }} />
      <Box
        sx={{
          p: { xs: 1.5, sm: 3 },
          maxWidth: pathname === homePaths.user ? pageWidths.user : pageWidths.admin,
          mx: 'auto',
        }}
      >
        <Skeleton width={220} height={40} />
        <Skeleton width={180} sx={{ mb: 2 }} />
        {pathname === homePaths.user ? <DriverSkeleton /> : <AdminSkeleton />}
      </Box>
    </Box>
  )
}

// the grey shapes for the page at this address
export function RouteSkeleton({ pathname }: { pathname: string }) {
  return pathname === '/login' ? <LoginSkeleton /> : <PageSkeleton pathname={pathname} />
}

// grey shape of the login card, about the same size as the real one
function LoginSkeleton() {
  return (
    <Box
      role="status"
      aria-label="Loading"
      sx={{
        minHeight: '100dvh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
        bgcolor: 'grey.100',
      }}
    >
      <Skeleton variant="rounded" height={560} sx={{ width: '100%', maxWidth: 420 }} />
    </Box>
  )
}
