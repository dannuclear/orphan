import { FormControl, InputLabel, MenuItem, Select } from "@mui/material"
import { Roles } from "entities/role/model"
import { Controller, type ControllerProps } from "react-hook-form-mui"

export type RoleSelectElementProps = Omit<ControllerProps, "render"> & { label?: string }

const items = Object.entries(Roles).map(([key, value]) => <MenuItem key={key} value={key}>{value}</MenuItem>)

export const RoleSelectElement = ({
    label,
    ...props
}: RoleSelectElementProps) => {
    return (
        <Controller render={({ field: { onChange, value } }) =>
            <FormControl fullWidth>
                <InputLabel id="role-select-label" size="small">{label}</InputLabel>
                <Select
                    labelId="role-select-label"
                    id="role-select"
                    onChange={({ target: { value } }) => onChange(Array.isArray(value) ? value.join(",") : value)}
                    value={typeof value === 'string' ? value.split(',') : value ?? []}
                    multiple
                    label={label}
                >{items}</Select>
            </FormControl>} {...props} />
    )
}
