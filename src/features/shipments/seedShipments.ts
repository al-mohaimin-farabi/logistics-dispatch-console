import { createAsyncThunk } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'
import type { Shipment, ShipmentPriority } from './types'

type ApiUser = {
  firstName: string
  lastName: string
  phone: string
  company: { name: string }
  address: { address: string; city: string; state: string; postalCode: string }
}

type ApiCart = {
  id: number
  discountedTotal: number
  products: { id: number; title: string; quantity: number; price: number; total: number }[]
}

const priorities: ShipmentPriority[] = ['Standard', 'Express', 'Fragile']

// gets json data from url, error if request fail
async function getJson(url: string) {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
  return response.json()
}

// makes one shipment from a user and a cart
function buildShipment(user: ApiUser, cart: ApiCart, index: number): Shipment {
  const driverId = import.meta.env.VITE_DRIVER_UID
  // first few parcels start with the driver, so the driver page is not empty
  const isAssigned = Boolean(driverId) && index < 3

  return {
    id: cart.id,
    trackingId: `TRK-${1001 + index}`,
    recipientName: `${user.firstName} ${user.lastName}`,
    phone: user.phone,
    company: user.company.name,
    street: user.address.address,
    city: user.address.city,
    state: user.address.state,
    postalCode: user.address.postalCode,
    items: cart.products.map((product) => ({
      id: product.id,
      title: product.title,
      quantity: product.quantity,
      price: product.price,
      subtotal: product.total,
    })),
    codAmount: cart.discountedTotal,
    assignedDriverId: isAssigned ? driverId : null,
    routeOrder: isAssigned ? index + 1 : 0,
    status: isAssigned ? 'Out for Delivery' : 'Unassigned',
    priority: priorities[index % priorities.length],
    driverNote: '',
  }
}

// fetch users and carts, then join them as shipments
export const seedShipments = createAsyncThunk(
  'shipments/seed',
  async () => {
    const [{ users }, { carts }]: [{ users: ApiUser[] }, { carts: ApiCart[] }] = await Promise.all([
      getJson('https://dummyjson.com/users?limit=25'),
      getJson('https://dummyjson.com/carts?limit=20'),
    ])

    // one cart for each user, matched by position
    return carts.map((cart, index) => buildShipment(users[index], cart, index))
  },
  {
    // fetch only when there are no shipments yet
    condition: (_, { getState }) => {
      const { shipments } = getState() as RootState
      return shipments.ids.length === 0 && shipments.loadStatus !== 'loading'
    },
  },
)
