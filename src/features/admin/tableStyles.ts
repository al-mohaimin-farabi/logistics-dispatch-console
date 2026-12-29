// pale red behind a failed shipment, the Failed label is still shown
export const failedColor = '#fdecea'

// keeps a column in place while the table scrolls sideways
const pinned = { position: 'sticky', zIndex: 1, bgcolor: 'background.paper' } as const

export const pinnedLeft = { ...pinned, left: 0, borderRight: 1, borderRightColor: 'divider' }

export const pinnedRight = { ...pinned, right: 0, borderLeft: 1, borderLeftColor: 'divider' }
