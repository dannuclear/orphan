import { Controller } from "react-hook-form";
import { ArchiveReason } from "./ArchiveReason";

type Props = {
    name: string;
};

export const ArchiveReasonElement = ({ name }: Props) => {
    return (
        <Controller
            name={name}
            render={({ field }) => (
                <ArchiveReason
                    value={field.value}
                    onChange={field.onChange}
                />
            )}
        />
    );
};
