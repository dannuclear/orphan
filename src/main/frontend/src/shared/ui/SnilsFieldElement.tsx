import { TextFieldElement, type TextFieldElementProps } from 'react-hook-form-mui';

export const SnilsFieldElement: React.FC<TextFieldElementProps> = (props) => {

    const format = (value: string) => {
        const digits = value.replace(/\D/g, "");
        let formatted = "";
        for (let i = 0; i < digits.length && i < 11; i++) {
            if (i === 3 || i === 6) formatted += "-";
            if (i === 9) formatted += " ";
            formatted += digits[i];
        }
        return formatted;
    };


    return (
        <TextFieldElement
            {...props}
            label={props.label || "СНИЛС"}
            slotProps={{
                htmlInput: {
                    maxLength: 14, // XXX-XXX-XXX XX
                    onInput: (e: any) => {
                        e.target.value = format(e.target.value);
                    },
                }
            }}
        />)
}
