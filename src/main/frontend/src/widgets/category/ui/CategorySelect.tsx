import { debounce } from "@mui/material";
import type { Category } from "@shared/api/schema";
import { ServerAutocomplete, type ServerAutocompleteProps } from "@shared/ui";
import { useMemo, useState } from "react";
import useCategoryPage from "../api/use-category-page";

export type CategorySelectProps<Multiple extends boolean | undefined> = Omit<ServerAutocompleteProps<Category, Multiple, false>, "options">

export const CategorySelect = <Multiple extends boolean | undefined>({
    label = "Категория",
    placeholder = "Категория",
    ...props
}: CategorySelectProps<Multiple>) => {
    const [q, setQ] = useState<string>()
    const { data, isPending } = useCategoryPage({ page: 0, size: 10, q })

    const debouncedOnChange = useMemo(() =>
        debounce(async (newValue) => {
            if (newValue && newValue.length > 2) {
                setQ(newValue)
            }
        }, 1000), [])

    return (
        <ServerAutocomplete
            {...props}
            label={label}
            placeholder={placeholder}
            onInputChange={(_, value, reason) => reason === "input" && debouncedOnChange(value)}
            loading={isPending}
            options={data?.content ?? []}
        />
    )
}