
import { Grid } from '@mui/material'
import type { User } from '@shared/api/schema'
import { RoleSelectElement } from 'entities/role'
import { FormContainer, SwitchElement, TextFieldElement } from 'react-hook-form-mui'

export type UserFormProps = {
    user: User
    formId: string
    onSuccess?: (data: User) => void
    onError?: () => void
}

export const UserForm = ({
    user,
    formId,
    onSuccess,
    onError
}: UserFormProps) => {
    return (
        <FormContainer
            values={user}
            onSuccess={onSuccess}
            onError={onError}
            FormProps={{ id: formId }}>
            <Grid container spacing={2}>
                {/* <Grid size={12}>
                    <OrganizationAutocompleteElement name="organization" />
                </Grid> */}
                <Grid size={4}>
                    <TextFieldElement name='surname' label='Фамилия' required />
                </Grid>
                <Grid size={4}>
                    <TextFieldElement name='firstName' label='Имя' required />
                </Grid>
                <Grid size={4}>
                    <TextFieldElement name='patronymic' label='Отчество' />
                </Grid>
                <Grid size={4}>
                    <TextFieldElement name='username' label='Имя пользователя' required />
                </Grid>
                <Grid size={4}>
                    <TextFieldElement name='password' label='Новый пароль' type='password' />
                </Grid>

                <Grid size={4}>
                    <SwitchElement name='enabled' label='Доступ разрешен' />
                </Grid>
                <Grid size={12}>
                    <RoleSelectElement name='authorityString' label='Роли' />
                </Grid>
            </Grid>
        </FormContainer>
    )
}