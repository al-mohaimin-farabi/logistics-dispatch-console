import { Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material'
import { formatMoney } from './formatMoney'
import type { ParcelItem } from './types'

// small table of the products inside one parcel
function ItemsTable({ items }: { items: ParcelItem[] }) {
  return (
    <Table size="small">
      <TableHead>
        <TableRow>
          <TableCell>Item</TableCell>
          <TableCell align="right">Qty</TableCell>
          <TableCell align="right">Subtotal</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {items.map((item) => (
          <TableRow key={item.id}>
            <TableCell>{item.title}</TableCell>
            <TableCell align="right">{item.quantity}</TableCell>
            <TableCell align="right">{formatMoney(item.subtotal)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export default ItemsTable
