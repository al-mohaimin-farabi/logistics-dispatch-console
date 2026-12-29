import { Box, Stack, Typography } from '@mui/material'
import type { ReactNode } from 'react'

type EmptyStateProps = {
  icon: ReactNode
  title: string
  message: string
  // a button that helps, if there is one
  children?: ReactNode
}

// shown in the middle of a place that has nothing to list
function EmptyState({ icon, title, message, children }: EmptyStateProps) {
  return (
    <Stack
      spacing={1}
      sx={{
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        px: 2,
        py: 4,
      }}
    >
      <Box sx={{ display: 'flex', color: 'grey.400', '& svg': { fontSize: 48 } }}>{icon}</Box>
      <Typography variant="subtitle1" component="p" sx={{ fontWeight: 700 }}>
        {title}
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 320 }}>
        {message}
      </Typography>
      {children}
    </Stack>
  )
}

export default EmptyState
