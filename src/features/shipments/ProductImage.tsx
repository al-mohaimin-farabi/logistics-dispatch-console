import { Avatar } from '@mui/material'
import type { ParcelItem } from './types'

// small product picture, shows the first letter if the picture does not load
function ProductImage({ item }: { item: ParcelItem }) {
  return (
    <Avatar
      variant="rounded"
      src={item.thumbnail}
      sx={{ width: 32, height: 32, fontSize: 14, bgcolor: 'grey.200', color: 'grey.700' }}
    >
      {item.title[0]}
    </Avatar>
  )
}

export default ProductImage
