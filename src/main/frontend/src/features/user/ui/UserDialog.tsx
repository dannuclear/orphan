import type { User } from '@shared/api/schema'
import { DefaultDialog, type DefaultDialogProps } from '@shared/ui'
import { UserForm, type UserFormProps } from './UserForm'

export interface UserDialogProps extends Omit<DefaultDialogProps, 'dialogContent'> {
    user: User
    formProps: Omit<UserFormProps, "user" | "formId">
}
export const UserDialog = ({ user, title = "Пользователь", formProps, ...props }: UserDialogProps) => {
    return (
        <DefaultDialog
            {...props}
            formId='user-form'
            maxWidth="lg"
            fullWidth
            title={title}
            onSave={() => { }}
            dialogContent={
                <UserForm formId='user-form' {...formProps} user={user} />} />
    )
}
