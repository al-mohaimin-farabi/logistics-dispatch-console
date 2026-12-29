import TableChartIcon from '@mui/icons-material/TableChartOutlined'
import DashboardIcon from '@mui/icons-material/ViewKanbanOutlined'
import { Box, Button, Stack, Typography } from '@mui/material'
import { jumpTo } from './jumpTo'

// phones have no room for the icons next to the label
const buttonStyle = { '& .MuiButton-startIcon': { display: { xs: 'none', sm: 'inline-flex' } } }

// the first word of a button, with its space, only on bigger screens
const longName = { display: { xs: 'none', sm: 'inline' }, mr: 0.5 }

// shortcuts to the two big sections of the admin page
function JumpButtons() {
  return (
    <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        Jump To:
      </Typography>
      <Button
        size="small"
        variant="outlined"
        startIcon={<DashboardIcon />}
        aria-label="Jump to Dispatch Board"
        onClick={() => jumpTo('board')}
        sx={buttonStyle}
      >
        {/* phones only have room for the second word */}
        <Box component="span" sx={longName}>
          Dispatch
        </Box>
        Board
      </Button>
      <Button
        size="small"
        variant="outlined"
        startIcon={<TableChartIcon />}
        aria-label="Jump to Shipment Table"
        onClick={() => jumpTo('table')}
        sx={buttonStyle}
      >
        <Box component="span" sx={longName}>
          Shipment
        </Box>
        Table
      </Button>
    </Stack>
  )
}

export default JumpButtons
