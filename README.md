# Logistics Dispatch Console

A delivery route console with two roles. The admin (dispatch manager) gives shipments to the driver, and the driver works through the route.

**Live demo:** https://logistics-dispatch-console-submit.vercel.app

## What the task asked for

**Login and roles**
- Firebase email and password login with validation, loading state and error messages
- Admin and driver roles with guarded routes, and Logout in the top bar

**Data**
- 25 users and 20 carts from DummyJSON, joined into shipments in Redux Toolkit
- Saved in the browser, so changes survive a refresh

**Driver (`/workspace`)**
- Assigned stops, completed deliveries and cash left to collect
- Drag to reorder the route
- Parcel items open under each stop
- Delivered, or Failed with a reason

**Admin (`/admin`)**
- Drag shipments from the unassigned pool to the driver queue
- Table with 10 columns, Tracking ID and Actions pinned, long text cut with tooltips, expandable rows
- Search by tracking ID or recipient, filters for status, priority and city
- Priority and status can be changed in the table

## What I added

The task says: "You are encouraged to apply your own UI/UX creativity, visual polish, color hierarchy, and thoughtful micro-interactions". This is what I did with it.

**Fixing mistakes**
- Undo after assigning, returning, delivering or failing a parcel
- A Reopen button for a stop marked by mistake
- "Reset Demo Data" asks first

**Faster work**
- Up and down arrows to move a stop without dragging
- The admin can reorder the driver's queue
- Ready made failure reasons
- A click on a summary card or status button filters the table
- Buttons that jump to the board or the table
- Board search and priority filter

**More information**
- Driver can be changed in the table
- Product pictures, and the whole parcel in a popup from the table
- A details popup, from the eye button or a double click
- Table columns can be moved and resized

**Every screen and state**
- List, cards or table view on phones
- Loading skeletons, empty states and a "Page not found" screen
- A "Route complete" message
- Pages of 20 when there are more than 20 shipments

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
