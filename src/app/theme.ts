import { createTheme } from '@mui/material'

export const theme = createTheme({
  components: {
    MuiFormHelperText: {
      styleOverrides: {
        // field error text starts at the edge of the box
        root: { marginLeft: 0, marginRight: 0 },
      },
    },
  },
})
