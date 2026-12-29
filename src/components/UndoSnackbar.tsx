import UndoIcon from '@mui/icons-material/Undo'
import { Button, Snackbar } from '@mui/material'

type UndoSnackbarProps = {
  message: string | null
  onUndo: () => void
  onClose: () => void
}

// small message at the bottom with an Undo button
function UndoSnackbar({ message, onUndo, onClose }: UndoSnackbarProps) {
  return (
    <Snackbar
      open={message !== null}
      autoHideDuration={6000}
      // other clicks must not take the Undo button away
      onClose={(_event, reason) => {
        if (reason !== 'clickaway') {
          onClose()
        }
      }}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      message={message}
      action={
        <Button size="small" color="inherit" startIcon={<UndoIcon />} onClick={onUndo}>
          Undo
        </Button>
      }
    />
  )
}

export default UndoSnackbar
