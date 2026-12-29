import type { ParcelItem } from './types'

// turns 11510.8 into $11,510.80
export function formatMoney(amount: number) {
  return amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}

// all items of a parcel in one line
export function formatItems(items: ParcelItem[]) {
  return items.map((item) => `${item.quantity} x ${item.title}`).join(', ')
}
