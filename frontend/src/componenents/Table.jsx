import React, { useState, useMemo, useEffect, useContext } from "react";
import { MaterialReactTable, MRT_EditActionButtons, MRT_ActionMenuItem, } from 'material-react-table'
import { autocompleteClasses, Tab } from "@mui/material";
import {
  Button, Box, DialogTitle, Menu,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { createTheme, useTheme, ThemeProvider, } from "@mui/material/styles";
import { fr } from "date-fns/locale";
import { formatDistanceToNow } from "date-fns";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { CiExport } from "react-icons/ci";
import { Edit, Delete, Add, Place, Pin, PinDrop } from '@mui/icons-material';
import PushPinRoundedIcon from '@mui/icons-material/PushPinRounded';

import MenuItem from "@mui/material/MenuItem";
import useApi from "./api";
import { authContext } from "../pages/context_provider";
import { useNavigate } from "react-router-dom";

import { Calendar } from 'primereact/calendar';

function Table() {
  const { authToken } = useContext(authContext);
  const [tableData, setTableData] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const api = useApi();
  const globalTheme = useTheme();
  const today = new Date().toISOString();
  const tableTheme = useMemo(() =>
    createTheme({
      palette: {
        mode: globalTheme.palette.mode,
        primary: globalTheme.palette.secondary,
        info: {
          main: "rgb(255,122,0)",
        },
        background: {
          default:
            globalTheme.palette.mode === "light"
              ? "rgb(254,255,244)" // light yellow background in light mode
              : "#000", // pure black in dark mode
        },
      },
      typography: {
        button: {
          textTransform: "none", // no uppercase on buttons
          fontSize: "1.2rem",
        },
      },
      components: {
        MuiButton: {
          styleOverrides: {
            root: {
              width: 'auto',
              minWidth: 0,
            },

          },
        },
        MuiIconButton: {
          styleOverrides: {
            root: {
              width: 'auto',
              minWidth: 0,
            },
          },
        },
        MuiTooltip: {
          styleOverrides: {
            tooltip: {
              fontSize: "1.1rem", // larger tooltip font
            },
          },
        },
        MuiSwitch: {
          styleOverrides: {
            thumb: {
              color: "pink", // pink switch thumb
            },
          },
        },
      },
    }), [globalTheme]
  );

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await api.get("tasks/");
        setTableData(response.data);
      } catch (err) {
        console.error("Error fetching tasks:", err);
      }
    };


    if (authToken) fetchTasks();
  }, [authToken]);
  console.log("token after the rendering=", authToken);

  const column = [
    {
      accessorKey: "title", header: "Titre",
      enableSorting: false,
    },
    {
      accessorKey: "description", header: "Description",
      Cell: ({ cell }) => cell.getValue() ?? <em>null</em>,
      enableSorting: false,
    },
    {
      accessorKey: "status", header: "Status",
      editVariant: "select",
      editSelectOptions: ["A faire", "En cours", "Terminée"],
      Cell: ({ cell }) => {
        const value = cell.getValue();
        return (
          <Box
            sx={(theme) => ({
              backgroundColor:
                value === "A faire"
                  ? "#01A9DB" // light blue for basse
                  : value === "En cours"
                    ? theme.palette.warning.dark // orange/yellow
                    : theme.palette.success.dark, // green for Haute
              borderRadius: "0.25rem",
              color: "#fff",
              maxWidth: "9ch",
              p: "0.25rem",
              textAlign: "center",
            })}
          >
            {value}
          </Box>
        );
      },

    },
    {
      accessorKey: "priorite", header: "Priorité",
      editVariant: "select",
      editSelectOptions: ["Basse", "Moyenne", "Haute"],

      Cell: ({ cell }) => {
        const value = cell.getValue();
        return (
          <Box
            sx={(theme) => ({
              backgroundColor:
                value === "Basse"
                  ? "#01A9DB" // light blue for basse
                  : value === "Moyenne"
                    ? theme.palette.warning.dark // orange/yellow
                    : theme.palette.success.dark, // green for Haute
              borderRadius: "0.25rem",
              color: "#fff",
              maxWidth: "9ch",
              p: "0.25rem",
              textAlign: "center",
            })}
          >
            {value}
          </Box>
        );
      },

    },

    {
      accessorKey: "due_date", header: "Due Date", align: "right", sortingFn: "datetime",

      Cell: ({ cell }) => {
        cell.getValue() ?? <em>null</em>
        const date = new Date(cell.getValue());
        return isNaN(date)
          ? "—"
          : formatDistanceToNow(date, { addSuffix: true, locale: fr });
      },
      muiEditTextFieldProps: {
        placeholder: "yy-mm-dd", // ✅ this works properly
      },
      // Edit: ({ column, row, table }) => {
      // const initialValue = row.original[column.id] || null;

      // return (
      //   <Calendar value={date}      dateFormat="yy-mm-dd" onChange={(e) => setDate(e.value)} />

      // <Calendar
      //   value={initialValue ? new Date(initialValue) : null}
      //   onChange={(e) => {
      //     // update the cell value
      //     table.options.meta?.updateData(row.index, column.id, e.value);
      //   }}
      //   dateFormat="yy-mm-dd" // enforce format
      //   showIcon
      // />
      // );

    },
    {
      accessorKey: "created_at", header: "Date de création",
      enableEditing: false,
      Edit: () => null,
      Cell: ({ cell }) => {
        const date = new Date(cell.getValue());
        return isNaN(date)
          ? "—"
          : formatDistanceToNow(date, { addSuffix: true, locale: fr });
      },
    },
    {
      accessorKey: "updated_at", header: "Dernière modification",
      sortingFn: "datetime",
      enableEditing: false,

      Cell: ({ cell }) => {
        const date = new Date(cell.getValue());
        return isNaN(date) ? "—" : date.toLocaleDateString();
      },
    },
  ];


  const handleExportRows = (rows) => {
    const doc = new jsPDF();
    const tableData = rows.map((row) => Object.values(row.original));
    const tableHeaders = column.map((c) => c.header);

    autoTable(doc, {
      head: [tableHeaders],
      body: tableData,
    });

    doc.save("tasks-export.pdf");
  };
  return (
    <ThemeProvider theme={tableTheme}>
      <div style={{
        width: "100%",
        //maxWidth: "81vw",
        overflowX: "auto",
        padding: "1rem",
        boxSizing: "border-box",
        flex: 1,
      }}>
        <MaterialReactTable columns={column} data={tableData}
          enableStickyHeader
          enableGrouping
          //enableRowSelection
          enableToolbarInternalActions
          enableColumnResizing
          enableColumnOrdering
          enablePagination={true}
          enableRowDragging layoutMode="grid"
          enableColumnPinning
          enableFilters
          enableRowActions
          enableFullScreenToggle
          enableColumnHiding
          enableRowDraggin
          createDisplayMode="modal"
          editDisplayMode="modal"
          enableCellActions enableClickToCopy="context-menu"
          initialState={{
            pagination: { pageSize: 5, pageIndex: 0 },
            expanded: true
          }}
          paginationDisplayMode="pages"
          positionToolbarAlertBanner="bottom"
          enableRowPinning="true"
          displayColumnDefOptions={{
            'mrt-row-pin': {
              size: 0,
              minSize: 0,
              maxSize: 0,
              header: '',
              Cell: () => null,
            },
          }}
          renderCreateRowDialogContent={({ table, row, internalEditComponents }) => (
            <>
              <DialogTitle variant="h6">Créer une nouvelle tâche</DialogTitle>
              <DialogContent sx={{ display: "flex", flexDirection: "column", gap: "1rem" ,
                
               }}>
                {internalEditComponents }
              </DialogContent>
              <DialogActions>
                <MRT_EditActionButtons  variant="text" table={table} row={row} />
              </DialogActions>
            </>
          )}
          renderRowActionMenuItems={({ row, table }) => [
          
            <MRT_ActionMenuItem
              key={`pin-${row.id}`}
              icon={<PushPinRoundedIcon/>}
              label={
                table.getState().rowPinning.top?.includes(row.id) ? 'Unpin' : 'Pin'
              }
              table={table}
              onClick={() => {
                const isPinned = table.getState().rowPinning.top?.includes(row.id);
                table.setRowPinning(prev => {
                  const top = prev.top ?? [];
                  return {
                    ...prev,
                    top: isPinned
                      ? top.filter(id => id !== row.id) // unpin
                      : [...top, row.id],              // pin
                  };
                });
              }}
            />,
              <MRT_ActionMenuItem
              key={`edit-${row.id}`}
              icon={<Edit />}
              label="Edit"
              table={table}
              onClick={() => table.setEditingRow(row)} // ✅ opens edit dialog
            />,
            <MRT_ActionMenuItem
              key={`delete-${row.id}`}
              icon={<Delete />}
              label="Delete"
              table={table}
              onClick={async () => {
                try {
                  const id = row.original.id;
                  await api.delete(`tasks/${id}/`);
                  setTableData(tableData.filter((_, i) => i !== row.index));
                } catch (err) {
                  console.error(err);
                }
              }}
            />,
          ]}
          onCreatingRowSave={async ({ values, table }) => {
            try {
              // remove read-only fields before sending
              const { created_at, updated_at, ...payload } = values;
              console.log("Creating payload:", payload);
              const res = await api.post("tasks/", payload);

              // append the created task
              setTableData((prev) => [...prev, res.data]);
            } catch (err) {
              console.error("Error creating task:", err);
            }
            table.setCreatingRow(null);
          }}

          onEditingRowSave={async ({ values, row, table }) => {
            try {
              const today = new Date().toISOString();
              const id = row.original.id;
              const payload = { ...values, updated_at: today };

              const res = await api.put(`tasks/${id}/`, payload);

              setTableData((prev) => {
                const newData = [...prev];
                newData[row.index] = res.data;
                return newData;
              });
            } catch (err) {
              console.error("Error updating task:", err);
            }
            table.setEditingRow(null);
          }}

          renderTopToolbarCustomActions={({ table }) => (
            <Box sx={{ display: "flex", gap: "8px", padding: "8px", flexWrap: "nowrap", alignItems: "center" }}>
              {/* Export menu */}
              <Button
                variant="contained"
                color="success"
                size="small"
                startIcon={<Add />}
                onClick={() => table.setCreatingRow(true)}
              >
                Add Task
              </Button>
              <Button
                variant="outlined"
                size="small"
                sx={{
                  
                  "&:hover": {
                    backgroundColor: "transparent",
                    borderColor: "inherit",
                  },
                }}

                onClick={(e) => setAnchorEl(e.currentTarget)}
                startIcon={<CiExport />}
              >
                Export
              </Button>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
              >
                <MenuItem
                  disabled={table.getPrePaginationRowModel().rows.length === 0}
                  onClick={() =>
                    handleExportRows(table.getPrePaginationRowModel().rows)
                  }
                >
                  Export All Rows
                </MenuItem>
                <MenuItem
                  disabled={table.getRowModel().rows.length === 0}
                  onClick={() => handleExportRows(table.getRowModel().rows)}
                >
                  Export Page Rows
                </MenuItem>
                <MenuItem
                  disabled={
                    !table.getIsSomeRowsSelected() && !table.getIsAllRowsSelected()
                  }
                  onClick={() => handleExportRows(table.getSelectedRowModel().rows)}
                >
                  Export Selected Rows
                </MenuItem>
              </Menu>

            </Box>
          )}
        /> </div>
    </ThemeProvider>

  );
};
export default Table;




