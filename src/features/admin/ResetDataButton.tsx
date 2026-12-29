import RestartAltIcon from '@mui/icons-material/RestartAlt'
import { Button } from '@mui/material'
import { useState } from 'react'
import ResetDataDialog from '../../components/ResetDataDialog'

// starts the demo again, next to the table filters
function ResetDataButton() {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)

  return (
    <>
      <Button
        variant="outlined"
        color="error"
        startIcon={<RestartAltIcon />}
        onClick={() => setIsConfirmOpen(true)}
        sx={{ ml: 'auto' }}
      >
        Reset Demo Data
      </Button>
      <ResetDataDialog isOpen={isConfirmOpen} onClose={() => setIsConfirmOpen(false)} />
    </>
  )
}

export default ResetDataButton
