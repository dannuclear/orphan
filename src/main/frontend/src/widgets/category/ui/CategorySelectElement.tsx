import { Controller } from "react-hook-form";
import { CategorySelect, type CategorySelectProps } from "./CategorySelect";

export type CategorySelectElementProps<Multiple extends boolean | undefined> = CategorySelectProps<Multiple> & { name: string }

export const CategorySelectElement = <Multiple extends boolean | undefined>({ name, ...props }: CategorySelectElementProps<Multiple>) => {
    return (
        <Controller
            name={name}
            render={({ field: { onChange, value } }) =>
                <CategorySelect
                    {...props}
                    onChange={(_, val) => onChange(val)}
                    value={value ?? {}}
                />}
        />
    )
}