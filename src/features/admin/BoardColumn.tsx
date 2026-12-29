import { useDroppable } from '@dnd-kit/core'
import SearchOffIcon from '@mui/icons-material/SearchOff'
import { Box, Chip, Paper, Stack, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import EmptyState from '../../components/EmptyState'
import { hoverColor } from '../shipments/colors'

type BoardColumnProps = {
  id: 'pool' | 'queue'
  title: string
  shown: number
  total: number
  // what an empty column says
  emptyIcon: ReactNode
  emptyTitle: string
  emptyText: string
  children: ReactNode
}

// one side of the board, lights up when a card is over it
function BoardColumn({
  id,
  title,
  shown,
  total,
  emptyIcon,
  emptyTitle,
  emptyText,
  children,
}: BoardColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id })

  return (
    <Paper variant="outlined" sx={{ p: 1.5, height: '100%' }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 1 }}>
        <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 700 }}>
          {title}
        </Typography>
        <Chip size="small" label={shown === total ? total : `${shown} of ${total}`} />
      </Stack>

      <Box
        ref={setNodeRef}
        data-testid={id}
        sx={{
          height: 300,
          overflowY: 'auto',
          p: 1,
          borderRadius: 1,
          border: '2px dashed',
          borderColor: isOver ? 'primary.main' : 'transparent',
          bgcolor: isOver ? hoverColor : 'grey.100',
        }}
      >
        <Stack spacing={1}>{children}</Stack>
        {shown === 0 && total === 0 && (
          <EmptyState icon={emptyIcon} title={emptyTitle} message={emptyText} />
        )}
        {shown === 0 && total > 0 && (
          <EmptyState
            icon={<SearchOffIcon />}
            title="No match"
            message="Try another board search or priority."
          />
        )}
      </Box>
    </Paper>
  )
}

export default BoardColumn
