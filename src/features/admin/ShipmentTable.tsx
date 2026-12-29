import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  horizontalListSortingStrategy,
  SortableContext,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable'
import PushPinIcon from '@mui/icons-material/PushPin'
import RestartAltIcon from '@mui/icons-material/RestartAlt'
import {
  Box,
  Button,
  IconButton,
  Paper,
  Snackbar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from '@mui/material'
import { useEffect, useRef, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { rowHintChanged } from '../settings/settingsSlice'
import type { Shipment } from '../shipments/types'
import ColumnHeader from './ColumnHeader'
import type { ColumnId } from './columns'
import ShipmentRow from './ShipmentRow'
import { pinnedLeft, pinnedRight } from './tableStyles'
import { useColumnSettings } from './useColumnSettings'

const doubleClickTime = 500
const trackingWidth = 125
const actionsWidth = 100

// all shipments, scrolls sideways on small screens
function ShipmentTable({ shipments }: { shipments: Shipment[] }) {
  const { order, widths, isChanged, moveColumn, resizeColumn, resetColumns } = useColumnSettings()
  const [isHintOpen, setIsHintOpen] = useState(false)
  const hintTimer = useRef<number>(undefined)
  const showRowHint = useAppSelector((state) => state.settings.showRowHint)
  const dispatch = useAppDispatch()

  // the waiting tip is dropped if the table is closed
  useEffect(() => () => window.clearTimeout(hintTimer.current), [])
  // a drag starts after 5px, so a normal click does nothing
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  let tableWidth = trackingWidth + actionsWidth
  order.forEach((id) => {
    tableWidth += widths[id]
  })

  // a single click shows the tip, a double click cancels it
  function handleRowClick(clickCount: number) {
    window.clearTimeout(hintTimer.current)
    // no tip on touch screens, there is no double click
    const hasMouse = window.matchMedia('(pointer: fine)').matches
    if (clickCount > 1 || !hasMouse || !showRowHint) {
      setIsHintOpen(false)
      return
    }
    // waits, because this click may be the first half of a double click
    hintTimer.current = window.setTimeout(() => setIsHintOpen(true), doubleClickTime)
  }

  // turns the tip off, the account menu can turn it on again
  function hideHintForever() {
    dispatch(rowHintChanged(false))
    setIsHintOpen(false)
  }

  // moves the dragged column to where it was dropped
  function handleDragEnd({ active, over }: DragEndEvent) {
    if (over && active.id !== over.id) {
      moveColumn(active.id as ColumnId, over.id as ColumnId)
    }
  }

  return (
    <>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={order} strategy={horizontalListSortingStrategy}>
          {/* phones scroll the whole page instead of a small box inside it */}
          <TableContainer component={Paper} variant="outlined" sx={{ maxHeight: { sm: '70vh' } }}>
            {/* fixed layout, so long text can not stretch a column */}
            <Table
              stickyHeader
              size="small"
              sx={{
                tableLayout: 'fixed',
                minWidth: tableWidth,
                // line between columns, on the left so a sticky heading can not paint over it
                '& > thead > tr > th:not(:first-of-type), & > tbody > tr > td:not(:first-of-type)':
                  {
                    borderLeft: 1,
                    borderLeftColor: 'divider',
                  },
              }}
            >
              <TableHead
                sx={{
                  '& th': { bgcolor: 'grey.200', color: 'grey.700', fontWeight: 700, py: 1.5 },
                }}
              >
                <TableRow>
                  {/* corner cells stay above both the header and the pinned column */}
                  <TableCell
                    sx={{
                      ...pinnedLeft,
                      zIndex: 3,
                      px: { xs: 1, sm: 2 },
                      width: { xs: 92, sm: trackingWidth },
                    }}
                  >
                    {/* the pin shows that this column stays in place */}
                    <PushPinIcon
                      sx={{
                        fontSize: 14,
                        mr: 0.5,
                        verticalAlign: 'text-bottom',
                        display: { xs: 'none', sm: 'inline-block' },
                      }}
                    />
                    Tracking ID
                  </TableCell>
                  {order.map((id) => (
                    <ColumnHeader key={id} id={id} width={widths[id]} onResize={resizeColumn} />
                  ))}
                  <TableCell
                    align="center"
                    sx={{
                      ...pinnedRight,
                      zIndex: 3,
                      px: 0.5,
                      width: { xs: 48, sm: actionsWidth },
                    }}
                  >
                    {/* the word does not fit on a phone, the column needs the room */}
                    <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                      Actions
                    </Box>
                    {isChanged && (
                      <Tooltip title="Reset columns">
                        <IconButton size="small" aria-label="Reset columns" onClick={resetColumns}>
                          <RestartAltIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    )}
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {shipments.map((shipment, index) => (
                  <ShipmentRow
                    key={shipment.id}
                    shipment={shipment}
                    order={order}
                    isStriped={index % 2 === 1}
                    onRowClick={handleRowClick}
                  />
                ))}

                {shipments.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={order.length + 2}>
                      <Typography
                        variant="body2"
                        sx={{ position: 'sticky', left: 16, width: 'fit-content', py: 3 }}
                      >
                        No shipments match these filters
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </SortableContext>
      </DndContext>

      <Snackbar
        open={isHintOpen}
        autoHideDuration={4000}
        // a click on another row must not close the tip it just opened
        onClose={(_event, reason) => {
          if (reason !== 'clickaway') {
            setIsHintOpen(false)
          }
        }}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        message="Double-click a row to see details"
        action={
          <Button size="small" color="inherit" onClick={hideHintForever}>
            Don&apos;t show again
          </Button>
        }
      />
    </>
  )
}

export default ShipmentTable
