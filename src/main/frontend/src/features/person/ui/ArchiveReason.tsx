import { Autocomplete, TextField } from "@mui/material";
import { archiveReasonOptions } from "entities/archiveReason/model";

type ArchiveReasonProps = {
    value?: string;
    onChange: (value: string | null) => void;
    label?: string;
    placeholder?: string;
};

export const ArchiveReason = ({
    value,
    onChange,
    label = "Причина исключения",
    placeholder = "Выберите или введите причину",
}: ArchiveReasonProps) => {
    return (
        <Autocomplete
            freeSolo
            options={archiveReasonOptions}
            value={value ?? null}
            onChange={(_, newValue) => {
                if (typeof newValue === "string") {
                    onChange(newValue);
                } else {
                    onChange(newValue ?? null);
                }
            }}
            onInputChange={(_, newInputValue, reason) => {
                if (reason === "input") {
                    onChange(newInputValue);
                }
            }}
            renderInput={(params) => (
                <TextField
                    {...params}
                    label={label}
                    placeholder={placeholder}
                    fullWidth
                />
            )}
        />
    );
};
