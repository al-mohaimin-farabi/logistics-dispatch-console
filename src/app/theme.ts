import { createTheme } from '@mui/material'

export const theme = createTheme({
  palette: { background: { default: '#f4f6f8' } },
  shape: { borderRadius: 8 },
  typography: {
    h5: { fontWeight: 700 },
    h6: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        // thin scrollbars everywhere
        '*': { scrollbarWidth: 'thin', scrollbarColor: '#c4cdd5 transparent' },
      },
    },
    MuiAppBar: { defaultProps: { elevation: 0 } },
    MuiFilledInput: {
      defaultProps: { disableUnderline: true },
      styleOverrides: { root: { borderRadius: 8 } },
    },
    MuiFormHelperText: {
      styleOverrides: {
        // field error text starts at the edge of the box
        root: { marginLeft: 0, marginRight: 0 },
      },
    },
  },
})
