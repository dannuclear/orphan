import type { GridColDef } from "@mui/x-data-grid"
import { ServerDataGrid, type ServerDataGridProps } from "@shared/ui"


export type UserTableProps = Omit<ServerDataGridProps, "path" | "columns">

const columns: GridColDef[] = [
    { field: "surname", headerName: "Фамилия", width: 150, headerAlign: "center", sortable: false },
    { field: "firstName", headerName: "Имя", width: 150, headerAlign: "center", sortable: false },
    { field: "patronymic", headerName: "Отчество", width: 150, headerAlign: "center", sortable: false },
    { field: "username", headerName: "Логин", width: 150, headerAlign: "center", sortable: false },
    { field: "enabled", headerName: "Разрешен", headerAlign: "center", align: "center", sortable: false, valueGetter: (value) => (value ? "Да" : "Нет") },
    // { field: "organization", headerName: "Организация", headerAlign: "center", valueGetter: (organization: Organization) => organization?.name, sortable: false, flex: 1 },
    { field: " ", flex: 1, sortable: false },
]

export const UserTable = ({ ...props }: UserTableProps) => {
    return (
        <ServerDataGrid {...props} path="/api/v1/users" columns={columns} />
    )
}
