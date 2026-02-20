import { debounce } from "@mui/material";
import type { SocialInstitution } from "@shared/api/schema";
import { ServerAutocomplete, type ServerAutocompleteProps } from "@shared/ui";
import { useMemo, useState } from "react";
import useSocialInstitutionPage from "../api/use-social-institution-page";

export type SocialInstitutionSelectProps<Multiple extends boolean | undefined> = Omit<ServerAutocompleteProps<SocialInstitution, Multiple, false>, "options">

export const SocialInstitutionSelect = <Multiple extends boolean | undefined>({
    label = "Социальное учереждение",
    placeholder = "Социальное учереждение",
    ...props
}: SocialInstitutionSelectProps<Multiple>) => {
    const [q, setQ] = useState<string>()
    const { data, isPending } = useSocialInstitutionPage({ page: 0, size: 10, q })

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