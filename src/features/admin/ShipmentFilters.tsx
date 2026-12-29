import SearchIcon from '@mui/icons-material/Search'
import { Button, InputAdornment, MenuItem, Stack, TextField } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { filtersChanged, filtersCleared } from '../shipments/filtersSlice'
import { selectCities } from '../shipments/selectors'
import {
  priorities,
  statuses,
  type ShipmentPriority,
  type ShipmentStatus,
} from '../shipments/types'

type FilterSelectProps = {
  label: string
  value: string
  options: string[]
  onChange: (value: string) => void
}

// one dropdown with an All choice on top
function FilterSelect({ label, value, options, onChange }: FilterSelectProps) {
  return (
    <TextField
      select
      size="small"
      variant="filled"
      label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      // three dropdowns fit in one line on a phone
      sx={{ flex: { xs: '1 1 100px', sm: '0 0 180px' } }}
    >
      <MenuItem value="All">All</MenuItem>
      {options.map((option) => (
        <MenuItem key={option} value={option}>
          {option}
        </MenuItem>
      ))}
    </TextField>
  )
}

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
      <TextField
        size="small"
        variant="filled"
        label="Search tracking ID or recipient"
        value={filters.search}
        onChange={(event) => dispatch(filtersChanged({ search: event.target.value }))}
        sx={{ width: { xs: '100%', sm: 280 } }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          },
        }}
      />
      <FilterSelect
        label="Status"
        value={filters.status}
        options={statuses}
        onChange={(value) => dispatch(filtersChanged({ status: value as ShipmentStatus | 'All' }))}
      />
      <FilterSelect
        label="Priority"
        value={filters.priority}
        options={priorities}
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
      {isFiltering && (
        <Button variant="contained" disableElevation onClick={() => dispatch(filtersCleared())}>
          Clear filters
        </Button>
      )}
    </Stack>
  )
}

export default ShipmentFilters
