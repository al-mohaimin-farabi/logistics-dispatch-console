import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import LocalShippingIcon from '@mui/icons-material/LocalShipping'
import PaymentsIcon from '@mui/icons-material/Payments'
import { Box, Card, CardContent, Grid, LinearProgress, Stack, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import { useAppSelector } from '../../app/hooks'
import { formatMoney } from '../shipments/format'
import { selectDriverSummary } from '../shipments/selectors'

type SummaryCardProps = {
  icon: ReactNode
  label: string
  value: string | number
  children?: ReactNode
}

// one number with its icon and name
function SummaryCard({ icon, label, value, children }: SummaryCardProps) {
  return (
    <Card variant="outlined" sx={{ height: '100%' }}>
      <CardContent>
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          {icon}
          <Box>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {label}
            </Typography>
            <Typography variant="h5" component="p">
              {value}
            </Typography>
          </Box>
        </Stack>
        {children}
      </CardContent>
    </Card>
  )
}

// stops, finished deliveries and cash left for the driver
function RouteSummary() {
  const { assigned, completed, cashToCollect } = useAppSelector(selectDriverSummary)
  const progress = assigned === 0 ? 0 : (completed / assigned) * 100

  return (
    <Grid container spacing={1.5}>
      <Grid size={{ xs: 12, sm: 4 }}>
        <SummaryCard
          label="Assigned stops"
          value={assigned}
          icon={<LocalShippingIcon color="primary" fontSize="large" />}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 4 }}>
        <SummaryCard
          label="Completed deliveries"
          value={`${completed} / ${assigned}`}
          icon={<CheckCircleIcon color="success" fontSize="large" />}
        >
          <LinearProgress
            variant="determinate"
            color="success"
            value={progress}
            aria-label="Deliveries completed"
            sx={{ mt: 1.5, height: 6, borderRadius: 3 }}
          />
        </SummaryCard>
      </Grid>
      <Grid size={{ xs: 12, sm: 4 }}>
        <SummaryCard
          label="Remaining COD to collect"
          value={formatMoney(cashToCollect)}
          icon={<PaymentsIcon color="warning" fontSize="large" />}
        />
      </Grid>
    </Grid>
  )
}

export default RouteSummary
