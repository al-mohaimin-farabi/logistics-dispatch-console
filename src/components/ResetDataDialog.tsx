import CloseIcon from '@mui/icons-material/Close'
import RestartAltIcon from '@mui/icons-material/RestartAlt'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material'
import { useAppDispatch } from '../app/hooks'
import { filtersCleared } from '../features/shipments/filtersSlice'
import { seedShipments } from '../features/shipments/seedShipments'

// asks first, then loads fresh shipments, used by the account menu and the admin page
function ResetDataDialog({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const dispatch = useAppDispatch()

  // gets fresh shipments from DummyJSON, all changes are replaced
  function resetDemoData() {
    dispatch(filtersCleared())
    dispatch(seedShipments())
    onClose()
  }

  return (
    <Dialog open={isOpen} onClose={onClose} maxWidth="xs">
      <DialogTitle>Reset demo data?</DialogTitle>
      <DialogContent>
        <DialogContentText>
          All assignments, statuses, priorities and notes go back to the start.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button color="inherit" startIcon={<CloseIcon />} onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant="contained"
          color="error"
          startIcon={<RestartAltIcon />}
          onClick={resetDemoData}
        >
          Reset
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ResetDataDialog
