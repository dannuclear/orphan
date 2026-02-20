import { capitalize, Grid, type InputBaseProps, Paper, Typography } from "@mui/material"
import type { Person } from "@shared/api/schema"
import { SnilsFieldElement } from "@shared/ui/SnilsFieldElement"
import { CategorySelectElement } from "@widgets/category/ui/CategorySelectElement"
import { SocialInstitutionSelectElement } from "@widgets/socialInstitution/ui/SocialInstitutionSelectElement"
import dayjs from "dayjs"
import { type FieldValues, FormContainer, type FormContainerProps, type SubmitHandler, SwitchElement, TextFieldElement, useForm } from "react-hook-form-mui"
import { DatePickerElement } from "react-hook-form-mui/date-pickers"
import { ArchiveReasonElement } from "./ArchiveReasonElement"
import { PassportFields } from "./PassportFields"

export type PersonFormProps = FormContainerProps & {
    formId?: string,
    showMilitaryFields?: boolean,
    showAddressesFields?: boolean,
    showAdditionFields?: boolean
}

export const PersonForm = ({
    formId,
    onSuccess,
    ...props }: PersonFormProps) => {
    const formContext = useForm(props)
    const onInnerSucces: SubmitHandler<FieldValues> = (data: Person) => {
        if (dayjs.isDayjs(data.birthday))
            data.birthday = data.birthday.format('YYYY-MM-DD')
        if (dayjs.isDayjs(data.claimDate))
            data.claimDate = data.claimDate.format('YYYY-MM-DD')
        if (onSuccess) onSuccess(data)
    }

    const innerCapitalize: InputBaseProps["onChange"] = (event) => {
        event.target.value = capitalize(event.target.value)
    }

    const [archive] = formContext.watch(["archive"])
    return (
        <>
            <FormContainer
                {...props}
                formContext={formContext}
                onSuccess={onInnerSucces}
                FormProps={{ id: formId }}>
                <Grid container spacing={1}>

                    <Grid size={2} component={Paper} elevation={2} sx={{ textAlign: "center" }}>
                        <i className="fa-thin fa-image-polaroid-user" style={{ color: "#c0c0c0", fontSize: "12rem" }}></i>
                    </Grid>

                    <Grid size={10} container component={Paper} elevation={2} sx={{ p: 1, alignContent: "baseline" }} spacing={1}>
                        <Grid size={3}>
                            <SnilsFieldElement name="snils" />
                        </Grid>
                        <Grid size={3}>
                            <TextFieldElement name="surname" label="Фамилия" required slotProps={{ htmlInput: { onChange: innerCapitalize } }} />
                        </Grid>
                        <Grid size={3}>
                            <TextFieldElement name="firstname" label="Имя" required slotProps={{ htmlInput: { onChange: innerCapitalize } }} />
                        </Grid>
                        <Grid size={3}>
                            <TextFieldElement name="patronymic" label="Отчество" slotProps={{ htmlInput: { onChange: innerCapitalize } }} />
                        </Grid>
                        <Grid size={3}>
                            <DatePickerElement name="birthday" label="Дата рождения" />
                        </Grid>
                        <Grid size={3}>
                            <TextFieldElement name="phoneNumber" label="Телефоны" />
                        </Grid>
                        <Grid size={3}>
                            <TextFieldElement name="email" label="email" />
                        </Grid>
                        <Grid size={3}>
                            <TextFieldElement name="inn" label="ИНН" />
                        </Grid>
                        <Grid size={12}>
                            <TextFieldElement name="residentAddress" label="Адрес" />
                        </Grid>
                        <Grid size={1}>
                            <TextFieldElement name="queueNumber" label="№" disabled />
                        </Grid>
                        <Grid size={2}>
                            <SwitchElement name="queued" label="В очереди" />
                        </Grid>
                        <Grid size={3}>
                            <DatePickerElement name="claimDate" label="Дата заявления" />
                        </Grid>
                        <Grid size={6}>
                            <SwitchElement name="courtDecision" label="По судебному решению" />
                        </Grid>
                    </Grid>

                    <Grid size={12}>
                        <PassportFields />
                    </Grid>

                    <Grid size={12} container component={Paper} elevation={2} sx={{ p: 1, alignContent: "baseline" }} spacing={1}>
                        <Grid size={8}>
                            <CategorySelectElement name="category" />
                        </Grid>
                        <Grid size={1}>
                            <SwitchElement name="svo" label="СВО" />
                        </Grid>
                        <Grid size={3}>
                            <SwitchElement name="disabledChild" label="Ребенок-инвалид" />
                        </Grid>
                        <Grid size={12}>
                            <SocialInstitutionSelectElement name="socialInstitution" />
                        </Grid>
                        <Grid size={10}>
                            <TextFieldElement name="educationalInstitution" label="Образовательное учереждение" />
                        </Grid>
                        <Grid size={2}>
                            <DatePickerElement name="educationalInstitutionGraduationDate" label="Дата окончания" />
                        </Grid>
                    </Grid>

                    <Grid size={12} container component={Paper} elevation={2} sx={{ p: 1, alignContent: "baseline" }} spacing={1}>
                        <Grid size={12}>
                            <Typography variant="h6">Решение о постановке на учет</Typography>
                        </Grid>
                        <Grid size={4}>
                            <TextFieldElement name="decisionNumber" label="Номер решения о постановке на учет" />
                        </Grid>
                        <Grid size={2}>
                            <DatePickerElement name="decisionDate" label="Дата решения" />
                        </Grid>
                        <Grid size={4}>
                            <TextFieldElement name="notificationNumber" label="Сообщение о решении" />
                        </Grid>
                        <Grid size={2}>
                            <DatePickerElement name="notificationDate" label="Дата сообщения" />
                        </Grid>
                    </Grid>

                    <Grid size={12} container component={Paper} elevation={2} sx={{ p: 1, alignContent: "baseline" }} spacing={1}>
                        <Grid size={2}>
                            <SwitchElement name="archive" label="Архив" sx={{ height: 40 }} />
                        </Grid>
                        <Grid size={10}>
                            {archive && <ArchiveReasonElement name="archiveReason" />}
                        </Grid>
                    </Grid>

                </Grid>
            </FormContainer >
        </>
    )
}