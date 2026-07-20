import {
  Stack,
  Box,
  Button,
  InputAdornment,
  Input,
  Tabs,
  Tab,
} from "@mui/material";
import {
  Add,
  Cancel,
  CheckCircle,
  CloudDownload,
  CloudUpload,
  Search,
} from "@mui/icons-material";
import { DataGrid } from "@mui/x-data-grid";
import { RightDrawer } from "../../globalComponents/rightdrawer";
import { updatePurchaseDrawer } from "../../redux/accounts";
import { openSecondaryDrawer } from "../../redux/commons";
import { useDispatch } from "react-redux";
import { useGetPeopleQuery } from "../../redux/api/datafetch";
import { a11yProps, CustomTabPanel } from "../../globalComponents/tabset";
import { useState } from "react";
// import from people
// upload file/ dowload sample file
// view employee list, click on an employee for an overview, edit basic nfo, enable/disable salary components
// assign salary template, reimbursements,
// view employee loans

export default function PayrollEmployees() {
  const dispatch = useDispatch();
  const { data, isLoading, error } = useGetPeopleQuery();
  const [value, setValue] = useState(0);
  const cols = [
    {
      field: "name",
      headerName: "Name",
      flex: 2,
      valueGetter: (val, row) => {
        return `${row.first_name}  ${row.last_name}`;
      },
    },
    { field: "username", headerName: "Username", flex: 1 },
    { field: "email", headerName: "Email", flex: 1 },
    {
      field: "is_staff",
      headerName: "Staff",
      flex: 1,
      renderCell: ({ value }) => {
        return (
          <Box
            display={"flex"}
            height={"100%"}
            justifyContent={"center"}
            alignItems={"center"}
          >
            {value ? (
              <CheckCircle fontSize="small" color="success" />
            ) : (
              <Cancel fontSize="small" color="error" />
            )}
          </Box>
        );
      },
    },
    {
      field: "is_active",
      headerName: "Active",
      flex: 1,
      renderCell: ({ value }) => {
        return (
          <Box
            display={"flex"}
            height={"100%"}
            justifyContent={"center"}
            alignItems={"center"}
          >
            {value ? (
              <CheckCircle fontSize="small" color="success" />
            ) : (
              <Cancel fontSize="small" color="error" />
            )}
          </Box>
        );
      },
    },
  ];

  const handleCreateEmployee = () => {
    dispatch(updatePurchaseDrawer("employee"));
    dispatch(openSecondaryDrawer(true));
  };

  return (
    <Stack rowGap={1} mt={2}>
      <RightDrawer />
      <Tabs value={value} onChange={(e, v) => setValue(v)}>
        <Tab label="Employees" {...a11yProps(0)} />
        <Tab label="Data" {...a11yProps(1)} />
      </Tabs>
      <CustomTabPanel value={value} index={0}>
        <Box display={"flex"} justifyContent={"end"} m={2}>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleCreateEmployee}
          >
            Employee
          </Button>
        </Box>
        <DataGrid
          disableColumnFilter
          disableColumnSorting
          disableColumnMenu
          hideFooter
          loading={isLoading}
          rows={data}
          columns={cols}
          slotProps={{
            loadingOverlay: {
              variant: "skeleton",
              noRowsVariant: "skeleton",
            },
          }}
        />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Stack display={"flex"} alignItems={"center"} p={4} rowGap={2}>
          <Button startIcon={<CloudDownload />}>Import employee data</Button>
          <Button startIcon={<CloudUpload />}>Export employee data</Button>
        </Stack>
      </CustomTabPanel>
    </Stack>
  );
}
