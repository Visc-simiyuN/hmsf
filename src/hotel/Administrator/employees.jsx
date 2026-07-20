import { Add } from "@mui/icons-material";
import {
  Avatar,
  Box,
  Button,
  Chip,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  MenuItem,
  Select,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";

export default function Employees() {
  const theme = useTheme();
  const navigate = useNavigate();
  const employees = useSelector((state) => state.restaurant.employees);
  const jobtypes = useSelector((state) => state.restaurant.jobtypes);
  const [jobtype, setJobType] = useState(jobtypes[0]);
  const employee_group =
    jobtype == "all"
      ? employees
      : employees.filter((employee) => employee.jobtype.id === jobtype.id);

  const createEmployee = () => {
    navigate("/hotel/admin/usercreation");
  };
  return (
    <Stack rowGap={1}>
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Box display={"flex"} alignItems={"center"} columnGap={3}>
          <Typography>Sort</Typography>
          <Select
            variant="standard"
            size="small"
            style={{ width: "fit-content" }}
            value={jobtype}
            onChange={(e) => {
              setJobType(e.target.value);
            }}
            fullWidth
          >
            <MenuItem value={"all"}>All</MenuItem>
            {jobtypes
              ? jobtypes.map((jobtype) => {
                  return (
                    <MenuItem value={jobtype}>{jobtype.job_type}</MenuItem>
                  );
                })
              : null}
          </Select>
        </Box>
        <Button
          variant="contained"
          size="small"
          startIcon={<Add fontSize="small" />}
          onClick={createEmployee}
        >
          new
        </Button>
      </Box>
      <Divider />
      {employee_group.length === 0 ? (
        <Stack display={"flex"} alignItems={"center"} rowGap={2}>
          <Typography>No employees</Typography>
          <Button
            variant="contained"
            size="small"
            startIcon={<Add fontSize="small" />}
            onClick={createEmployee}
          >
            Create Employee
          </Button>
        </Stack>
      ) : (
        <List dense>
          {employee_group.map((employee, index) => {
            return (
              <ListItemButton
                key={employee.id}
                style={{
                  backgroundColor:
                    index % 2 == 0 ? theme.palette.grey[200] : null,
                }}
              >
                <ListItemIcon>
                  <Avatar src={`/${employee.image}`} />
                </ListItemIcon>
                <ListItemText
                  primary={`${employee.first_name}  ${employee.last_name}`}
                  secondary={employee.jobtype.job_type}
                />
              </ListItemButton>
            );
          })}
        </List>
      )}
    </Stack>
  );
}
