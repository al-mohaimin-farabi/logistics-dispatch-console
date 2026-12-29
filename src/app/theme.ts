import { alpha, createTheme } from '@mui/material'

// petrol, the logo in public/favicon.svg uses the same colour
const brandColor = '#0f5964'

export const theme = createTheme({
  palette: { primary: { main: brandColor }, background: { default: '#f4f6f8' } },
  shape: { borderRadius: 8 },
  typography: {
    h5: { fontWeight: 700 },
    h6: { fontWeight: 600 },
    button: { fontWeight: 600 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        // thin scrollbars everywhere
        '*': { scrollbarWidth: 'thin', scrollbarColor: '#c4cdd5 transparent' },
      },
    },
    MuiAppBar: { defaultProps: { elevation: 0 } },
    MuiButton: {
      styleOverrides: {
        // no white buttons, outlined ones get a light fill of their own colour
        root: {
          variants: [
            {
              props: { variant: 'outlined' },
              style: {
                backgroundColor: alpha(brandColor, 0.1),
                '&:hover': { backgroundColor: alpha(brandColor, 0.18) },
              },
            },
            {
              props: { variant: 'outlined', color: 'inherit' },
              style: {
                backgroundColor: 'rgba(0, 0, 0, 0.08)',
                '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.14)' },
              },
            },
            {
              props: { variant: 'outlined', color: 'error' },
              style: {
                backgroundColor: 'rgba(211, 47, 47, 0.12)',
                '&:hover': { backgroundColor: 'rgba(211, 47, 47, 0.2)' },
              },
            },
          ],
        },
      },
    },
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
