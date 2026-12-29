import { Box, Divider, Link, Popover, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { formatItems, formatMoney } from '../shipments/format'
import ProductImage from '../shipments/ProductImage'
import type { Shipment } from '../shipments/types'

// underlined items in the table, a click shows the whole parcel
function ItemsPopover({ shipment }: { shipment: Shipment }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)

  return (
    <>
      <Link
        component="button"
        variant="body2"
        color="inherit"
        underline="always"
        noWrap
        aria-label={`Show all items of ${shipment.trackingId}`}
        onClick={(event) => setAnchor(event.currentTarget)}
        // one line, cut with dots like the other columns
        sx={{ display: 'block', width: '100%', textAlign: 'left' }}
      >
        {formatItems(shipment.items)}
      </Link>

      <Popover
        open={anchor !== null}
        anchorEl={anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      >
        <Box sx={{ p: 2, width: 320 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
            {shipment.trackingId} parcel ({shipment.items.length} items)
          </Typography>

          <Stack spacing={1}>
            {shipment.items.map((item) => (
              <Stack key={item.id} direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <ProductImage item={item} />
                <Typography variant="body2" sx={{ flexGrow: 1 }}>
                  {item.quantity} x {item.title}
                </Typography>
                <Typography variant="body2">{formatMoney(item.subtotal)}</Typography>
              </Stack>
            ))}
          </Stack>

          <Divider sx={{ my: 1 }} />
          <Typography variant="body2" sx={{ fontWeight: 700, textAlign: 'right' }}>
            {/* the items add up to more, the cart has a discount */}
            COD after discount: {formatMoney(shipment.codAmount)}
          </Typography>
        </Box>
      </Popover>
    </>
  )
}

export default ItemsPopover
