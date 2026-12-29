import { Box, useTheme } from '@mui/material'
import Threads from '../../components/reactbits/Threads'

// slow wavy lines behind the login card
function LoginBackground() {
  const { palette } = useTheme()

  return (
    <Box aria-hidden sx={{ position: 'absolute', inset: 0 }}>
      <Threads
        color={palette.primary.main}
        accentColor="#5fb3bd"
        angle={0}
        lineCount={45}
        distance={0.3}
        amplitude={1.6}
        speed={0.3}
      />
    </Box>
  )
}

export default LoginBackground
