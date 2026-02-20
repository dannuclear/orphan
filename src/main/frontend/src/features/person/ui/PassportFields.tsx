import Grid from "@mui/material/Grid"
import Paper from "@mui/material/Paper"
import TextField from "@mui/material/TextField"
import Typography from "@mui/material/Typography"
import { Controller, TextFieldElement } from "react-hook-form-mui"
import { DatePickerElement } from "react-hook-form-mui/date-pickers"

export const PassportFields = () => {

    const numericOnly = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.target.value = e.target.value.replace(/\D/g, "")
    }


    const parseIssuerCode = (val: string) => val.replace(/\D/g, "")

    const formatIssuerCode = (val?: string) => {
        if (!val) return ""
        const clean = val.replace(/\D/g, "")
        return clean.length === 6 ? clean.slice(0, 3) + "-" + clean.slice(3) : clean
    }

    return (
        <Grid size={12} container component={Paper} elevation={2} sx={{ p: 1, alignContent: "baseline" }} spacing={1}>
            <Grid size={12}>
                <Typography variant="h6">Паспортные данные</Typography>
            </Grid>

            <Grid size={1}>
                <TextFieldElement
                    name="passportSeries"
                    label="Серия"
                    slotProps={{
                        htmlInput: {
                            maxLength: 4,
                            inputMode: "numeric",
                            style: { textAlign: "center" },
                            onChange: numericOnly
                        }
                    }}
                />
            </Grid>

            <Grid size={1}>
                <TextFieldElement
                    name="passportNumber"
                    label="Номер"
                    slotProps={{
                        htmlInput: {
                            maxLength: 6,
                            inputMode: "numeric",
                            style: { textAlign: "center" },
                            onChange: numericOnly
                        }
                    }}
                />
            </Grid>

            <Grid size={8}>
                <TextFieldElement
                    name="passportIssuer"
                    label="Выдан"
                />
            </Grid>

            <Grid size={2}>
                <Controller
                    name="passportIssuerCode"
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Код подразделения"
                            slotProps={{ htmlInput: { maxLength: 7, inputMode: "numeric", style: { textAlign: "center" } } }}
                            value={formatIssuerCode(field.value)}
                            onChange={(e) => field.onChange(parseIssuerCode(e.target.value))}
                        />
                    )}
                />
            </Grid>

            <Grid size={2}>
                <DatePickerElement name="passportIssueDate" label="Дата выдачи" />
            </Grid>

            <Grid size={10}>
                <TextFieldElement name="passportBirthplace" label="Место рождения" />
            </Grid>
        </Grid>
    )
}