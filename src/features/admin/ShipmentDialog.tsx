import CloseIcon from '@mui/icons-material/Close'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Typography,
} from '@mui/material'
import { formatMoney } from '../shipments/format'
import ItemsTable from '../shipments/ItemsTable'
import { PriorityChip, StatusChip } from '../shipments/ShipmentChips'
import type { Shipment } from '../shipments/types'

type ShipmentDialogProps = {
  shipment: Shipment
  isOpen: boolean
  onClose: () => void
}

// popup with everything about one shipment
function ShipmentDialog({ shipment, isOpen, onClose }: ShipmentDialogProps) {
  return (
    <Dialog open={isOpen} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        {shipment.trackingId} | {shipment.recipientName}
      </DialogTitle>
      <DialogContent>
        <Stack direction="row" spacing={1} sx={{ mb: 1.5 }}>
          <StatusChip status={shipment.status} />
          <PriorityChip priority={shipment.priority} />
        </Stack>
        <Typography variant="body2">
          {shipment.street}, {shipment.city}, {shipment.state} {shipment.postalCode}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
          {shipment.company} | {shipment.phone}
        </Typography>
        {shipment.driverNote && (
          <Typography variant="body2" sx={{ mb: 2 }}>
            Driver note: {shipment.driverNote}
          </Typography>
        )}

        <ItemsTable items={shipment.items} />
        <Typography variant="subtitle1" sx={{ mt: 1.5, textAlign: 'right', fontWeight: 700 }}>
          Cash to collect: {formatMoney(shipment.codAmount)}
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button startIcon={<CloseIcon />} onClick={onClose}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ShipmentDialog
