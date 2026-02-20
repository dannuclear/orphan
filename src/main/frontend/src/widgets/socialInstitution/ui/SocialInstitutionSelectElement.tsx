import { Controller } from "react-hook-form";
import { SocialInstitutionSelect, type SocialInstitutionSelectProps } from "./SocialInstitutionSelect";

export type SocialInstitutionSelectElementProps<Multiple extends boolean | undefined> = SocialInstitutionSelectProps<Multiple> & { name: string }

export const SocialInstitutionSelectElement = <Multiple extends boolean | undefined>({ name, ...props }: SocialInstitutionSelectElementProps<Multiple>) => {
    return (
        <Controller
            name={name}
            render={({ field: { onChange, value } }) =>
                <SocialInstitutionSelect
                    {...props}
                    onChange={(_, val) => onChange(val)}
                    value={value ?? {}}
                />}
        />
    )
}