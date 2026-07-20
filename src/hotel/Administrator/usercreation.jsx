import {
  Box,
  Button,
  Divider,
  Grid,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useFormik } from "formik";
import * as Yup from "yup";
import dayjs from "dayjs";
import { createEmployee } from "../../redux/restaurant";
import { useNavigate } from "react-router";

export default function UserCreation() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const jobtypes = useSelector((state) => state.restaurant.jobtypes);
  const terms = useSelector((state) => state.restaurant.terms);
  const [jobtype, setJobType] = useState(jobtypes[0]);
  const [term, setTerm] = useState(terms[0]);
  const [date_of_birth, setDateofBirth] = useState(dayjs());

  const employeeForm = useFormik({
    initialValues: {
      username: "",
      image: "",
      first_name: "",
      middle_name: "",
      last_name: "",
      email: "",
      id_number: "",
      primary_phone: "",
      secondary_phone: "",
      location: "",
    },
    onSubmit: (values) => {
      const new_employee = { ...values, jobtype, term, date_of_birth };
      dispatch(createEmployee(new_employee));
      navigate("/hotel/admin/hrm", { replace: true });
    },
    validationSchema: Yup.object({
      username: Yup.string().required("Required"),
      first_name: Yup.string().required("Required"),
      last_name: Yup.string().required("Required"),
      email: Yup.string().email("invalid email"),
      id_number: Yup.string().required("Required"),
      primary_phone: Yup.string().required("Required"),
      location: Yup.string().required("Required"),
    }),
  });

  const handleDateChange = (date) => {
    setDateofBirth(dayjs(date).format("DD MMM YYYY"));
  };
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        employeeForm.handleSubmit(e);
      }}
    >
      <Stack rowGap={1}>
        <Typography color={"primary"}>Create user</Typography>
        <Divider />

        <TextField
          id="username"
          name="username"
          fullWidth
          size="small"
          variant="outlined"
          label="Username"
          helperText={
            employeeForm.touched.username && employeeForm.errors.username
              ? employeeForm.errors.username
              : null
          }
          {...employeeForm.getFieldProps("username")}
        />
        <Grid container spacing={1}>
          <Grid item xs={4}>
            <TextField
              id="first_name"
              name="first_name"
              fullWidth
              size="small"
              variant="outlined"
              label="First name"
              helperText={
                employeeForm.touched.first_name &&
                employeeForm.errors.first_name
                  ? employeeForm.errors.first_name
                  : null
              }
              {...employeeForm.getFieldProps("first_name")}
            />
          </Grid>
          <Grid item xs={4}>
            <TextField
              id="middle_name"
              name="middle_name"
              fullWidth
              size="small"
              variant="outlined"
              label="Middle name"
              {...employeeForm.getFieldProps("middle_name")}
            />
          </Grid>
          <Grid item xs={4}>
            <TextField
              id="last_name"
              name="last_name"
              fullWidth
              size="small"
              variant="outlined"
              label="Last name"
              helperText={
                employeeForm.touched.last_name && employeeForm.errors.last_name
                  ? employeeForm.errors.last_name
                  : null
              }
              {...employeeForm.getFieldProps("last_name")}
            />
          </Grid>
        </Grid>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            disableFuture
            label="Date of Birth"
            format="DD MMM YYYY"
            value={dayjs(date_of_birth)}
            onChange={(val) => handleDateChange(val)}
          />
        </LocalizationProvider>
        <TextField
          size="small"
          variant="outlined"
          label="ID number"
          helperText={
            employeeForm.touched.id_number && employeeForm.errors.id_number
              ? employeeForm.errors.id_number
              : null
          }
          id="id_number"
          name="id_number"
          {...employeeForm.getFieldProps("id_number")}
        />
        <Grid container spacing={1}>
          <Grid item xs={6}>
            <TextField
              id="primary_phone"
              name="primary_phone"
              fullWidth
              size="small"
              variant="outlined"
              label="Primary phone"
              helperText={
                employeeForm.touched.primary_phone &&
                employeeForm.errors.primary_phone
                  ? employeeForm.errors.primary_phone
                  : null
              }
              {...employeeForm.getFieldProps("primary_phone")}
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              id="secondary_phone"
              name="secondary_phone"
              fullWidth
              size="small"
              variant="outlined"
              label="Secondary phone"
              {...employeeForm.getFieldProps("secondary_phone")}
            />
          </Grid>
        </Grid>
        <TextField
          size="small"
          variant="outlined"
          label="Email"
          helperText={
            employeeForm.touched.email && employeeForm.errors.email
              ? employeeForm.errors.email
              : null
          }
          id="email"
          name="email"
          {...employeeForm.getFieldProps("email")}
        />
        <Select
          size="small"
          value={jobtype}
          onChange={(e) => {
            setJobType(e.target.value);
          }}
          fullWidth
        >
          {jobtypes
            ? jobtypes.map((jobtype) => {
                return <MenuItem value={jobtype}>{jobtype.job_type}</MenuItem>;
              })
            : null}
        </Select>
        <Select
          size="small"
          value={term}
          onChange={(e) => {
            setTerm(e.target.value);
          }}
          fullWidth
        >
          {terms
            ? terms.map((term) => {
                return <MenuItem value={term}>{term.term}</MenuItem>;
              })
            : null}
        </Select>
        <TextField
          id="location"
          name="location"
          variant="outlined"
          label="Current location"
          helperText={
            employeeForm.touched.location && employeeForm.errors.location
              ? employeeForm.errors.location
              : null
          }
          {...employeeForm.getFieldProps("location")}
        />
        <Box display={"flex"} justifyContent={"center"}>
          <Button
            size="small"
            variant="contained"
            style={{ width: "75%" }}
            type="submit"
          >
            Submit
          </Button>
        </Box>
      </Stack>
    </form>
  );
}
