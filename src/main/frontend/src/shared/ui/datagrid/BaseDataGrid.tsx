
import { DataGrid, type DataGridProps, type GridRowId } from '@mui/x-data-grid'
import { DefaultGridActionColumn } from './DefaultGridActionColumn'
import { DefaultGridToolbar } from './DefaultGridToolbar'

export interface BaseDataGridProps extends DataGridProps {
    onAdd?: () => void,
    onEdit?: (id: GridRowId) => void,
    onDelete?: (id: GridRowId) => void,
}

export const BaseDataGrid = ({ onEdit, onDelete, onAdd, columns, ...props }: BaseDataGridProps) => {
    const hasActions = Boolean(onEdit || onDelete)

    const defaultActionColumn = hasActions
        ? DefaultGridActionColumn({ onEdit, onDelete })
        : null

    const finalColumns = hasActions
        ? [...columns, defaultActionColumn!]
        : columns

    return (
        <DataGrid
            showToolbar
            
            {...props}
            columns={finalColumns}

            // Слоты
            slots={{
                toolbar: DefaultGridToolbar
            }}
            slotProps={{
                toolbar: {
                    ...props.slotProps?.toolbar,
                    onAdd,
                }
            }}
        />
    )
}
