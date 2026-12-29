import { Tooltip, Typography } from '@mui/material'

// one line of text, full text shows on hover
function TruncatedText({ text }: { text: string }) {
  return (
    <Tooltip title={text}>
      <Typography variant="body2" noWrap tabIndex={0}>
        {text}
      </Typography>
    </Tooltip>
  )
}

export default TruncatedText
