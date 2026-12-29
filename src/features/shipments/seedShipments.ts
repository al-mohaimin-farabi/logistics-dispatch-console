import { createAsyncThunk } from '@reduxjs/toolkit'
import { driverId } from './driver'
import { priorities, type Shipment } from './types'

type ApiUser = {
  id: number
  firstName: string
  lastName: string
  phone: string
  company: { name: string }
  address: { address: string; city: string; state: string; postalCode: string }
}

type ApiCart = {
  id: number
  discountedTotal: number
  products: {
    id: number
    title: string
    quantity: number
    price: number
    total: number
    thumbnail: string
  }[]
}

const firstTrackingNumber = 1001
// parcels the driver already has when the app starts
const startingStops = 3

// gets json data from url, throws an error if the request fails
async function getJson(url: string) {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
  return response.json()
}

// makes one shipment from a user and a cart
function buildShipment(user: ApiUser, cart: ApiCart, index: number): Shipment {
  // the first ones go to the driver, so the driver page is not empty
  const isAssigned = Boolean(driverId) && index < startingStops

  return {
    id: cart.id,
    trackingId: `TRK-${firstTrackingNumber + index}`,
    recipientId: user.id,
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
      thumbnail: product.thumbnail,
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
export const seedShipments = createAsyncThunk('shipments/seed', async () => {
  const [usersData, cartsData] = await Promise.all([
    getJson('https://dummyjson.com/users?limit=25'),
    getJson('https://dummyjson.com/carts?limit=20'),
  ])

  const users: ApiUser[] = usersData.users
  const carts: ApiCart[] = cartsData.carts

  // one cart for each user, matched by position
  return carts.map((cart, index) => buildShipment(users[index], cart, index))
})
