import CheckCircleIcon from '@mui/icons-material/CheckCircleOutlined'
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined'
import Inventory2Icon from '@mui/icons-material/Inventory2Outlined'
import LocalShippingIcon from '@mui/icons-material/LocalShippingOutlined'
import PaymentsIcon from '@mui/icons-material/PaymentsOutlined'
import PendingIcon from '@mui/icons-material/PendingActionsOutlined'
import { Box, Typography } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { StatCard, StatRow } from '../../components/StatCards'
import { filtersChanged, filtersCleared } from '../shipments/filtersSlice'
import { formatMoney } from '../shipments/format'
import { selectFleetSummary } from '../shipments/selectors'
import type { ShipmentStatus } from '../shipments/types'
import { jumpTo } from './jumpTo'

// small line under a number
function Detail({ text }: { text: string }) {
  return (
    <Typography variant="caption" noWrap sx={{ color: 'text.secondary' }}>
      {text}
    </Typography>
  )
}

// the numbers on top of the admin page, a click shows those shipments in the table
function AdminSummary() {
  const dispatch = useAppDispatch()
  const summary = useAppSelector(selectFleetSummary)
  const selected = useAppSelector((state) => state.filters.status)
  const deliveredPart = summary.total === 0 ? 0 : (summary.delivered / summary.total) * 100

  // other filters are cleared, so the table has as many rows as the number says
  function showInTable(status: ShipmentStatus | 'All') {
    dispatch(filtersCleared())
    dispatch(filtersChanged({ status }))
    jumpTo('table')
  }

  // what makes a number clickable
  function filterProps(status: ShipmentStatus | 'All') {
    return {
      isSelected: status !== 'All' && selected === status,
      onClick: () => showInTable(status),
    }
  }

  return (
    <Box sx={{ mb: 3 }}>
      <StatRow perLine={{ xs: 2, sm: 3, lg: 6 }}>
        <StatCard
          label="Shipments"
          value={summary.total}
          icon={<Inventory2Icon />}
          tone="petrol"
          {...filterProps('All')}
        >
          <Detail text={`${summary.total - summary.unassigned} with the driver`} />
        </StatCard>
        <StatCard
          label="Unassigned"
          value={summary.unassigned}
          icon={<PendingIcon />}
          tone="grey"
          {...filterProps('Unassigned')}
        >
          <Detail text="Waiting for a driver" />
        </StatCard>
        <StatCard
          label="Out for Delivery"
          value={summary.out}
          icon={<LocalShippingIcon />}
          tone="amber"
          {...filterProps('Out for Delivery')}
        >
          <Detail text={`${summary.express} express, ${summary.fragile} fragile`} />
        </StatCard>
        <StatCard
          label="Delivered"
          value={summary.delivered}
          icon={<CheckCircleIcon />}
          tone="green"
          {...filterProps('Delivered')}
        >
          <Detail text={`${Math.round(deliveredPart)}% of all`} />
        </StatCard>
        <StatCard
          label="Failed"
          value={summary.failed}
          valueColor={summary.failed > 0 ? 'error.main' : undefined}
          icon={<ErrorOutlineIcon />}
          tone="red"
          {...filterProps('Failed')}
        >
          <Detail text="Need another try" />
        </StatCard>
        <StatCard
          label="COD to Collect"
          value={formatMoney(summary.toCollect)}
          icon={<PaymentsIcon />}
          tone="petrol"
        >
          <Detail text={`${formatMoney(summary.collected)} collected`} />
        </StatCard>
      </StatRow>
    </Box>
  )
}

export default AdminSummary
