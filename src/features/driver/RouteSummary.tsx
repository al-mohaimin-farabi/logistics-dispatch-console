import CheckCircleIcon from '@mui/icons-material/CheckCircleOutlined'
import LocalShippingIcon from '@mui/icons-material/LocalShippingOutlined'
import PaymentsIcon from '@mui/icons-material/PaymentsOutlined'
import { LinearProgress } from '@mui/material'
import { useAppSelector } from '../../app/hooks'
import { StatCard, StatRow } from '../../components/StatCards'
import { formatMoney } from '../shipments/format'
import { selectDriverSummary } from '../shipments/selectors'

// stops, finished deliveries and cash left for the driver
function RouteSummary() {
  const { assigned, completed, cashToCollect } = useAppSelector(selectDriverSummary)
  const progress = assigned === 0 ? 0 : (completed / assigned) * 100

  return (
    <StatRow perLine={{ xs: 1, sm: 3 }}>
      <StatCard
        label="Assigned Stops"
        value={assigned}
        icon={<LocalShippingIcon />}
        tone="petrol"
      />
      <StatCard
        label="Completed Deliveries"
        value={`${completed} / ${assigned}`}
        icon={<CheckCircleIcon />}
        tone="green"
      >
        <LinearProgress
          variant="determinate"
          color="success"
          value={progress}
          aria-label="Deliveries completed"
          sx={{ mt: 0.5, height: 6, borderRadius: 3 }}
        />
      </StatCard>
      <StatCard
        label="Remaining COD to Collect"
        value={formatMoney(cashToCollect)}
        icon={<PaymentsIcon />}
        tone="amber"
      />
    </StatRow>
  )
}

export default RouteSummary
