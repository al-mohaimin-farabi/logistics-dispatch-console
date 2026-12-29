import {
  List,
  Paper,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
  useMediaQuery,
} from '@mui/material'
import type { Theme } from '@mui/material'
import { useState } from 'react'
import type { Shipment } from '../shipments/types'
import ShipmentCard from './ShipmentCard'
import ShipmentListItem from './ShipmentListItem'
import ShipmentTable from './ShipmentTable'

type View = 'list' | 'cards' | 'table'

// table on bigger screens, list, cards or table on phones
function ShipmentView({ shipments }: { shipments: Shipment[] }) {
  const isPhone = useMediaQuery((theme: Theme) => theme.breakpoints.down('sm'), { noSsr: true })
  const [view, setView] = useState<View>('cards')

  if (!isPhone) {
    return <ShipmentTable shipments={shipments} />
  }

  return (
    <>
      <ToggleButtonGroup
        fullWidth
        size="small"
        value={view}
        sx={{ mb: 1.5, bgcolor: 'background.paper' }}
      >
        <ToggleButton value="list" onClick={() => setView('list')}>
          List
        </ToggleButton>
        <ToggleButton value="cards" onClick={() => setView('cards')}>
          Cards
        </ToggleButton>
        <ToggleButton value="table" onClick={() => setView('table')}>
          Table
        </ToggleButton>
      </ToggleButtonGroup>

      {view === 'table' && <ShipmentTable shipments={shipments} />}

      {view === 'list' && (
        <Paper variant="outlined">
          <List disablePadding>
            {shipments.map((shipment) => (
              <ShipmentListItem key={shipment.id} shipment={shipment} />
            ))}
          </List>
        </Paper>
      )}

      {view === 'cards' && (
        <Stack spacing={1.5}>
          {shipments.map((shipment) => (
            <ShipmentCard key={shipment.id} shipment={shipment} />
          ))}
        </Stack>
      )}

      {view !== 'table' && shipments.length === 0 && (
        <Typography variant="body2" sx={{ textAlign: 'center', py: 3 }}>
          No shipments match these filters
        </Typography>
      )}
    </>
  )
}

export default ShipmentView
