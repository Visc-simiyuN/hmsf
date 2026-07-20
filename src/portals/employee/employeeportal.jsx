import {
  Edit,
  Search,
  Add,
  ArrowBack,
  Report,
  Settings,
  Email,
  Person,
  PersonPinCircle,
  DeviceHub,
  LocationOn,
  CheckCircleOutline,
  ArrowDropUp,
  ArrowDropDown,
  Timer,
} from "@mui/icons-material";
import {
  Typography,
  Box,
  useTheme,
  IconButton,
  Chip,
  Stack,
  ListItemText,
  Avatar,
  MenuItem,
  Divider,
  List,
  ListItemIcon,
  ListItem,
  Tabs,
  Tab,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  TextField,
  Collapse,
  Card,
  CardContent,
  CardHeader,
  Popover,
  Badge,
  ListItemButton,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useLocation, useNavigate } from "react-router";
import { useState } from "react";
import { Field, Form, Formik, useFormik } from "formik";
import * as Yup from "yup";
import {
  useGetProfileQuery,
  useUpdateProfileMutation,
  useGetPaymentModesQuery,
  useGetMonthsQuery,
  useGetHolidaysQuery,
  useGetAttendanceQuery,
  useGetPersonalAttendanceQuery,
  useUpdatePeopleMutation,
  useAddAttendanceMutation,
  useAddPersonalAttendanceMutation,
} from "../../redux/api/datafetch";
import {
  CalendarIcon,
  DateCalendar,
  DayCalendarSkeleton,
  LocalizationProvider,
  PickersDay,
  YearCalendar,
} from "@mui/x-date-pickers";
import { LoadingButton } from "@mui/lab";
import dayjs from "dayjs";
import { a11yProps, CustomTabPanel } from "../../globalComponents/tabset";
import { VisuallyHiddenInput } from "../../globalComponents/fileupload";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { NewLeave } from "../../people/leave";
import { updateMessage } from "../../redux/commons";

export default function EmployeePortal() {
  const employee = useSelector((state) => state.commons.current_user);
  const location = useLocation();
  const [value, setValue] = useState(0);
  const handleChange = (e, val) => {
    setValue(val);
  };

  return (
    <Stack rowGap={1} mt={2} p={2}>
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Box display={"flex"} columnGap={3}>
          <Typography variant="h6" fontWeight={"bold"} color={"primary"}>
            {`${employee?.first_name}  ${employee?.last_name}`}
          </Typography>
        </Box>
        <Tabs value={value} onChange={handleChange}>
          <Tab label="Profile" {...a11yProps(0)} />
          <Tab label="Attendance" {...a11yProps(1)} />
          <Tab label="Reimbursements" {...a11yProps(2)} />
          <Tab label="Loans" {...a11yProps(3)} />
          <Tab label="Payslips" {...a11yProps(4)} />
        </Tabs>
      </Box>
      <Divider />
      <CustomTabPanel value={value} index={0}>
        <Summary employee={employee} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Attendance employee={employee} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <Reimbursements employee={employee} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        <Loans employee={employee} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={4}>
        <Payslips employee={employee} />
      </CustomTabPanel>
    </Stack>
  );
}

