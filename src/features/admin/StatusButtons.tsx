import { Chip, Stack, Typography } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { filtersChanged } from '../shipments/filtersSlice'
import { selectStatusCounts } from '../shipments/selectors'
import { statuses, type ShipmentStatus } from '../shipments/types'

const options: (ShipmentStatus | 'All')[] = ['All', ...statuses]

// one click status filter with the number of shipments in each
function StatusButtons() {
  const dispatch = useAppDispatch()
  const selected = useAppSelector((state) => state.filters.status)
  const counts = useAppSelector(selectStatusCounts)

  return (
    <Stack
      direction="row"
      spacing={1}
      useFlexGap
      sx={{ flexWrap: 'wrap', alignItems: 'center', mb: 1 }}
    >
      <Typography variant="body2" sx={{ color: 'text.secondary', pl: 0.5 }}>
        Quick Filter:
      </Typography>
      {options.map((option) => (
        <Chip
          key={option}
          label={`${option} (${counts[option]})`}
          color={option === selected ? 'primary' : 'default'}
          aria-pressed={option === selected}
          onClick={() => dispatch(filtersChanged({ status: option }))}
        />
      ))}
    </Stack>
  )
}

export default StatusButtons
