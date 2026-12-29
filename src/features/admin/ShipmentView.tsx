import TableChartIcon from '@mui/icons-material/TableChartOutlined'
import ViewAgendaIcon from '@mui/icons-material/ViewAgendaOutlined'
import ViewListIcon from '@mui/icons-material/ViewListOutlined'
import {
  Box,
  List,
  Paper,
  Stack,
  TablePagination,
  ToggleButton,
  ToggleButtonGroup,
  useMediaQuery,
} from '@mui/material'
import type { Theme } from '@mui/material'
import { useState } from 'react'
import type { Shipment } from '../shipments/types'
import NoResults from './NoResults'
import ShipmentCard from './ShipmentCard'
import ShipmentListItem from './ShipmentListItem'
import ShipmentTable from './ShipmentTable'

type View = 'list' | 'cards' | 'table'

const pageSize = 20

// table on bigger screens, list, cards or table on phones
function ShipmentView({ shipments }: { shipments: Shipment[] }) {
  const isPhone = useMediaQuery((theme: Theme) => theme.breakpoints.down('sm'), { noSsr: true })
  const [view, setView] = useState<View>('cards')
  const [page, setPage] = useState(0)

  // filters can leave fewer pages than before, so the page number is capped
  const lastPage = Math.max(0, Math.ceil(shipments.length / pageSize) - 1)
  const currentPage = Math.min(page, lastPage)
  const start = currentPage * pageSize
  const pageShipments = shipments.slice(start, start + pageSize)

  // page buttons only when everything does not fit on one page
  const pagination = shipments.length > pageSize && (
    <TablePagination
      component="div"
      count={shipments.length}
      page={currentPage}
      rowsPerPage={pageSize}
      rowsPerPageOptions={[]}
      // the first value is the click event, which is not needed
      onPageChange={(_event, newPage) => setPage(newPage)}
    />
  )

  if (!isPhone) {
    return (
      <>
        <ShipmentTable shipments={pageShipments} />
        {pagination}
      </>
    )
  }

  return (
    <>
      <ToggleButtonGroup
        fullWidth
        size="small"
        color="primary"
        value={view}
        sx={{ mb: 1.5, bgcolor: 'grey.200' }}
      >
        <ToggleButton value="list" onClick={() => setView('list')}>
          <ViewListIcon fontSize="small" sx={{ mr: 0.75 }} />
          List
        </ToggleButton>
        <ToggleButton value="cards" onClick={() => setView('cards')}>
          <ViewAgendaIcon fontSize="small" sx={{ mr: 0.75 }} />
          Cards
        </ToggleButton>
        <ToggleButton value="table" onClick={() => setView('table')}>
          <TableChartIcon fontSize="small" sx={{ mr: 0.75 }} />
          Table
        </ToggleButton>
      </ToggleButtonGroup>

      {/* keeps the page tall, so it does not jump when a search leaves less to show */}
      <Box sx={{ minHeight: '70dvh' }}>
        {view === 'table' && <ShipmentTable shipments={pageShipments} />}

        {view === 'list' && shipments.length > 0 && (
          <Paper variant="outlined">
            <List disablePadding>
              {pageShipments.map((shipment) => (
                <ShipmentListItem key={shipment.id} shipment={shipment} />
              ))}
            </List>
          </Paper>
        )}

        {view === 'cards' && (
          <Stack spacing={1.5}>
            {pageShipments.map((shipment) => (
              <ShipmentCard key={shipment.id} shipment={shipment} />
            ))}
          </Stack>
        )}

        {view !== 'table' && shipments.length === 0 && (
          <Paper variant="outlined">
            <NoResults />
          </Paper>
        )}
      </Box>

      {pagination}
    </>
  )
}

export default ShipmentView
