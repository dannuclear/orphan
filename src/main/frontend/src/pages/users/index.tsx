import { UserDialog } from "@features/user/ui/UserDialog"
import { UserTable } from "@features/user/ui/UserTable"
import type { GridRowId } from "@mui/x-data-grid"
import { rqClient } from "@shared/api/instance"
import { queryClient } from "@shared/api/query-client"
import type { User } from "@shared/api/schema"
import { useDialogControl } from "@shared/model/use-dialog-control"

import { useCreateUser, useUpdateUser, useUser } from "entities/user/api"

const UsersPage = () => {
    const dialog = useDialogControl()
    const { data: user, isLoading } = useUser(dialog.id)
    const updateUser = useUpdateUser()
    const createUser = useCreateUser()

    const onEdit = (id: GridRowId) => dialog.edit(id)

    const onSuccess = () => {
        dialog.close()
        queryClient.invalidateQueries(rqClient.queryOptions("get", "/api/v1/users"))
    }

    const onSubmit = (formData: User) => {
        if (typeof dialog.id === "number") {
            updateUser.mutate(
                { params: { path: { id: dialog.id } }, body: formData },
                { onSuccess: onSuccess }
            )
        } else {
            createUser.mutate(
                { body: formData },
                { onSuccess: onSuccess }
            )
        }
    }

    return (
        <>
            <UserTable
                onEdit={onEdit}
                onAdd={dialog.prepare} />
            <UserDialog
                open={dialog.open}
                user={user ?? {}}
                onCancel={dialog.close}
                formProps={{
                    onSuccess: onSubmit
                }}
                isPending={isLoading || updateUser.isPending || createUser.isPending} />
        </>
    )
}

export { UsersPage as Component }

