import {
  Box,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import { formatMoney } from './format'
import ProductImage from './ProductImage'
import type { ParcelItem } from './types'

// phones have no room for this column, the price moves under the item name there
const wideOnly = { display: { xs: 'none', sm: 'table-cell' } }

// small table of the products inside one parcel
function ItemsTable({ items }: { items: ParcelItem[] }) {
  return (
    <Table size="small" sx={{ '& .MuiTableCell-root': { px: { xs: 0.5, sm: 2 } } }}>
      <TableHead>
        <TableRow>
          <TableCell>Item</TableCell>
          <TableCell align="right">Qty</TableCell>
          <TableCell align="right" sx={wideOnly}>
            Unit price
          </TableCell>
          <TableCell align="right">Subtotal</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {items.map((item) => (
          <TableRow key={item.id}>
            <TableCell>
              <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <ProductImage item={item} />
                <Box>
                  {item.title}
                  <Typography
                    variant="caption"
                    sx={{ display: { xs: 'block', sm: 'none' }, color: 'text.secondary' }}
                  >
                    {formatMoney(item.price)} each
                  </Typography>
                </Box>
              </Stack>
            </TableCell>
            <TableCell align="right">{item.quantity}</TableCell>
            <TableCell align="right" sx={wideOnly}>
              {formatMoney(item.price)}
            </TableCell>
            <TableCell align="right">{formatMoney(item.subtotal)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export default ItemsTable
