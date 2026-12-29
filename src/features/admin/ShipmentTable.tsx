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
import RestartAltIcon from '@mui/icons-material/RestartAlt'
import {
  Box,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from '@mui/material'
import type { Shipment } from '../shipments/types'
import ColumnHeader from './ColumnHeader'
import type { ColumnId } from './columns'
import ShipmentRow from './ShipmentRow'
import { pinnedLeft, pinnedRight } from './tableStyles'
import { useColumnSettings } from './useColumnSettings'

const trackingWidth = 105
const actionsWidth = 100

// all shipments, scrolls sideways on small screens
function ShipmentTable({ shipments }: { shipments: Shipment[] }) {
  const { order, widths, isChanged, moveColumn, resizeColumn, resetColumns } = useColumnSettings()
  // a drag starts after 5px, so a normal click does nothing
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  let tableWidth = trackingWidth + actionsWidth
  order.forEach((id) => {
    tableWidth += widths[id]
  })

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
                      width: { xs: 90, sm: trackingWidth },
                    }}
                  >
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
                      width: { xs: 60, sm: actionsWidth },
                    }}
                  >
                    {/* on a phone the reset icon takes the place of the word */}
                    <Box
                      component="span"
                      sx={{ display: { xs: isChanged ? 'none' : 'inline', sm: 'inline' } }}
                    >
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
    </>
  )
}

export default ShipmentTable
