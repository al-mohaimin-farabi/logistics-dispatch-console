import SearchIcon from '@mui/icons-material/Search'
import { InputAdornment, TextField } from '@mui/material'

type SearchFieldProps = {
  label: string
  value: string
  onChange: (value: string) => void
}

// text box with a search icon
function SearchField({ label, value, onChange }: SearchFieldProps) {
  return (
    <TextField
      size="small"
      variant="filled"
      label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      sx={{ width: { xs: '100%', sm: 280 } }}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" />
            </InputAdornment>
          ),
        },
      }}
    />
  )
}

export default SearchField
