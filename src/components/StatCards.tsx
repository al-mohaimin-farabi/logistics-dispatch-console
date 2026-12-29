import { Box, ButtonBase, Stack, Typography } from '@mui/material'
import { amber, blueGrey, green, red } from '@mui/material/colors'
import type { ReactNode } from 'react'

// soft background and icon colour, the same colour family as the status chips
const tones = {
  petrol: { icon: 'primary.main', background: '#e6f0f1' },
  grey: { icon: 'text.secondary', background: blueGrey[50] },
  amber: { icon: 'warning.dark', background: amber[50] },
  green: { icon: 'success.main', background: green[50] },
  red: { icon: 'error.main', background: red[50] },
}

// equal columns that may shrink, so long text is cut instead of pushing
function toColumns(count: number) {
  return `repeat(${count}, minmax(0, 1fr))`
}

type StatRowProps = {
  perLine: { xs: number; sm: number; lg?: number }
  children: ReactNode
}

// lays the cards out in equal columns
export function StatRow({ perLine, children }: StatRowProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: toColumns(perLine.xs),
          sm: toColumns(perLine.sm),
          lg: toColumns(perLine.lg ?? perLine.sm),
        },
        gap: 1.5,
      }}
    >
      {children}
    </Box>
  )
}

type StatCardProps = {
  icon: ReactNode
  tone: keyof typeof tones
  label: string
  value: string | number
  valueColor?: string
  // a card with onClick is a button
  isSelected?: boolean
  onClick?: () => void
  children?: ReactNode
}

// one number with its name
export function StatCard({
  icon,
  tone,
  label,
  value,
  valueColor,
  isSelected,
  onClick,
  children,
}: StatCardProps) {
  const style = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    justifyContent: 'flex-start',
    textAlign: 'left',
    minWidth: 0,
    px: 2,
    py: 1.5,
    bgcolor: tones[tone].background,
    border: 1,
    borderColor: 'divider',
    borderRadius: 1,
  }

  const content = (
    <>
      <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
        <Box sx={{ display: 'flex', color: tones[tone].icon, '& svg': { fontSize: 18 } }}>
          {icon}
        </Box>
        <Typography variant="body2" noWrap sx={{ color: 'text.secondary' }}>
          {label}
        </Typography>
      </Stack>
      <Typography
        variant="h5"
        component="p"
        noWrap
        sx={{
          color: valueColor,
          fontVariantNumeric: 'tabular-nums',
          fontSize: { xs: '1.25rem', sm: '1.5rem' },
        }}
      >
        {value}
      </Typography>
      {children}
    </>
  )

  if (!onClick) {
    return <Box sx={style}>{content}</Box>
  }

  return (
    <ButtonBase
      component="div"
      onClick={onClick}
      aria-pressed={isSelected}
      sx={{
        ...style,
        // darkens whatever colour the card has
        transition: 'filter 150ms',
        '&:hover': { filter: 'brightness(0.96)' },
        '&.Mui-focusVisible': { filter: 'brightness(0.91)' },
        // dark edge around the status that the table is showing
        borderColor: isSelected ? 'primary.main' : 'divider',
        boxShadow: (theme) =>
          isSelected ? `inset 0 0 0 1px ${theme.palette.primary.main}` : 'none',
      }}
    >
      {content}
    </ButtonBase>
  )
}
