import { useSortable } from '@dnd-kit/sortable'
import DragIndicatorIcon from '@mui/icons-material/DragIndicator'
import { Box, TableCell, useMediaQuery, type Theme } from '@mui/material'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { columns, type ColumnId } from './columns'

const smallestWidth = 100

type ColumnHeaderProps = {
  id: ColumnId
  width: number
  onResize: (id: ColumnId, width: number) => void
}

// heading that can be dragged to a new place, its right edge changes the width
function ColumnHeader({ id, width, onResize }: ColumnHeaderProps) {
  const column = columns[id]
  // on a phone a swipe should scroll the table, not move columns
  const isPhone = useMediaQuery((theme: Theme) => theme.breakpoints.down('sm'), { noSsr: true })
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
  })

  // follows the mouse until the button is released
  function startResize(event: ReactPointerEvent) {
    event.preventDefault()
    const startX = event.clientX

    function resize(moveEvent: PointerEvent) {
      onResize(id, Math.max(smallestWidth, width + moveEvent.clientX - startX))
    }
    function stop() {
      window.removeEventListener('pointermove', resize)
      window.removeEventListener('pointerup', stop)
    }
    window.addEventListener('pointermove', resize)
    window.addEventListener('pointerup', stop)
  }

  return (
    <TableCell
      ref={setNodeRef}
      // only the heading slides while dragging, moving every cell too made it slow
      style={{
        transform: transform ? `translateX(${transform.x}px)` : undefined,
        transition,
        opacity: isDragging ? 0.6 : 1,
        zIndex: isDragging ? 3 : undefined,
      }}
      align={column.align}
      sx={{ width }}
    >
      {isPhone ? (
        column.label
      ) : (
        <Box
          component="span"
          {...attributes}
          {...listeners}
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 0.5,
            cursor: isDragging ? 'grabbing' : 'grab',
            touchAction: 'none',
          }}
        >
          <DragIndicatorIcon sx={{ fontSize: 16, color: 'grey.500' }} />
          {column.label}
        </Box>
      )}
      <Box
        component="span"
        role="separator"
        aria-label={`Resize ${column.label}`}
        onPointerDown={startResize}
        sx={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: 8,
          height: '100%',
          cursor: 'col-resize',
          touchAction: 'none',
          '&:hover': { bgcolor: 'primary.light' },
        }}
      />
    </TableCell>
  )
}

export default ColumnHeader
