
import { alpha, styled } from '@mui/material';
import { gridClasses, type GridColDef, type GridRowId } from '@mui/x-data-grid';
import { ServerDataGrid, type ServerDataGridProps } from '@shared/ui';

const ODD_OPACITY = 0.2;

const StripedDataGrid = styled(ServerDataGrid)(({ theme }) => ({
    [`& .${gridClasses.row}.archive`]: {
        backgroundColor: theme.palette.grey[400],
        '&:hover': {
            backgroundColor: alpha(theme.palette.grey[400], ODD_OPACITY),
            '@media (hover: none)': {
                backgroundColor: 'transparent',
            },
        },
    },
}));

const columns: GridColDef[] = [
    { field: "queueNumber", headerName: "Очередь", width: 80, headerAlign: "center", align: "center", sortable: false },
    { field: "claimDate", headerName: "Дата зявления", width: 150, headerAlign: "center", align: "center", sortable: false },
    { field: "snils", headerName: "СНИЛС", width: 130, headerAlign: "center", sortable: false },
    { field: "surname", headerName: "Фамилия", width: 130, headerAlign: "center", sortable: false },
    { field: "firstname", headerName: "Имя", width: 130, headerAlign: "center", align: "left", sortable: false },
    { field: "patronymic", headerName: "Отчество", width: 150, headerAlign: "center", align: "left", sortable: false },
    { field: "birthday", headerName: "Дата рождения", width: 150, headerAlign: "center", align: "center", sortable: false },
    { field: "phone", headerName: "Телефон", width: 150, headerAlign: "center", align: "center", sortable: false },
    { field: "residentAddress", headerName: "Адрес", flex: 1, headerAlign: "center", align: "left", sortable: false },
]

export interface PersonTableProps extends Omit<ServerDataGridProps, "path" | "columns"> {
    onYields?: (id: GridRowId) => void,
    onCorrelation?: (id: GridRowId) => void,
    onAddToGroup?: (id: GridRowId) => void,
}

export const PersonTable = ({ ...props }: PersonTableProps) => {


    return (
        <StripedDataGrid
            path="/api/v1/persons"
            columns={columns}
            getRowClassName={(params) =>
                params.row.archive ? 'archive' : ''
            }
            {...props} />
    )
}