import FilterAltOffIcon from '@mui/icons-material/FilterAltOffOutlined'
import { Button, Stack } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { filtersChanged, filtersCleared } from '../shipments/filtersSlice'
import { selectCities } from '../shipments/selectors'
import { PriorityChip, StatusChip } from '../shipments/ShipmentChips'
import {
  priorities,
  statuses,
  type ShipmentPriority,
  type ShipmentStatus,
} from '../shipments/types'
import FilterSelect from './FilterSelect'
import SearchField from './SearchField'

// search box and filters above the table
function ShipmentFilters() {
  const dispatch = useAppDispatch()
  const filters = useAppSelector((state) => state.filters)
  const cities = useAppSelector(selectCities)

  const isFiltering =
    filters.search !== '' ||
    filters.status !== 'All' ||
    filters.priority !== 'All' ||
    filters.city !== 'All'

  return (
    <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
      <SearchField
        label="Search tracking ID or recipient"
        value={filters.search}
        onChange={(value) => dispatch(filtersChanged({ search: value }))}
      />
      <FilterSelect
        label="Status"
        value={filters.status}
        options={statuses}
        renderOption={(option) => <StatusChip status={option as ShipmentStatus} />}
        onChange={(value) => dispatch(filtersChanged({ status: value as ShipmentStatus | 'All' }))}
      />
      <FilterSelect
        label="Priority"
        value={filters.priority}
        options={priorities}
        renderOption={(option) => <PriorityChip priority={option as ShipmentPriority} />}
        onChange={(value) =>
          dispatch(filtersChanged({ priority: value as ShipmentPriority | 'All' }))
        }
      />
      <FilterSelect
        label="City"
        value={filters.city}
        options={cities}
        onChange={(value) => dispatch(filtersChanged({ city: value }))}
      />
      {/* bigger screens keep its place while hidden, so nothing moves when it appears */}
      <Button
        variant="contained"
        disableElevation
        startIcon={<FilterAltOffIcon />}
        onClick={() => dispatch(filtersCleared())}
        sx={{
          display: { xs: isFiltering ? 'inline-flex' : 'none', sm: 'inline-flex' },
          visibility: isFiltering ? 'visible' : 'hidden',
        }}
      >
        Clear filters
      </Button>
    </Stack>
  )
}

export default ShipmentFilters
