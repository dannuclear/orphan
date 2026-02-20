import { Autocomplete, TextField, type AutocompleteProps } from '@mui/material';

export type IdWithName = {
    id?: number | undefined,
    name?: string | undefined
}

export type ServerAutocompleteProps<
    Value extends IdWithName,
    Multiple extends boolean | undefined,
    FreeSolo extends boolean | undefined,
    ChipComponent extends React.ElementType = "div"> = Omit<
        AutocompleteProps<Value, Multiple, FreeSolo, false, ChipComponent>,
        "renderInput"
    > & {
        label?: string;
        placeholder?: string
    }

export default function ServerAutocomplete<Value extends IdWithName, Multiple extends boolean | undefined, FreeSolo extends boolean | undefined, ChipComponent extends React.ElementType = "div">({
    label,
    placeholder,
    ...props
}: ServerAutocompleteProps<Value, Multiple, FreeSolo, ChipComponent>) {
    return (
        <Autocomplete
            {...props}
            renderInput={(params) =>
                <TextField
                    {...params}
                    label={label}
                    placeholder={placeholder}
                />}

            renderOption={(props, option) => (
                <li {...props} key={option.id}>{option.name}</li>
            )}

            getOptionLabel={(option) => option.name ?? ""}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}

            // Отключаем локальный фильтр
            filterOptions={(x) => x}
        />
    )
}
