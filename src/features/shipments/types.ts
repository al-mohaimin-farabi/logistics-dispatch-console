export type ShipmentStatus = 'Unassigned' | 'Out for Delivery' | 'Delivered' | 'Failed'

export type ShipmentPriority = 'Standard' | 'Express' | 'Fragile'

export const statuses: ShipmentStatus[] = ['Unassigned', 'Out for Delivery', 'Delivered', 'Failed']

export const priorities: ShipmentPriority[] = ['Standard', 'Express', 'Fragile']

export type ParcelItem = {
  id: number
  title: string
  quantity: number
  price: number
  subtotal: number
  thumbnail: string
}

export type Shipment = {
  id: number
  trackingId: string
  recipientId: number
  recipientName: string
  phone: string
  company: string
  street: string
  city: string
  state: string
  postalCode: string
  items: ParcelItem[]
  codAmount: number
  assignedDriverId: string | null
  routeOrder: number
  status: ShipmentStatus
  priority: ShipmentPriority
  driverNote: string
}
