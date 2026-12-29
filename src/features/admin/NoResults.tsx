import FilterAltOffIcon from '@mui/icons-material/FilterAltOffOutlined'
import SearchOffIcon from '@mui/icons-material/SearchOff'
import { Button } from '@mui/material'
import { useAppDispatch } from '../../app/hooks'
import EmptyState from '../../components/EmptyState'
import { filtersCleared } from '../shipments/filtersSlice'

// shown when the search and filters match no shipment
function NoResults() {
  const dispatch = useAppDispatch()

  return (
    <EmptyState
      icon={<SearchOffIcon />}
      title="No shipments found"
      message="Nothing matches this search and these filters. Check the spelling or clear them."
    >
      <Button
        variant="contained"
        disableElevation
        startIcon={<FilterAltOffIcon />}
        onClick={() => dispatch(filtersCleared())}
      >
        Clear filters
      </Button>
    </EmptyState>
  )
}

export default NoResults
