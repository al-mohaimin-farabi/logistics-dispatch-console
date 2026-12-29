import { SvgIcon, useTheme } from '@mui/material'

// a route from the first stop to the last one, public/favicon.svg is the same drawing
function Logo({ size, isInverted = false }: { size: number; isInverted?: boolean }) {
  const { palette } = useTheme()
  // inverted is for dark backgrounds, like the top bar
  const tileColor = isInverted ? '#fff' : palette.primary.main
  const routeColor = isInverted ? palette.primary.main : '#fff'

  return (
    <SvgIcon viewBox="0 0 32 32" sx={{ fontSize: size }}>
      <rect width="32" height="32" rx="8" fill={tileColor} />
      <path
        d="M9 23h9a4.5 4.5 0 0 0 0-9h-4a4.5 4.5 0 0 1 0-9h9"
        fill="none"
        stroke={routeColor}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="8" cy="23" r="3.2" fill={routeColor} />
      <circle cx="24" cy="5.8" r="3.2" fill={routeColor} />
    </SvgIcon>
  )
}

export default Logo
