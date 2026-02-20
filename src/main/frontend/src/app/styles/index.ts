import '@assets/css/all.min.css';
import { ruRU } from '@mui/material/locale';
import { createTheme } from '@mui/material/styles';
import type { } from '@mui/x-data-grid/themeAugmentation';
import type { } from '@mui/x-tree-view/themeAugmentation';
import type { } from '@mui/x-date-pickers/themeAugmentation';

export const theme = createTheme({
    palette: {
        mode: 'light'
    },
    components: {
        MuiTextField: {
            defaultProps: {
                size: 'small',
                fullWidth: true
            }
        },
        MuiSelect: {
            defaultProps: {
                size: 'small',
            }
        },
        MuiButton: {
            defaultProps: {
                variant: 'outlined',
                size: 'small'
            }
        },
        MuiDatePicker: {
            defaultProps: {
                slotProps: {
                    textField: {
                        size: 'small',
                        fullWidth: true
                    }
                }
            }
        },
        MuiDataGrid: {
            defaultProps: {
                density: 'compact',
                disableColumnMenu: true,
                showCellVerticalBorder: true,
                rowSelection: false,
                autoHeight: true,
                slotProps: {
                    loadingOverlay: {
                        variant: 'linear-progress',
                        noRowsVariant: 'linear-progress'
                    }
                }
            }
        },
        MuiTreeItem: {
            styleOverrides: {
                label: {
                    fontSize: '0.9rem'
                }
            }
        }
    }
}, ruRU)