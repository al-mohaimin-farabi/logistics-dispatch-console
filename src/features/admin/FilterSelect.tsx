import { MenuItem, TextField } from '@mui/material'
import type { ReactNode } from 'react'

type FilterSelectProps = {
  label: string
  value: string
  options: string[]
  onChange: (value: string) => void
  // how one choice looks, plain text when not given
  renderOption?: (option: string) => ReactNode
}

// one dropdown with an All choice on top
function FilterSelect({ label, value, options, onChange, renderOption }: FilterSelectProps) {
  return (
    <TextField
      select
      size="small"
      variant="filled"
      label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      // three dropdowns fit in one line on a phone
      sx={{ flex: { xs: '1 1 100px', sm: '0 0 180px' } }}
    >
      <MenuItem value="All">All</MenuItem>
      {options.map((option) => (
        <MenuItem key={option} value={option}>
          {renderOption ? renderOption(option) : option}
        </MenuItem>
      ))}
    </TextField>
  )
}

export default FilterSelect
