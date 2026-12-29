import type { ReactNode } from 'react'
import TruncatedText from '../../components/TruncatedText'
import { getDriverName } from '../shipments/driver'
import { formatItems, formatMoney } from '../shipments/format'
import type { Shipment } from '../shipments/types'
import { PrioritySelect, StatusSelect } from './ShipmentSelects'

export type ColumnId =
  'recipient' | 'street' | 'city' | 'items' | 'cod' | 'priority' | 'status' | 'driver'

type Column = {
  label: string
  width: number
  align?: 'right'
  render: (shipment: Shipment) => ReactNode
}

// the columns that can be moved and resized
export const columns: Record<ColumnId, Column> = {
  recipient: {
    label: 'Recipient',
    width: 150,
    render: (shipment) => <TruncatedText text={shipment.recipientName} />,
  },
  street: {
    label: 'Street Address',
    width: 165,
    render: (shipment) => <TruncatedText text={shipment.street} />,
  },
  city: {
    label: 'City / Postal Code',
    width: 170,
    render: (shipment) => <TruncatedText text={`${shipment.city}, ${shipment.postalCode}`} />,
  },
  items: {
    label: 'Items',
    width: 165,
    render: (shipment) => <TruncatedText text={formatItems(shipment.items)} />,
  },
  cod: {
    label: 'COD Total',
    width: 120,
    align: 'right',
    render: (shipment) => formatMoney(shipment.codAmount),
  },
  priority: {
    label: 'Priority',
    width: 145,
    render: (shipment) => <PrioritySelect shipment={shipment} />,
  },
  status: {
    label: 'Status',
    width: 175,
    render: (shipment) => <StatusSelect shipment={shipment} />,
  },
  driver: {
    label: 'Driver',
    width: 190,
    render: (shipment) => <TruncatedText text={getDriverName(shipment.assignedDriverId)} />,
  },
}
