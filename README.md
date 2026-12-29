# Logistics Dispatch Console

A delivery route console with two roles. The admin (dispatch manager) gives shipments to the driver, and the driver works through the route.

**Live demo:** https://logistics-dispatch-console-submit.vercel.app

## Features

- Email and password login with Firebase
- Admin and driver roles, with protected pages
- Shipments loaded from DummyJSON into Redux
- Dispatch board: drag shipments from the unassigned pool to the driver queue, with search and a priority filter
- Shipments saved in the browser, so changes survive a refresh
- Admin table with pinned columns, shortened text with tooltips and expandable parcel items
- Search by tracking ID or recipient, and filters for status, priority and city
- Priority, status and driver can be changed directly in the table
- Driver page with assigned stops, completed deliveries and cash left to collect
- The driver's stops in route order, each opening to show the parcel items
- The driver can drag stops into a new order, mark them Delivered (with Undo) or Failed with a reason
- A wrong tap can be fixed with Undo, or later with the Reopen button on the stop
- Up and down arrows move a stop without dragging, on the driver page and the admin board
- A "Reset Demo Data" button by the table filters
- Ready made failure reasons, one tap instead of typing
- The admin can drag the driver's queue into a new order
- Summary cards on both pages, on the admin page a click on a card filters the table
- One click status buttons above the table
- Buttons on the admin page that jump to the board or the table
- Product pictures next to the parcel items
- The items in the table are underlined, a click lists the whole parcel
- Assigning or returning a parcel on the board can be undone
- A "Route complete" message when every stop is done
- On phones, shipments can be seen as a list, cards or a table
- Account menu with "Reset demo data" (asks first) to start again with fresh shipments
- Skeleton loading screens and a "Page not found" screen
- Table columns can be dragged into a new order and resized
- A details popup for each shipment, opened with the eye button or by double-clicking a row
- Pages of 20, shown only when there are more than 20 shipments

## Built with

React, TypeScript, Vite, Material UI, Redux Toolkit, React Router, dnd-kit and Firebase Authentication. The lines behind the login card are the Threads component from [React Bits](https://reactbits.dev).

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@dispatch.demo | Route#Admin47 |
| Driver | driver@dispatch.demo | Route#Driver82 |

The login page also has "Fill admin" and "Fill driver" buttons.

## Run it on your computer

You need Node.js 24.12 or newer.

1. Clone and install

   ```bash
   git clone https://github.com/al-mohaimin-farabi/logistics-dispatch-console.git
   cd logistics-dispatch-console
   npm install
   ```

2. Set up Firebase
   - Create a project in the [Firebase console](https://console.firebase.google.com)
   - In Authentication, enable Email/Password
   - Add the two demo accounts from the table above
   - In Project settings, add a web app and keep its config values

3. Copy `.env.example` to `.env.local` and fill in the values

   | Variable | Where to find it |
   |---|---|
   | `VITE_FIREBASE_API_KEY` | web app config, `apiKey` |
   | `VITE_FIREBASE_AUTH_DOMAIN` | web app config, `authDomain` |
   | `VITE_FIREBASE_PROJECT_ID` | web app config, `projectId` |
   | `VITE_FIREBASE_APP_ID` | web app config, `appId` |
   | `VITE_DRIVER_UID` | Authentication, Users, the driver's User UID |

   `VITE_DRIVER_UID` is needed on your hosting service too, or shipments can not be assigned.

4. Start the app

   ```bash
   npm run dev
   ```

## Other commands

| Command | What it does |
|---|---|
| `npm run build` | Type check and production build |
| `npm run preview` | Serve the production build |
| `npm run lint` | Run ESLint |