function Summary({ employee }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [openReset, setOpenReset] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDepartment, setOpenDepartment] = useState(false);
  const [openDesignation, setOpenDesignation] = useState(false);
  const [updateProfile, request] = useUpdateProfileMutation();
  const profile = useGetProfileQuery(employee.employee_profile?.id);
  const [profile_image, setProfileImage] = useState(null);
  const { isSuccess, data, isLoading, isError } = useGetPaymentModesQuery(
    undefined,
    {
      pollingInterval: 60000,
      skipPollingIfUnfocused: true,
    }
  );

  const [updatePerson, update_req] = useUpdatePeopleMutation();
  const paymodes = isSuccess
    ? data.filter((mode) => mode.type_of_mode === "Expense")
    : [];

  const [pay_mode, setPayMode] = useState(
    isSuccess && paymodes.length ? paymodes[0] : ""
  );

  const [error, setError] = useState(null);
  const handleUpdateEmployee = () => {
    if (pay_mode !== "") {
      updateProfile({
        id: employee.profile.id,
        body: { mode_of_payment: pay_mode.id },
      })
        .unwrap()
        .then(
          () => {
            dispatch(
              updateMessage({ severity: "success", message: "Update success" })
            );
            setOpen(false);
          },
          () => {
            dispatch(
              updateMessage({ severity: "error", message: "Update failed" })
            );
            setOpen(false);
          }
        )
        .catch((error) => {
          dispatch(
            updateMessage({ severity: "warning", message: "Network error" })
          );
          console.log(error);
        });
    } else {
      setError("Select payment mode");
    }
  };
  const handleCloseDepartment = () => {
    setOpenDepartment(false);
  };
  const handleCloseDesignation = () => {
    setOpenDesignation(false);
  };

  const handleWork = () => {
    navigate("/home", { replace: true });
  };

  const onSubmit = (values, helpers) => {
    if (values.password !== values.password2) {
      setError("Passwords do not match");
    } else {
      updatePerson({ id: employee.id, password: values.password })
        .unwrap()
        .then(
          () =>
            updateMessage({ severity: "success", message: "Update success" }),
          () => updateMessage({ severity: "error", message: "Update failed" })
        )
        .catch((error) => console.error(error));
    }
  };

  const handleUpdateProfileImage = () => {
    updateProfile({
      id: employee.employee_profile.id,
      body: { profile_image },
    })
      .unwrap()
      .then(
        () => {
          dispatch(
            updateMessage({
              severity: "success",
              message: "Profile update success",
            })
          );
          setOpen(false);
        },
        () => {
          dispatch(
            updateMessage({
              severity: "error",
              message: "Profile update failed",
            })
          );
          setOpen(false);
        }
      )
      .catch((error) => {
        dispatch(
          updateMessage({ severity: "error", message: "Profile update failed" })
        );
      });
  };
  return (
    <Grid container spacing={1}>
      <Grid item xs={4} display={"flex"} flexDirection={"column"} rowGap={1}>
        <Card>
          <CardHeader
            subheader={`${employee?.first_name}  ${employee?.last_name}`}
          />
          <CardContent style={{ rowGap: 1 }}>
            <Typography fontWeight={"bold"} color={"textSecondary"}>
              Basic Information
            </Typography>
            <Divider />
            <Box display={"flex"} justifyContent={"center"} py={2}>
              <Avatar
                style={{ width: "7em", height: "7em" }}
                src={
                  profile_image
                    ? URL.createObjectURL(profile_image)
                    : employee.employee_profile?.profile_image
                }
              />
            </Box>
            <Stack dislpay="flex" rowGap={1}>
              <Box display={"flex"} justifyContent={"center"}>
                <Button variant="text" component="label" size="small">
                  {Boolean(profile_image) ? "Change image" : "Select Image"}
                  <VisuallyHiddenInput
                    type="file"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      setProfileImage(file);
                    }}
                  />
                </Button>
              </Box>
              <Box
                display={Boolean(profile_image) ? "flex" : "none"}
                justifyContent={"center"}
              >
                <LoadingButton
                  variant="contained"
                  size="small"
                  onClick={handleUpdateProfileImage}
                >
                  Upload
                </LoadingButton>
              </Box>
            </Stack>
            <List dense>
              <ListItem>
                <ListItemIcon>
                  <Email fontSize="small" />
                </ListItemIcon>
                <ListItemText primary={employee?.email} secondary="email" />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <Person fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary={employee.employee_profile?.gender}
                  secondary="gender"
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <CalendarIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary={employee.employee_profile?.date_of_birth}
                  secondary="Date of birth"
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <LocationOn fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary={employee.employee_profile?.location}
                  secondary="location"
                />
              </ListItem>
            </List>
            <Stack rowGap={1}>
              <Box display={"flex"} justifyContent={"center"}>
                <Button
                  onClick={() => setOpenReset(!openReset)}
                  endIcon={openReset ? <ArrowDropUp /> : <ArrowDropDown />}
                >
                  Password reset
                </Button>
              </Box>
              <Collapse in={openReset}>
                <Formik
                  initialValues={{
                    password: "",
                    password2: "",
                  }}
                  onSubmit={onSubmit}
                  validationSchema={Yup.object({
                    password: Yup.string().min(7, "too short"),
                    password2: Yup.string().min(7, "too short"),
                  })}
                >
                  <Form>
                    <Stack rowGap={1}>
                      <Divider />
                      <Field
                        component={TextField}
                        name="password"
                        label="New password"
                        type="password"
                      />
                      <Field
                        component={TextField}
                        name="password2"
                        label="Confirm password"
                        type="password"
                      />
                      {Boolean(error) && (
                        <Typography
                          variant="body2"
                          color={"error"}
                        ></Typography>
                      )}
                      <Box display={"flex"} justifyContent={"center"}>
                        <LoadingButton
                          variant="contained"
                          size="small"
                          type="submit"
                        >
                          Reset Password
                        </LoadingButton>
                      </Box>
                    </Stack>
                  </Form>
                </Formik>
              </Collapse>
            </Stack>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={8} display={"flex"} flexDirection={"column"} rowGap={1}>
        <Card>
          <CardContent
            style={{ display: "flex", flexDirection: "column", rowGap: 1 }}
          >
            <Typography fontWeight={"bold"} color={"textSecondary"}>
              Attendance
            </Typography>
            <Divider />
            <Box display={"flex"} columnGap={2} alignItems={"center"} py={2}>
              <Typography>Today</Typography>
              <CheckCircleOutline fontSize="small" color="success" />
            </Box>
          </CardContent>
        </Card>
        <Card>
          <CardContent
            style={{ display: "flex", flexDirection: "column", rowGap: 1 }}
          >
            <Typography fontWeight={"bold"} color={"textSecondary"}>
              Membership
            </Typography>
            <Divider />
            {profile.isSuccess && (
              <Stack rowGap={1} mt={1}>
                <Box display={"flex"} columnGap={2} alignItems={"center"}>
                  <DeviceHub fontSize="small" />
                  <Typography
                    fontWeight={"bold"}
                    variant="body2"
                    color={"textSecondary"}
                  >
                    Department
                  </Typography>
                  {profile.data.department ? (
                    <Chip
                      size="small"
                      label={profile.data.department.department_title}
                    />
                  ) : (
                    <Chip size="small" label="None" />
                  )}
                </Box>
                {profile.data?.department && (
                  <Box display={"flex"} columnGap={2} alignItems={"center"}>
                    <PersonPinCircle fontSize="small" />
                    <Typography
                      fontWeight={"bold"}
                      variant="body2"
                      color={"textSecondary"}
                    >
                      Designation
                    </Typography>
                    {profile.data?.designation ? (
                      <Chip
                        size="small"
                        label={profile.data.designation.designation_title}
                      />
                    ) : (
                      <Chip size="small" label="None" />
                    )}
                  </Box>
                )}
              </Stack>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent
            style={{ display: "flex", flexDirection: "column", rowGap: 1 }}
          >
            <Typography fontWeight={"bold"} color={"textSecondary"}>
              Payment information
            </Typography>
            <Divider />
            {employee.profile?.mode_of_payment?.payment_mode ? (
              <Stack display="flex" my={1}>
                <Typography variant="body2" color={"textSecondary"}>
                  Mode of Payment{" "}
                </Typography>
                <Box display={"flex"} columnGap={3} alignItems={"center"}>
                  <Chip
                    size={"small"}
                    label={employee.profile?.mode_of_payment?.payment_mode}
                  />
                  {!open && (
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={() => setOpen(true)}
                    >
                      <Edit fontSize="small" />
                    </IconButton>
                  )}
                </Box>
              </Stack>
            ) : (
              <Stack rowGap={1} my={1}>
                <Typography variant="body2" color={"textSecondary"}>
                  Mode of Payment None
                </Typography>
              </Stack>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardContent
            style={{ display: "flex", flexDirection: "column", rowGap: 1 }}
          >
            <Typography fontWeight={"bold"} color={"textSecondary"}>
              Work Place
            </Typography>
            <Divider />
            <Stack display="flex" my={1}>
              <Button variant="contained" onClick={handleWork}>
                Work
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
function Reimbursements({ employee }) {
  const [value, setValue] = useState(0);
  const [filter, setFilter] = useState("All");

  const FILTERS = [
    { value: "all", filter_name: "All" },
    { value: "pending", filter_name: "Pending" },
    { value: "rejected", filter_name: "Rejected" },
    { value: "approved", filter_name: "Approved" },
  ];

  const handleChange = (e, val) => {
    setValue(val);
  };

  const handleBack = () => setValue(0);
  return (
    <Stack rowGap={1}>
      <CustomTabPanel value={value} index={0}>
        <Stack rowGap={1}>
          <Box
            display="flex"
            justifyContent={"space-between"}
            alignItems={"center"}
          >
            <FormControl>
              <InputLabel>Filter</InputLabel>
              <Select
                label="Filter"
                size="small"
                value={filter}
                style={{ width: "10em" }}
                onChange={(e) => {
                  setFilter(e.target.value);
                }}
              >
                {FILTERS.map((filter) => (
                  <MenuItem value={filter.value}>{filter.filter_name}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <Button
              size="small"
              variant="contained"
              onClick={() => setValue(1)}
            >
              Apply
            </Button>
          </Box>
        </Stack>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <ReimbursementApplicationForm back={handleBack} />
      </CustomTabPanel>
    </Stack>
  );
}
function ReimbursementApplicationForm({ back }) {
  return (
    <Formik>
      <Form>
        <Stack rowGap={1}>
          <Box display={"flex"}>
            <IconButton size="small" onClick={() => back()}>
              <ArrowBack />
            </IconButton>
          </Box>

          <Field name="reimbursement">
            {(props) => {
              const { field, meta } = props;
              return (
                <TextField label="Type" placeholder="Reimbursement" select>
                  <MenuItem>1233</MenuItem>
                  <MenuItem>1233</MenuItem>
                </TextField>
              );
            }}
          </Field>
          <Field name="amount">
            {(props) => {
              const { field, meta } = props;
              return <TextField placeholder="Amount" type="number" />;
            }}
          </Field>
          <Box display={"flex"}>
            <Button variant="contained">Attach file</Button>
          </Box>

          <Typography variant="body2">PDF, JPEG, PNG only</Typography>
          <Field>
            {(props) => {
              const { field, meta } = props;
              return <TextField placeholder="Message" />;
            }}
          </Field>
          <Box
            mx={"auto"}
            display={"flex"}
            justifyContent={"center"}
            width={"33%"}
          >
            {" "}
            <LoadingButton fullWidth variant="contained" type="submit">
              Submit
            </LoadingButton>
          </Box>
        </Stack>
      </Form>
    </Formik>
  );
}
function Payslips({ employee }) {
  const { isLoading, isSuccess, isError, data, error } = useGetMonthsQuery();
  const [open, setOpen] = useState(false);
  const handleDisableportal = () => {};
  const [openMonth, setOpenMonth] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [year, setYear] = useState(dayjs());
  const [selectedMonth, setSelectedMonth] = useState();

  return (
    <Stack rowGap={1}>
      <Box display={"flex"} justifyContent={"flex-end"} rowGap={2}>
        <IconButton size="small">
          <Search fontSize="small" />
        </IconButton>
      </Box>
      <Box display={"flex"} justifyContent={"flex-end"} columnGap={2}>
        <Button variant="contained" onClick={(e) => setAnchorEl(e.target)}>
          {dayjs(year).format("YYYY")}
        </Button>
        <Button
          variant="contained"
          endIcon={openMonth ? <ArrowDropUp /> : <ArrowDropDown />}
          onClick={() => setOpenMonth(!openMonth)}
        >
          {selectedMonth ? selectedMonth.month : "Select month"}
        </Button>
      </Box>

      <Divider />
      <Collapse in={openMonth}>
        {isSuccess && (
          <Grid container spacing={1}>
            {data.map((month) => (
              <Grid item xs={3} key={month.month_no} alignItems={"start"}>
                <Button
                  variant={
                    Number(selectedMonth) == month.month_no
                      ? "contained"
                      : "text"
                  }
                  onClick={() => {
                    setSelectedMonth(month);
                    setOpenMonth(false);
                  }}
                >
                  {month.month}
                </Button>
              </Grid>
            ))}
          </Grid>
        )}
      </Collapse>
      <Popover
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        open={Boolean(anchorEl)}
        onClick={() => setAnchorEl(null)}
      >
        <Box display={"flex"} columnGap={1}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <YearCalendar value={year} onChange={(val) => setYear(val)} />
          </LocalizationProvider>
        </Box>
      </Popover>
    </Stack>
  );
}
function Attendance({ employee }) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { rtk_params } = useSelector((state) => state.commons);
  const [createLeave, setCreateLeave] = useState(false);
  const [month, setMonth] = useState(dayjs());
  const { current_user } = useSelector((state) => state.commons);
  const [selectedDay, setSelectedDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [date, setDate] = useState(dayjs().format("YYYY-MM-DD"));
  const holidays = useGetHolidaysQuery(undefined, {
    ...rtk_params,
  });
  const { isLoading, data, currentData, isFetching } = useGetAttendanceQuery(
    selectedDay,
    rtk_params
  );

  const personal_attendance = useGetPersonalAttendanceQuery(
    current_user.id,
    rtk_params
  );

  const [markAttendance, attendance_req] = useAddPersonalAttendanceMutation();

  // handling log in and ou
  const handleCheck = () => {
    markAttendance({ employee: current_user.id })
      .unwrap()
      .then(
        () => {
          dispatch(
            updateMessage({
              severity: "success",
              message: "Attendance marking success",
            })
          );
          setOpen(false);
        },
        () => {
          dispatch(
            updateMessage({
              severity: "error",
              message: "Attendance marking failed",
            })
          );
          setOpen(false);
        }
      )
      .catch((error) => {
        dispatch(
          updateMessage({
            severity: "error",
            message: "Attendance marking failed!",
          })
        );
        console.log(error);
      });
  };
  return (
    <Grid container spacing={1}>
      <Grid item xs={4}>
        <Box display="flex">
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DateCalendar
              disableFuture
              loading={holidays.isLoading}
              renderLoading={() => <DayCalendarSkeleton />}
              slots={{
                day: (current_date) => {
                  const theme = useTheme();
                  const isToday = current_date.today;
                  const isSelected =
                    !current_date.outsideCurrentMonth &&
                    holidays.data.some(
                      (hd) =>
                        hd.holiday_date == current_date.day.format("YYYY-MM-DD")
                    );
                  return isSelected ? (
                    <Badge variant="dot" color="success">
                      <PickersDay
                        day={current_date.day}
                        disabled={current_date.outsideCurrentMonth}
                        onDaySelect={(d) => {
                          setSelectedDate(dayjs(d).format("YYYY-MM-DD"));
                        }}
                        sx={{
                          bgcolor: theme.palette.success.light,
                        }}
                      />
                    </Badge>
                  ) : (
                    <PickersDay
                      day={current_date.day}
                      disabled={current_date.outsideCurrentMonth}
                      onDaySelect={(d) => {
                        setSelectedDate(dayjs(d).format("YYYY-MM-DD"));
                      }}
                      sx={{
                        border:
                          dayjs().isAfter(current_date.day) &&
                          `1px solid ${theme.palette.success.light}`,
                        bgcolor: isToday && theme.palette.primary.light,
                      }}
                    />
                  );
                },
              }}
            />
          </LocalizationProvider>
        </Box>
        <Box p={2}>
          <ListItemButton
            disabled={attendance_req.isLoading}
            onClick={handleCheck}
            style={{
              backgroundColor: theme.palette.success.light,
              borderRadius: theme.shape.borderRadius,
            }}
          >
            <ListItemIcon>
              <Timer fontSize="large" />
            </ListItemIcon>
            <ListItemText
              primary={"Check in"}
              primaryTypographyProps={{
                color: theme.palette.common.white,
                fontWeight: "bold",
              }}
              secondary={dayjs().format("DD MMM YYYY - HH:mm")}
              secondaryTypographyProps={{ color: theme.palette.common.white }}
            />
          </ListItemButton>
        </Box>

        <Card style={{ backgroundColor: "inherit" }}>
          <CardContent>
            <Box display={"flex"} justifyContent={"center"}>
              <Typography fontWeight={"bold"} color={"primary"}>
                Tasks
              </Typography>
            </Box>
            <Divider />
            <Box display={"flex"} justifyContent={"center"}>
              <Typography variant="body2" color={"textSecondary"}>
                No tasks
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid
        item
        xs={8}
        borderLeft={`1px solid ${theme.palette.text.secondary}`}
        display={"flex"}
        flexDirection={"column"}
        rowGap={2}
      >
        <Card style={{ backgroundColor: "inherit" }}>
          <CardContent>
            <Stack display={"flex"} alignItems={"center"}>
              <Typography fontWeight={"bold"} color={"primary"}>
                Leave
              </Typography>
            </Stack>
            <Divider />
            <Stack display={"flex"} alignItems={"center"}>
              <Typography variant="body2" color={"textSecondary"}>
                No leaves
              </Typography>
              <Typography variant={"body2"}>
                Your active leaves will appear here!
              </Typography>
            </Stack>
            {!createLeave && (
              <Box
                width={"100%"}
                display={"flex"}
                justifyContent={"center"}
                py={2}
              >
                <Button onClick={() => setCreateLeave(true)}>Apply</Button>
              </Box>
            )}
            <Collapse in={createLeave}>{createLeave && <NewLeave />}</Collapse>
          </CardContent>
        </Card>
        <Card style={{ backgroundColor: "inherit" }}>
          <CardContent>
            <Box display={"flex"} justifyContent={"center"}>
              <Typography fontWeight={"bold"} color={"primary"}>
                Permissions
              </Typography>
            </Box>
            <Divider />
            <Box display={"flex"} justifyContent={"center"}>
              <Typography variant="body2" color={"textSecondary"}>
                No permissions
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
function Loans({ employee }) {
  return (
    <Stack rowGap={1}>
      <Box display={"flex"} px={2} justifyContent={"flex-end"}>
        <Button variant="contained">Apply</Button>
      </Box>
      <Box display={"flex"} p={2} justifyContent={"center"}>
        <Typography flex={"flex"} color={"textSecondary"}>
          You have no loans
        </Typography>
      </Box>
    </Stack>
  );
}
