import CloseIcon from '@mui/icons-material/Close'
import SaveIcon from '@mui/icons-material/SaveOutlined'
import {
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from '@mui/material'
import { useState, type SubmitEvent } from 'react'
import { useAppDispatch } from '../../app/hooks'
import { stopFailed } from '../shipments/shipmentsSlice'
import type { Shipment } from '../shipments/types'

const quickReasons = ['Customer unavailable', 'Gate locked', 'Wrong address', 'Cash not ready']

type FailDialogProps = {
  stop: Shipment
  onClose: () => void
  onSaved: () => void
}

// asks why the delivery failed, then saves it
function FailDialog({ stop, onClose, onSaved }: FailDialogProps) {
  const dispatch = useAppDispatch()
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  // puts a ready made reason in the box, it can still be edited
  function pickReason(reason: string) {
    setNote(reason)
    setError('')
  }

  // saves the reason, it can not be empty
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!note.trim()) {
      setError('Write a short reason')
      return
    }
    dispatch(stopFailed({ id: stop.id, note: note.trim() }))
    onSaved()
  }

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="xs">
      <form noValidate onSubmit={handleSubmit}>
        <DialogTitle>Report failed delivery ({stop.trackingId})</DialogTitle>
        <DialogContent>
          {/* common reasons, one tap instead of typing */}
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', mb: 1 }}>
            {quickReasons.map((reason) => (
              <Chip
                key={reason}
                label={reason}
                color={note === reason ? 'primary' : 'default'}
                onClick={() => pickReason(reason)}
              />
            ))}
          </Stack>
          <TextField
            autoFocus
            fullWidth
            multiline
            minRows={2}
            margin="dense"
            label="Reason"
            placeholder="e.g. customer unavailable, gate locked"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            error={Boolean(error)}
            helperText={error}
          />
        </DialogContent>
        <DialogActions>
          <Button color="inherit" startIcon={<CloseIcon />} onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" color="error" startIcon={<SaveIcon />}>
            Save failure note
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}

export default FailDialog
