import { Box, Skeleton, Stack } from '@mui/material'

const rows = [1, 2, 3, 4, 5, 6]

// grey shapes of the filters and table while shipments load
export function ShipmentsSkeleton() {
  return (
    <Stack spacing={1} role="status" aria-label="Loading shipments">
      <Skeleton variant="rounded" height={64} />
      <Skeleton variant="rounded" height={48} />
      {rows.map((row) => (
        <Skeleton key={row} variant="rounded" height={44} />
      ))}
    </Stack>
  )
}

// grey shapes of a page with a top bar, while the login is checked
export function PageSkeleton() {
  return (
    <Box>
      <Skeleton variant="rectangular" sx={{ height: { xs: 56, sm: 64 } }} />
      <Box sx={{ p: { xs: 1.5, sm: 3 } }}>
        <Skeleton width={220} height={40} />
        <Skeleton width={180} sx={{ mb: 2 }} />
        <ShipmentsSkeleton />
      </Box>
    </Box>
  )
}

// grey shape of the login card
export function LoginSkeleton() {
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
      }}
    >
      <Skeleton variant="rounded" height={460} sx={{ width: '100%', maxWidth: 400 }} />
    </Box>
  )
}
