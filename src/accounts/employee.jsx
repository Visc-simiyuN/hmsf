import { Add, Cancel, Settings, Sync } from "@mui/icons-material";
import {
  Autocomplete,
  Avatar,
  Box,
  Button,
  Divider,
  IconButton,
  Stack,
  TextField,
} from "@mui/material";
import { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { useSelector } from "react-redux";
import { teacherSelector } from "../redux/employeeSlice";

export default function EmployeeAccounts() {
  const [employee, setEmployee] = useState(null);
  const teachers = useSelector(teacherSelector);
  const [employees, setEmployees] = useState(teachers);

  const cols = [
    {
      field: "profile",
      headerName: "",
      flex: 1,
      renderCell: (value) => {
        return <Avatar src={value} alt="image" />;
      },
    },
    { field: "emp_number", headerName: "Emp No", flex: 1 },
    { field: "id_number", headerName: "Id No", flex: 1 },
    {
      field: "name",
      headerName: "Full name",
      flex: 2,
      valueGetter: (val, row) => {
        return `${row.first_name} ${row.middle_name} ${row.last_name}`;
      },
    },
    { field: "primary_phone", headerName: "Phone", flex: 1 },
    { field: "email", headerName: "Email", flex: 1 },
    { field: "department", headerName: "Department", flex: 1 },
  ];

  //states

  //handlers
  const handleSettingsClick = () => {
    // setBody(<AccountConfigs setting={2} />);
  };

  return (
    <Stack rowGap={2} p={2} mt={2} display={"flex"}>
      <Box display={"flex"} columnGap={2} alignItems={"center"}>
        <Box display={"flex"} width={"50%"} columnGap={1}>
          <Autocomplete
            sx={{ width: "30%" }}
            value={employee}
            options={employees}
            size="small"
            getOptionKey={(option) => {
              return option.id;
            }}
            onChange={(evnt, value) => {
              setEmployee(value);
            }}
            getOptionLabel={(option) => {
              return `${option.first_name} ${option.middle_name} ${option.last_name}`;
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                size="small"
                sx={{ textWrap: "nowrap" }}
                fullWidth
                placeholder="Enter then select employee"
                label="Search"
              />
            )}
          />
          <Autocomplete
            sx={{ width: "30%" }}
            value={employee}
            options={employees}
            size="small"
            getOptionKey={(option) => {
              return option.id;
            }}
            onChange={(evnt, value) => {
              setEmployee(value);
            }}
            getOptionLabel={(option) => {
              return `${option.first_name} ${option.middle_name} ${option.last_name}`;
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                size="small"
                fullWidth
                placeholder="Enter then select department"
                label="Department"
              />
            )}
          />
          <Autocomplete
            sx={{ width: "30%" }}
            value={employee}
            options={employees}
            size="small"
            getOptionKey={(option) => {
              return option.id;
            }}
            onChange={(evnt, value) => {
              setEmployee(value);
            }}
            getOptionLabel={(option) => {
              return `${option.first_name} ${option.middle_name} ${option.last_name}`;
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                size="small"
                fullWidth
                placeholder="Select job"
                label="Job type/post"
              />
            )}
          />
        </Box>

        <Box display={"flex"} alignItems={"center"} ml={"auto"}>
          <Button variant="contained" startIcon={<Add />} onClick={() => {}}>
            Employee
          </Button>
          <IconButton onClick={handleSettingsClick}>
            <Settings />
          </IconButton>
        </Box>
      </Box>

      <Box display={"flex"} ml={"auto"}>
        <Button variant="contained" startIcon={<Sync />}>
          View
        </Button>
      </Box>
      <Divider variant="middle" />
      {employees ? (
        <DataGrid
          disableColumnFilter
          disableColumnSorting
          disableColumnMenu
          rows={employees}
          columns={cols}
          slotProps={{
            loadingOverlay: {
              variant: "skeleton",
              noRowsVariant: "skeleton",
            },
          }}
        />
      ) : (
        <DataGrid
          disableColumnFilter
          disableColumnSorting
          disableColumnMenu
          rows={employees}
          columns={cols}
          loading
          slotProps={{
            loadingOverlay: {
              variant: "skeleton",
              noRowsVariant: "skeleton",
            },
          }}
        />
      )}
    </Stack>
  );
}
