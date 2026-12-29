import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown'
import KeyboardArrowUp from '@mui/icons-material/KeyboardArrowUp'
import { IconButton, Stack } from '@mui/material'

type MoveArrowsProps = {
  trackingId: string
  // missing when there is no place to move to
  onMoveUp?: () => void
  onMoveDown?: () => void
}

// one tap moves a stop up or down, easier than dragging on a phone
function MoveArrows({ trackingId, onMoveUp, onMoveDown }: MoveArrowsProps) {
  return (
    <Stack>
      <IconButton
        size="small"
        aria-label={`Move ${trackingId} up`}
        disabled={!onMoveUp}
        onClick={onMoveUp}
        sx={{ p: 0.25 }}
      >
        <KeyboardArrowUp fontSize="small" />
      </IconButton>
      <IconButton
        size="small"
        aria-label={`Move ${trackingId} down`}
        disabled={!onMoveDown}
        onClick={onMoveDown}
        sx={{ p: 0.25 }}
      >
        <KeyboardArrowDown fontSize="small" />
      </IconButton>
    </Stack>
  )
}

export default MoveArrows
