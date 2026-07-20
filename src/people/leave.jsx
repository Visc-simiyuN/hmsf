import styled from "@emotion/styled";
import {
  Add,
  AddCircleOutline,
  ArrowBack,
  ArrowDropDown,
  ArrowLeft,
  Cancel,
  CheckCircle,
  Close,
  QuestionMark,
  Search,
  Settings,
  Tune,
} from "@mui/icons-material";
import {
  Autocomplete,
  Avatar,
  Box,
  Button,
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  CardHeader,
  CardMedia,
  Checkbox,
  Chip,
  Collapse,
  Divider,
  FormControl,
  FormControlLabel,
  Grid,
  IconButton,
  Input,
  InputAdornment,
  InputLabel,
  LinearProgress,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  MenuItem,
  Popover,
  Radio,
  RadioGroup,
  Select,
  Skeleton,
  Stack,
  Step,
  StepLabel,
  Stepper,
  Tab,
  Tabs,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import {
  DateCalendar,
  DatePicker,
  LocalizationProvider,
  PickersDay,
  TimePicker,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ColoredConnector } from "../globalComponents/connector";
import { a11yProps, CustomTabPanel } from "../globalComponents/tabset";
import { Field, Form, Formik, useFormik } from "formik";
import * as Yup from "yup";
import {
  useAddBalancePolicyMutation,
  useAddHolidayMutation,
  useAddLeaveCategoryMutation,
  useAddLeaveMutation,
  useAddLeaveTypeMutation,
  useGetDesignationsQuery,
  useGetHolidaysQuery,
  useGetLeaveBalancePolicyQuery,
  useGetLeaveBalanceQuery,
  useGetLeaveCategoriesQuery,
  useGetLeaveConfigsQuery,
  useGetLeavesQuery,
  useGetLeaveTypesQuery,
  useGetLoanRequestsQuery,
  useGetPeopleQuery,
  useGetShiftsQuery,
  useGetWeekDaysQuery,
  useUpdateLeaveConfigsMutation,
} from "../redux/api/datafetch";
import { DataGrid } from "@mui/x-data-grid";
import { updatePurchaseDrawer } from "../redux/accounts";
import { openSecondaryDrawer, updateMessage } from "../redux/commons";
import { LoadingButton } from "@mui/lab";
import { RightDrawer } from "../globalComponents/rightdrawer";
import { useLocation } from "react-router";
import {
  StyledBasicModal,
  StyledMessageBox,
} from "../globalComponents/components";

const users = [
  { first_name: "Sam", last_name: "Smith" },
  { first_name: "Hendrick", last_name: "Lamar" },
  { first_name: "Victor", last_name: "Osteen" },
  { first_name: "Alison", last_name: "Buckner" },
  { first_name: "Judith", last_name: "Lawson" },
];

function Leave() {
  const [value, setValue] = useState(0);

  //form

  const handleClick = (criterion) => {
    setSelected(criterion);
    const filteredReq = data.filter((req) => {
      return req.approved === criterion ? true : false;
    });
  };

  return (
    <Box rowGap={1} p={2}>
      <Stack>
        <RightDrawer />
        <Tabs
          style={{ alignItems: "start" }}
          value={value}
          onChange={(event, newValue) => {
            setValue(newValue);
          }}
        >
          <Tab
            style={{ display: "flex", alignItems: "start" }}
            label="Leaves"
            {...a11yProps(0)}
          />
          <Tab
            style={{ display: "flex", alignItems: "start" }}
            label="Approvals"
            {...a11yProps(1)}
          />
          <Tab
            style={{ display: "flex", alignItems: "start" }}
            label="Settings"
            {...a11yProps(2)}
          />
        </Tabs>
        <CustomTabPanel value={value} index={0}>
          <LeaveHome />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          <LeaveRequests />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={2}>
          <LeaveSettings />
        </CustomTabPanel>
      </Stack>
    </Box>
  );
}

export default Leave;

const LeaveHome = () => {
  const dispatch = useDispatch();

  const { isLoading, isSuccess, isError, data, error } = useGetLeavesQuery(
    undefined,
    { pollingInterval: 30000 }
  );

  const cols = [
    {
      field: "leave_ref",
      headerName: "Leave #",
      flex: 1,
      valueFormatter: (value) => value.toUpperCase(),
    },
    {
      field: "date",
      headerName: "Date",
      flex: 1,
      valueFormatter: (value) =>
        value ? dayjs(value, "YYYY-MM-DD").format("DD MMM YYYY") : "",
    },
    {
      field: "time",
      headerName: "Time",
      flex: 1,
    },

    {
      field: "leave_type",
      headerName: "Leave",
      flex: 1,
      valueGetter: (val, row) => {
        return val.leave_title;
      },
    },
    {
      field: "employee",
      headerName: "Employee",
      flex: 2,
      valueGetter: (val, row) => {
        return `${val.first_name}  ${val.last_name}`;
      },
    },
    {
      field: "start_date",
      headerName: "Starts",
      flex: 1,
      valueGetter: (val, row) => {
        return dayjs(val, "YYYY-MM-DD").format("DD MMM YYYY");
      },
    },
    {
      field: "end_date",
      headerName: "Ends",
      flex: 1,
      valueGetter: (val, row) => {
        return dayjs(val, "YYYY-MM-DD").format("DD MMM YYYY");
      },
    },
    {
      field: "days",
      headerName: "Days",
      flex: 1,
      valueGetter: (val, row) => {
        return dayjs(row.end_date).diff(dayjs(row.start_date), "day");
      },
    },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
    },
  ];

  const approved_leaves = isSuccess
    ? data.filter((lv) => lv.status == "Approved")
    : [];

  const handleCreateLeave = () => {
    dispatch(updatePurchaseDrawer("newleave"));
    dispatch(openSecondaryDrawer(true));
  };
  return (
    <Stack rowGap={1}>
      <Box
        display={"flex"}
        justifyContent={"end"}
        alignItems={"center"}
        columnGap={1}
      >
        <Box
          display={"flex"}
          px={2}
          justifyContent={"flex-end"}
          alignItems={"center"}
        >
          <Button variant="contained" onClick={handleCreateLeave}>
            apply leave
          </Button>
        </Box>
      </Box>

      <Divider />
      {Boolean(approved_leaves.length) ? (
        <DataGrid
          disableColumnFilter
          hideFooter
          loading={isLoading}
          rows={approved_leaves}
          columns={cols}
          slotProps={{
            loadingOverlay: {
              variant: "skeleton",
              noRowsVariant: "skeleton",
            },
          }}
        />
      ) : (
        <StyledMessageBox
          text={"Approved and complete leave records will appear here"}
        />
      )}
    </Stack>
  );
};
const LeaveRequests = () => {
  const [value, setValue] = useState(0);
  const [selectedRowId, setSelectedRowId] = useState(null);
  const [selected, setSelected] = useState("approved");
  const [employee, setEmployee] = useState(null);
  const { isLoading, isSuccess, isError, data, error } = useGetLeavesQuery(
    undefined,
    { refetchOnFocus: true, refetchOnMountOrArgChange: true }
  );

  const cols = [
    {
      field: "leave_ref",
      headerName: "Leave #",
      flex: 1,
      valueFormatter: (value) => value.toUpperCase(),
    },
    {
      field: "date",
      headerName: "Date",
      flex: 1,
      valueFormatter: (value) =>
        value ? dayjs(value, "YYYY-MM-DD").format("DD MMM YYYY") : "",
    },
    {
      field: "time",
      headerName: "Time",
      flex: 1,
    },

    {
      field: "leave_type",
      headerName: "Leave",
      flex: 1,
      valueGetter: (val, row) => {
        return val.leave_title;
      },
    },
    {
      field: "employee",
      headerName: "Employee",
      flex: 2,
      valueGetter: (val, row) => {
        return `${val.first_name}  ${val.last_name}`;
      },
    },
    {
      field: "start_date",
      headerName: "Start",
      flex: 1,
      valueGetter: (val, row) => {
        return dayjs(val, "YYYY-MM-DD").format("DD MMM YYYY");
      },
    },
    {
      field: "end_date",
      headerName: "Start",
      flex: 1,
      valueGetter: (val, row) => {
        return dayjs(val, "YYYY-MM-DD").format("DD MMM YYYY");
      },
    },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
    },
  ];

  const pending_leaves = isSuccess
    ? data.filter((req) => req.status == "Pending")
    : [];

  const handleRowClick = ({ row }) => {
    setSelectedRowId(row.id);
    setValue(1);
  };

  const handleBack = () => setValue(0);

  return (
    <Stack rowGap={1}>
      <Divider />
      <CustomTabPanel value={value} index={0}>
        {Boolean(pending_leaves.length) ? (
          <DataGrid
            disableColumnFilter
            disableColumnSorting
            disableColumnMenu
            hideFooter
            loading={isLoading}
            rows={pending_leaves}
            onRowClick={handleRowClick}
            columns={cols}
            slotProps={{
              loadingOverlay: {
                variant: "skeleton",
                noRowsVariant: "skeleton",
              },
            }}
          />
        ) : (
          <StyledMessageBox text={"Leave requests will appear here"} />
        )}
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        {Boolean(selectedRowId) && (
          <LeaveView leave_id={selectedRowId} goBack={handleBack} />
        )}
      </CustomTabPanel>
    </Stack>
  );
};

const LeaveView = ({ leave_id, goBack }) => {
  const dispatch = useDispatch();
  const [removedDates, setRemovedDates] = useState([]);
  const { isLoading, isSuccess, isError, data, error } = useGetLeavesQuery(
    undefined,
    { refetchOnFocus: true, refetchOnMountOrArgChange: true }
  );
  const settings = useGetLeaveConfigsQuery();
  const partial_cancellation = settings.isSuccess
    ? settings.data.partial_cancel
    : false;

  const leave = isSuccess ? data.find((leave) => leave.id == leave_id) : null;

  const isWithinRange = (date) => {
    const isWithin =
      date.isAfter(dayjs(leave.start_date, "YYYY-MM-DD")) &&
      date.isAfter(dayjs(leave.end_date, "YYYY-MM-DD"));
    return isWithin;
  };

  const handleDateClick = (date) => {
    if (partial_cancellation) {
      if (isWithinRange(date)) {
        const date_str = date.format("YYYY-MM-DD");
        const found = removedDates.find((rd) => rd == date_str);
        if (found !== undefined) {
          // remove from the list of removed
          const removed = removedDates.filter((rd) => rd != date_str);
          setRemovedDates(removed);
        } else {
          setRemovedDates([...removedDates, date_str]);
        }
      }
    } else {
      dispatch(
        updateMessage({
          severity: "warning",
          message: "Partial cancellation is off!",
        })
      );
    }
  };

  if (isLoading) {
    return <Typography>Loading ...</Typography>;
  } else if (isSuccess) {
    return (
      <Stack rowGap={1}>
        <Box display={"flex"} justifyContent={"start"} alignItems={"center"}>
          <Button
            startIcon={<ArrowLeft />}
            variant="contained"
            onClick={() => goBack()}
          >
            Back
          </Button>

          <Box display={"flex"} justifyContent={"center"} mx={"auto"}>
            <Typography fontWeight={"bold"} color={"primary"}>
              {leave.leave_type.leave_title} Request
            </Typography>
          </Box>
        </Box>
        <Grid container spacing={1}>
          <Grid item xs={6}>
            <Typography color="textSecondary" variant="body2">
              #{leave.leave_ref.toUpperCase()}
            </Typography>
            <Typography color="textSecondary" variant="body2">
              Starts on{" "}
              {dayjs(leave.start_date, "YYYY-MM-DD").format("DD MMM YYYY")}
            </Typography>
            <Typography color="textSecondary" variant="body2">
              Ends on{" "}
              {dayjs(leave.end_date, "YYYY-MM-DD").format("DD MMM YYYY")}
            </Typography>
            <Typography color="textSecondary" variant="body2">
              Duration{" "}
              {dayjs(leave.end_date).diff(dayjs(leave.start_date), "day")} days
            </Typography>
          </Grid>
          <Grid
            item
            xs={6}
            display={"flex"}
            flexDirection={"column"}
            alignItems={"end"}
          >
            <Typography color="textSecondary" variant="body2">
              By {`${leave.employee.first_name}  ${leave.employee.last_name}`}
            </Typography>
            <Typography color="textSecondary" variant="body2">
              Applied on {dayjs(leave.date, "YYYY-MM-DD").format("DD MMM YYYY")}
            </Typography>
            <Typography color="textSecondary" variant="body2">
              At {dayjs(leave.time, "YYYY-MM-DD").format("DD MMM YYYY")}
            </Typography>
            <Typography color="textSecondary" variant="body2">
              Status {leave.status}
            </Typography>
          </Grid>
        </Grid>
        <Divider />
        <Grid container spacing={1}>
          <Grid item xs={6} display={"flex"}>
            <Box>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DateCalendar
                  slots={{
                    day: (current_date) => {
                      const theme = useTheme();
                      const isToday = current_date.today;
                      const date_str = current_date.day.format("YYYY-MM-DD");

                      const isSelected =
                        (!current_date.outsideCurrentMonth &&
                          current_date.day.isAfter(
                            dayjs(leave.start_date, "YYYY-MM-DD")
                          ) &&
                          current_date.day.isBefore(
                            dayjs(leave.end_date, "YYYY-MM-DD")
                          ) &&
                          !removedDates.includes(date_str)) ||
                        current_date.day.isSame(
                          dayjs(leave.start_date, "YYYY-MM-DD"),
                          "day"
                        ) ||
                        current_date.day.isSame(
                          dayjs(leave.end_date, "YYYY-MM-DD"),
                          "day"
                        );
                      return isSelected ? (
                        <PickersDay
                          day={current_date.day}
                          disabled={current_date.outsideCurrentMonth}
                          onDaySelect={(d) => {
                            handleDateClick(d);
                          }}
                          sx={{
                            bgcolor: theme.palette.secondary.main,
                          }}
                        />
                      ) : (
                        <PickersDay
                          day={current_date.day}
                          disabled={current_date.outsideCurrentMonth}
                          onDaySelect={(d) => {
                            handleDateClick(d);
                          }}
                          sx={{
                            bgcolor: isToday && theme.palette.primary.light,
                          }}
                        />
                      );
                    },
                  }}
                />
              </LocalizationProvider>
            </Box>
          </Grid>
          <Grid
            item
            xs={6}
            display={"flex"}
            flexDirection={"column"}
            rowGap={2}
          >
            <Stack rowGap={1}>
              <Button variant="contained" color="primary">
                Approve
              </Button>
            </Stack>
            <Stack rowGap={1}>
              <Button variant="contained" color="error">
                Reject
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </Stack>
    );
  } else {
    return <Typography>Encountered an error</Typography>;
  }
};

export const NewLeave = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const rtk_params = {
    pollingInterval: 30000,
    skipPollingIfUnfocused: true,
    refetchOnFocus: true,
    refetchOnMountOrArgChange: true,
    refetchOnReconnect: true,
  };

  const { isLoading, isSuccess, isError, data } = useGetLeaveTypesQuery(
    undefined,
    rtk_params
  );
  const employees_req = useGetPeopleQuery(undefined, rtk_params);

  //form
  const today = dayjs(new Date()).format("DD MMM YYYY");
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);
  const [emp, setEmp] = useState(null);
  const [leaveType, setLeaveType] = useState(null);
  const { current_user } = useSelector((state) => state.commons);

  const [addLeave, addLeaveReq] = useAddLeaveMutation();

  return (
    <Stack rowGap={2} p={2}>
      <Box display={"flex"} justifyContent={"center"}>
        <Typography fontWeight={"bold"} color={"primary"}>
          Leave Application
        </Typography>
      </Box>
      <Divider />
      <Grid container spacing={1}>
        {!location.pathname.includes("portal") && (
          <Grid item xs={6}>
            <Autocomplete
              fullWidth
              disabled={employees_req.isLoading}
              onChange={(e, v) => {
                setEmp(v);
              }}
              getOptionLabel={(option) =>
                `${option.first_name} ${option.last_name}`
              }
              options={employees_req.isSuccess ? employees_req.data : []}
              renderInput={(params) => (
                <TextField {...params} label="Employee" variant="outlined" />
              )}
            />
          </Grid>
        )}
        <Grid item xs={6}>
          <Autocomplete
            fullWidth
            disabled={isLoading}
            options={isSuccess ? data : []}
            onChange={(e, v) => {
              setLeaveType(v);
            }}
            getOptionLabel={(option) => option.leave_title}
            getOptionKey={(option) => {
              return option.id;
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Leave type"
                variant="outlined"
                fullWidth
              />
            )}
          />
        </Grid>
      </Grid>

      <Box display={"flex"} justifyContent={"start"} columnGap={3}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            label="Start date"
            format="DD MMM YYYY"
            value={dayjs(startDate)}
            onChange={(val) => setStartDate(dayjs(val).format("DD MMM YYYY"))}
            disablePast
          />
        </LocalizationProvider>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            label="End date"
            format="DD MMM YYYY"
            value={dayjs(endDate)}
            onChange={(val) => setEndDate(dayjs(val).format("DD MMM YYYY"))}
            disablePast
          />
        </LocalizationProvider>
      </Box>
      <Formik
        initialValues={{ reason: "" }}
        onSubmit={(values) => {
          const leave = {
            ...values,
            leave_type: leaveType.id,
            employee: emp ? emp.id : current_user.id,
            start_date: dayjs(startDate).format("YYYY-MM-DD"),
            end_date: dayjs(endDate).format("YYYY-MM-DD"),
          };
          addLeave(leave)
            .unwrap()
            .then(
              () =>
                dispatch(
                  updateMessage({ severity: "success", message: "Success" })
                ),
              () =>
                dispatch(updateMessage({ severity: "error", message: "Error" }))
            )
            .catch((error) =>
              dispatch(updateMessage({ severity: "error", message: "Error" }))
            );
        }}
        validationSchema={Yup.object({
          reason: Yup.string().required("* required"),
        })}
      >
        <Form>
          <Stack rowGap={1}>
            <Field name="reason">
              {({ field, meta }) => (
                <TextField
                  label="Reason"
                  {...field}
                  helperText={meta.touched && meta.error}
                />
              )}
            </Field>
            <Box display={"flex"} justifyContent={"center"} columnGap={2}>
              <LoadingButton
                loading={addLeaveReq.isLoading}
                variant="contained"
                color="primary"
                type="submit"
              >
                Submit
              </LoadingButton>
            </Box>
          </Stack>
        </Form>
      </Formik>
    </Stack>
  );
};

const LeaveCard = ({ values }) => {
  const {
    employee,
    leave_type,
    start_date,
    end_date,
    app_date,
    steps,
    profile_image,
    active_step,
    approved,
  } = values.request;

  const leave_type_obj = values.leave_types.filter(
    (typ) => typ.id == leave_type
  )[0];
  const user = null;

  const days_remaining = () => {
    if (dayjs().isBefore(dayjs(end_date))) {
      if (dayjs().isBefore(dayjs(start_date))) {
        const left = dayjs(end_date).diff(dayjs(start_date), "days");
        return `${left} day(s) remaining`;
      } else {
        const left = dayjs(end_date).diff(dayjs(), "days");
        return `${left} day(s) remaining`;
      }
    } else {
      return "Expired";
    }
  };

  const getValue = () => {
    let percent = 0;
    if (dayjs().isBefore(dayjs(start_date))) {
      percent = 0;
    } else if (dayjs().isAfter(dayjs(end_date))) {
      percent = 100;
    } else {
      (dayjs().diff(dayjs(start_date), "day") /
        dayjs(start_date).diff(dayjs(end_date), "day")) *
        100;
      percent = Math.abs(Math.round(percent));
    }
    return percent;
  };

  return (
    <Card>
      <CardHeader
        title={
          <Box display={"flex"} justifyContent={"space-between"}>
            <Typography variant="h6">{leave_type_obj.title}</Typography>
            <Chip
              label={approved}
              color={
                approved === "approved"
                  ? "success"
                  : approved === "pending"
                  ? "warning"
                  : "error"
              }
            />
          </Box>
        }
      />
      <CardHeader
        avatar={<Avatar src={user_image}></Avatar>}
        subheader={
          <Box display={"flex"} justifyContent={"start"} columnGap={5}>
            <Typography variant="body2">
              {employee.first_name} {employee.last_name}
            </Typography>
            <Typography variant="body2">{app_date}</Typography>
          </Box>
        }
      />

      <Stack
        display={"flex"}
        backgroundColor="aliceblue"
        rowGap={2}
        padding={2}
      >
        <Typography alignSelf={"center"}>
          For {`${dayjs(end_date).diff(dayjs(start_date), "days")} day(s)`}{" "}
        </Typography>
        <Typography alignSelf={"center"}>
          {start_date} - {end_date}
        </Typography>
        <LinearProgress
          value={getValue()}
          variant="determinate"
          sx={{ height: 8, borderRadius: 4 }}
        />
        <Typography alignSelf={"center"}>{days_remaining()}</Typography>
      </Stack>
      <CardContent>
        <Box sx={{ width: "100%" }}>
          <Stepper
            activeStep={active_step}
            alternativeLabel
            sx={{ mt: 2 }}
            connector={<ColoredConnector />}
          >
            {steps.map((label) => (
              <Step key={label.id}>
                <StepLabel
                  icon={
                    label.value == 0 ? (
                      <Cancel fontSize="small" color="error" />
                    ) : label.value == 1 ? (
                      <CheckCircle fontSize="small" color="primary" />
                    ) : (
                      <QuestionMark fontSize="small" color="primary" />
                    )
                  }
                >
                  {label.approver}
                </StepLabel>
              </Step>
            ))}
          </Stepper>
        </Box>
        <CardActions
          sx={{
            display:
              approved === "approved" || approved === "rejected"
                ? "none"
                : "flex",
            justifyContent: "space-around",
          }}
        >
          <Avatar src={profile_image}></Avatar>
          <Button
            variant="contained"
            color="success"
            disabled={user?.roles.can_approve_leave ? false : true}
          >
            Approve
          </Button>
          <Button
            variant="contained"
            color="error"
            disabled={user?.roles.can_approve_leave ? false : true}
          >
            Reject
          </Button>
        </CardActions>
      </CardContent>
    </Card>
  );
};

const LeaveSettings = () => {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Stack rowGap={1}>
      <Box display={"flex"} justifyContent={"end"}>
        <Tabs value={value} onChange={handleChange}>
          <Tab label="Leave types" {...a11yProps(0)} />
          <Tab label="Balance policy" {...a11yProps(1)} />
          <Tab label="Options" {...a11yProps(2)} />
          <Tab label="Reports" {...a11yProps(3)} />
        </Tabs>
      </Box>

      <CustomTabPanel value={value} index={0}>
        <LeaveTypes />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <BalancePolicy />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <Options />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        <Reports />
      </CustomTabPanel>
    </Stack>
  );
};

const Reports = () => {
  return <Stack>Under development</Stack>;
};

const Option = ({ item, option_id }) => {
  const dispatch = useDispatch();
  const [updateConfig, { isLoading }] = useUpdateLeaveConfigsMutation();

  const handleUpdate = async () => {
    const toggled_value = !item.value;
    const dict = { body: { [item.key]: toggled_value }, id: option_id };

    await updateConfig(dict)
      .unwrap()
      .then(
        () =>
          dispatch(
            updateMessage({
              severity: "success",
              message: "Preference update success!",
            })
          ),
        () =>
          dispatch(
            updateMessage({
              severity: "error",
              message: "Preference update error!",
            })
          )
      );
  };

  return (
    <FormControlLabel
      disabled={isLoading}
      label={item.title}
      onClick={handleUpdate}
      control={<Radio size="small" checked={item.value} />}
    />
  );
};

const Options = () => {
  const [openHoliday, setOpenHoliday] = useState(false);
  const [viewHolidays, setViewHolidays] = useState(false);
  const peopleReq = useGetPeopleQuery();
  const { isLoading, isSuccess, data, isError } = useGetLeaveConfigsQuery(
    undefined,
    {
      refetchOnFocus: true,
      refetchOnMountOrArgChange: true,
    }
  );

  if (isLoading) {
    return <Typography>Loading ...</Typography>;
  } else if (isSuccess) {
    return (
      <Stack p={1} rowGap={1}>
        <Stack
          display={"flex"}
          borderRadius={5}
          border={"1px solid gray"}
          p={2}
          rowGap={2}
        >
          <Typography variant="body2" color={"textSecondary"}>
            Weekend and holidays within leave
          </Typography>
          <Grid container spacing={1}>
            <Grid item xs={6}>
              <Option
                item={{
                  title: "Include in leave",
                  value: data.include_holiday_and_weekend,
                  key: "include_holiday_and_weekend",
                }}
                option_id={data.id}
              />
            </Grid>
            <Grid item xs={6}>
              <Option
                item={{
                  title: "Exclude in leave",
                  value: !data.include_holiday_and_weekend,
                  key: "include_holiday_and_weekend",
                }}
                option_id={data.id}
              />
            </Grid>
          </Grid>
        </Stack>
        <Stack
          display={"flex"}
          borderRadius={5}
          border={"1px solid gray"}
          p={2}
          rowGap={2}
        >
          <Typography variant="body2" color={"textSecondary"}>
            Leave cancellation reason
          </Typography>
          <Option
            item={{
              title: "Include reason",
              value: data.include_reason,
              key: "include_reason",
            }}
            option_id={data.id}
          />
        </Stack>
        <Stack
          display={"flex"}
          borderRadius={5}
          border={"1px solid gray"}
          p={2}
          rowGap={2}
        >
          <Typography variant="body2" color={"textSecondary"}>
            Cancel some days within leave
          </Typography>
          <Option
            item={{
              title: "Leave partial cancellation",
              value: data.partial_cancel,
              key: "partial_cancel",
            }}
            option_id={data.id}
          />
        </Stack>
        <Stack
          display={"flex"}
          borderRadius={5}
          border={"1px solid gray"}
          p={2}
          rowGap={2}
        >
          <Typography variant="body2" color={"textSecondary"}>
            Maximum period from today within which leave request can be made
          </Typography>
          <TextField label="Max period" select={true}>
            <MenuItem value={30}>30 days</MenuItem>
            <MenuItem value={60}>60 days</MenuItem>
            <MenuItem value={90}>90 days</MenuItem>
            <MenuItem value={180}>180 days</MenuItem>
            <MenuItem value={365}>365 days</MenuItem>
          </TextField>
          <Typography variant="body2" color={"textSecondary"}>
            * Given set value as 60 days, employee can not request for a leave
            on a date over 60 days from today.
          </Typography>
        </Stack>
        <Stack
          display={"flex"}
          borderRadius={5}
          border={"1px solid gray"}
          p={2}
          rowGap={2}
        >
          <Typography variant="body2" color={"textSecondary"}>
            Minimum period for leave application by new employee
          </Typography>
          <TextField label="Minimum period" select={true}>
            <MenuItem value={30}>30 days</MenuItem>
            <MenuItem value={60}>60 days</MenuItem>
            <MenuItem value={90}>90 days</MenuItem>
            <MenuItem value={180}>180 days</MenuItem>
            <MenuItem value={365}>365 days</MenuItem>
          </TextField>
          <Typography variant="body2" color={"textSecondary"}>
            * Given set value as 60 days, new employee can not request for a
            leave on a date before 60 days from date of employment
          </Typography>
        </Stack>
        <Stack
          display={"flex"}
          borderRadius={5}
          border={"1px solid gray"}
          p={2}
          rowGap={2}
        >
          <Typography variant="body2" color={"textSecondary"}>
            Toggle reminder for holidays, start and end of leaves
          </Typography>
          <Option
            item={{
              title: "Send reminders",
              value: data.send_reminder,
              key: "send_reminder",
            }}
            option_id={data.id}
          />
          <Collapse in={data.send_reminder}>
            <Typography variant="body2" color={"textSecondary"}>
              Period before event for sending reminder
            </Typography>
            <Grid container spacing={1}>
              <Grid item xs={8}>
                <TextField label="Period" fullWidth />
              </Grid>
              <Grid item xs={4}>
                <TextField select={true} fullWidth>
                  <MenuItem value={"hours"}>Hours</MenuItem>
                  <MenuItem value={"days"}>Days</MenuItem>
                </TextField>
              </Grid>
            </Grid>
          </Collapse>
        </Stack>
        <Stack
          display={"flex"}
          borderRadius={5}
          border={"1px solid gray"}
          p={2}
          rowGap={2}
        >
          <Typography variant="body2" color={"textSecondary"}>
            Holiday setup
          </Typography>
          <Grid container spacing={1}>
            <Grid item>
              <Button
                type="text"
                style={{ display: openHoliday ? "none" : "flex" }}
                onClick={() => setViewHolidays(true)}
              >
                View holidays
              </Button>
            </Grid>
            <Grid item>
              <Button
                type="text"
                style={{ display: openHoliday ? "none" : "flex" }}
                onClick={() => setOpenHoliday(true)}
              >
                Add holiday
              </Button>
            </Grid>
          </Grid>

          <Collapse in={openHoliday}>
            <CreateHoliday open={setOpenHoliday} />
          </Collapse>
        </Stack>
        <Stack
          display={"flex"}
          borderRadius={5}
          border={"1px solid gray"}
          p={2}
          rowGap={2}
        >
          <Typography variant="body2" color={"textSecondary"}>
            Customize leave balance for individual employee
          </Typography>
          <Option
            item={{
              title: "Customize leave balance",
              value: data.customize_leave_balance,
              key: "customize_leave_balance",
            }}
            option_id={data.id}
          />
        </Stack>
        <Stack
          display={"flex"}
          borderRadius={5}
          border={"1px solid gray"}
          p={2}
          rowGap={2}
        >
          <Approvers />
        </Stack>

        {isSuccess && (
          <Stack
            display={"flex"}
            borderRadius={5}
            border={"1px solid gray"}
            p={2}
            rowGap={2}
          >
            <Typography variant="body2" color={"textSecondary"}>
              Set leave admin
            </Typography>
            <Autocomplete
              fullWidth
              options={peopleReq.data}
              getOptionLabel={(option) => option.fullname}
              renderInput={(params) => (
                <TextField {...params} variant="outlined" label="Select user" />
              )}
            />
          </Stack>
        )}
        <StyledBasicModal
          style={{ width: "75%", margin: "auto" }}
          open={viewHolidays}
          onClose={() => setViewHolidays(false)}
        >
          <Box width={"100%"}>{viewHolidays && <HolidayViewer />}</Box>
        </StyledBasicModal>
      </Stack>
    );
  } else if (isError) {
    return (
      <Typography>Error... Its not you, its us! Please wait...</Typography>
    );
  }
};

const Approvers = () => {
  const [userApprover, setUserApprover] = useState(false);

  const { isLoading, isSuccess, data, isError } = useGetPeopleQuery();
  const desig_req = useGetDesignationsQuery(undefined, {
    refetchOnFocus: true,
    refetchOnMountOrArgChange: true,
  });
  return (
    <Stack rowGap={1}>
      <RadioGroup row>
        <FormControlLabel
          label="Approve by individual users"
          onClick={() => setUserApprover(true)}
          control={<Radio size="small" checked={userApprover} />}
        />
        <FormControlLabel
          onClick={() => setUserApprover(false)}
          label="Approve by designation member"
          control={<Radio size="small" checked={!userApprover} />}
        />
      </RadioGroup>
      {userApprover ? (
        <Autocomplete
          multiple
          fullWidth
          options={isSuccess ? data : []}
          disabled={isLoading}
          getOptionLabel={(option) => option.fullname}
          renderInput={(params) => (
            <TextField {...params} variant="outlined" label="Select user" />
          )}
        />
      ) : (
        <Autocomplete
          fullWidth
          multiple
          disabled={desig_req.isLoading}
          options={desig_req.isSuccess ? desig_req.data : []}
          getOptionLabel={(option) =>
            `${option.designation_title} -${option.department_title}`
          }
          renderInput={(params) => (
            <TextField {...params} variant="outlined" label="Select user" />
          )}
        />
      )}
    </Stack>
  );
};

const HolidayViewer = () => {
  const { isSuccess, isLoading, isError, data } = useGetHolidaysQuery();
  return (
    <Card style={{ width: "100%" }}>
      <CardContent>
        <Box display={"flex"} justifyContent={"end"}>
          <IconButton color="error">
            <Close fontSize="small" />
          </IconButton>
        </Box>
        <Divider />
        {isSuccess && (
          <List dense>
            {data.map((holiday) => (
              <ListItem>
                <Grid container spacing={1}>
                  <Grid item xs={4}>
                    <ListItemText
                      primary={holiday.holiday_title}
                      secondary={dayjs(
                        holiday.holiday_date,
                        "YYYY-MM-DD"
                      ).format("DD MMM YYYY")}
                    />
                  </Grid>
                  <Grid item xs={3}>
                    <FormControlLabel
                      disabled={true}
                      label={"Is working day"}
                      control={
                        <Checkbox
                          size="small"
                          checked={holiday.is_working_day}
                        />
                      }
                    />
                  </Grid>
                </Grid>
              </ListItem>
            ))}
          </List>
        )}
      </CardContent>
    </Card>
  );
};

const CreateHoliday = ({ open }) => {
  const dispatch = useDispatch();
  const [holiday_date, setDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [is_working_day, setIsWorkingDay] = useState(false);
  const [addHoliday, req] = useAddHolidayMutation();
  const initials = {
    holiday_title: "",
    description: "",
  };
  const validation = Yup.object({
    holiday_title: Yup.string().required("required"),
    description: Yup.string(),
  });

  const onSubmit = (values, formhelpers) => {
    addHoliday({ ...values, holiday_date, is_working_day })
      .unwrap()
      .then(
        () =>
          dispatch(updateMessage({ severity: "success", message: "Success" })),
        () => dispatch(updateMessage({ severity: "error", message: "Error" }))
      )
      .catch((error) =>
        dispatch(updateMessage({ severity: "error", message: "Error" }))
      );
  };

  return (
    <Formik
      initialValues={initials}
      validationSchema={validation}
      onSubmit={onSubmit}
    >
      <Form>
        <Stack rowGap={1}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              label="Select date"
              onChange={(date) => setDate(date.format("YYYY-MM-DD"))}
              format="DD MMM"
              value={dayjs(holiday_date, "YYYY-MM-DD")}
            />
          </LocalizationProvider>

          <Field name="holiday_title">
            {({ field, meta }) => {
              return (
                <TextField
                  label="Holiday name"
                  {...field}
                  helperText={meta.touched && meta.error}
                  error={meta.touched && meta.error}
                />
              );
            }}
          </Field>
          <Field name="description">
            {({ field, meta }) => {
              return (
                <TextField
                  label="Description"
                  {...field}
                  helperText={meta.touched && meta.error}
                  error={meta.touched && meta.error}
                />
              );
            }}
          </Field>
          <FormControlLabel
            label={"Is working day"}
            onClick={() => setIsWorkingDay(!is_working_day)}
            control={<Radio size="small" checked={is_working_day} />}
          />
          <Grid container spacing={1} px={2}>
            <Grid item xs={6}>
              <Button variant="text" color="error" onClick={() => open(false)}>
                Cancel
              </Button>
            </Grid>
            <Grid item xs={6} display={"flex"} justifyContent={"end"}>
              <LoadingButton
                type="submit"
                variant="text"
                loading={req.isLoading}
              >
                Submit
              </LoadingButton>
            </Grid>
          </Grid>
        </Stack>
      </Form>
    </Formik>
  );
};

const BalancePolicy = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const { isLoading, error, data } = useGetLeaveBalancePolicyQuery();
  const cols = [
    {
      field: "leave_type",
      headerName: "Leave type",
      flex: 1,
      valueGetter: (value, row) => {
        return `${value.leave_title}`;
      },
    },
    {
      field: "carry_forward",
      headerName: "Carry Forward",
      flex: 1,
      valueGetter: (value, row) => {
        return `${value} ${
          row.carry_forward_percent == true ? "%" : ""
        }`.trim();
      },
    },
    {
      field: "lapse_on_remaining",
      headerName: "On Remainder",
      flex: 1,
      valueGetter: (value, row) => {
        return value == true ? "Lapse" : "Encash";
      },
    },
  ];
  const rows = [];
  return (
    <Stack rowGap={1}>
      <Box display={"flex"} justifyContent={"end"} px={2}>
        <Button
          size="small"
          startIcon={<Add />}
          variant="contained"
          onClick={(e) => setAnchorEl(e.target)}
        >
          Balance policy
        </Button>
      </Box>
      <Box display={"flex"} justifyContent={"start"} px={2}>
        <Typography color={"textSecondary"}>
          What happens to leave balances
        </Typography>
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

      <Popover
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(false)}
        anchorEl={anchorEl}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Stack p={2}>
          <LeaveBalancePolicy />
        </Stack>
      </Popover>
    </Stack>
  );
};

function LeaveBalancePolicy() {
  const dispatch = useDispatch();
  const { isLoading, isSuccess, isError, data } = useGetLeaveTypesQuery();
  const [percent, setPercent] = useState(false);
  const [lapse_remainder, setLapseRemainder] = useState(false);
  const [leave_type, setLeaveType] = useState(isSuccess ? data[0] : "");

  const [addPolicy, policy_req] = useAddBalancePolicyMutation();

  const handleSubmit = (values, helpers) => {
    const policy = {
      leave_type: leave_type.id,
      carry_forward_percent: percent,
      lapse_on_remaining: lapse_remainder,
      ...values,
    };
    addPolicy(policy)
      .unwrap()
      .then(
        () =>
          dispatch(updateMessage({ severity: "success", message: "Success" })),
        () => dispatch(updateMessage({ severity: "error", message: "Error" }))
      )
      .catch((error) =>
        dispatch(updateMessage({ severity: "error", message: "Error" }))
      );
  };
  return (
    <Formik
      initialValues={{
        carry_forward: "",
      }}
      onSubmit={handleSubmit}
      validationSchema={Yup.object({
        carry_forward: Yup.string().required("* required"),
      })}
    >
      <Form>
        <Stack rowGap={1}>
          <Autocomplete
            fullWidth
            disabled={isLoading}
            options={isSuccess ? data : []}
            onChange={(e, v) => {
              setLeaveType(v);
            }}
            getOptionLabel={(option) => option.leave_title}
            getOptionKey={(option) => {
              return option.id;
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Leave type"
                variant="outlined"
                fullWidth
              />
            )}
          />
          <Field name="carry_forward">
            {({ field, meta }) => {
              return (
                <TextField
                  {...field}
                  label=" Carry forward amount"
                  helperText={meta.touched && meta.error}
                />
              );
            }}
          </Field>
          <FormControlLabel
            label="Percent"
            control={
              <Radio
                size="small"
                checked={percent}
                onClick={() => setPercent(!percent)}
              />
            }
          />
          <FormControlLabel
            label="Lapse remainder"
            control={
              <Radio
                size="small"
                checked={lapse_remainder}
                onClick={() => setLapseRemainder(!lapse_remainder)}
              />
            }
          />
          <LoadingButton
            type="'submit"
            variant="contained"
            loading={policy_req.isLoading}
          >
            Submit
          </LoadingButton>
        </Stack>
      </Form>
    </Formik>
  );
}

function LeaveTypes() {
  const dispatch = useDispatch();
  const theme = useTheme();
  const [value, setValue] = useState(0);
  const [currentLeave, setCurrentLeave] = useState(null);
  const { isLoading, isSuccess, isError, data } = useGetLeaveTypesQuery();

  const handleCreateLeaveType = () => {
    dispatch(updatePurchaseDrawer("leavetype"));
    dispatch(openSecondaryDrawer(true));
  };

  const handleBack = () => setValue(0);
  return (
    <Box p={1}>
      {isLoading && "Loading ..."}
      {isError && "Error fethcing request ..."}
      <CustomTabPanel value={value} index={0}>
        {isSuccess && (
          <Grid container spacing={1}>
            <Grid item xs={4}>
              <CardActionArea
                style={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "row",
                  borderRadius: 5,
                  backgroundColor: theme.palette.primary.light,
                }}
                onClick={handleCreateLeaveType}
              >
                <Add
                  fontSize="small"
                  style={{ color: theme.palette.common.white }}
                />
                <Typography
                  variant="subtitle1"
                  color={theme.palette.common.white}
                >
                  New leave type
                </Typography>
              </CardActionArea>
            </Grid>
            {data.length ? (
              data.map((leave) => (
                <Grid item xs={4} key={leave.id}>
                  <CardActionArea
                    onClick={() => {
                      setCurrentLeave(leave);
                      setValue(1);
                    }}
                  >
                    <LeaveTypeCard leave={leave} />
                  </CardActionArea>
                </Grid>
              ))
            ) : (
              <Grid item>No leaves </Grid>
            )}
          </Grid>
        )}
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        {Boolean(currentLeave) && (
          <LeavetypeView leavetype={currentLeave} goBack={handleBack} />
        )}
      </CustomTabPanel>
    </Box>
  );
}

const LeavetypeView = ({ leavetype, goBack }) => {
  const { isLoading, isSuccess, isError, data } = useGetLeaveBalanceQuery({
    leave: leavetype.id,
  });

  const cols = [
    {
      field: "fullname",
      headerName: "Employee",
      flex: 2,
    },
    {
      field: "balance",
      headerName: "Balance",
      flex: 1,
    },
  ];

  if (isLoading) {
    return (
      <Box display={"flex"}>
        <Typography>Loading ...</Typography>
      </Box>
    );
  } else if (isSuccess) {
    return (
      <Stack rowGap={1}>
        <Box display={"flex"} alignItems={"center"} columnGap={2}>
          <IconButton size="small" onClick={() => goBack()}>
            <ArrowBack />
          </IconButton>
          <Typography fontWeight={"bold"} variant="body2" color="textSecondary">
            {leavetype?.leave_title.toUpperCase()} BALANCES
          </Typography>
        </Box>
        <Divider />
        {Boolean(data.length) ? (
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
        ) : (
          <StyledMessageBox text={"No employee balances set"} />
        )}
      </Stack>
    );
  } else {
    return (
      <Box display={"flex"}>
        <Typography>Error loading data</Typography>
      </Box>
    );
  }
};

export function CreateLeaveType() {
  const [paid, setPaid] = useState(false);
  const [percent, setPercent] = useState(false);
  const [leave_category, setLeaveCategory] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [
    addLeaveType,
    {
      data: addData,
      isSuccess: addSuccess,
      isLoading: addloading,
      error: addError,
      isError: addIsError,
    },
  ] = useAddLeaveTypeMutation();
  const { data, isSuccess, isLoading, error, isError } =
    useGetLeaveCategoriesQuery();
  const leaveForm = useFormik({
    initialValues: {
      leave_title: "",
      amount: "",
      max_days: 0,
    },
    onSubmit: (values) => {
      const leavetype = {
        ...values,
        paid,
        percent,
        leave_category,
      };
      addLeaveType(leavetype);
    },
    validationSchema: Yup.object({
      leave_title: Yup.string().required("* required"),
      max_days: Yup.string().required("* required"),
    }),
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        leaveForm.handleSubmit(e);
      }}
    >
      <Stack rowGap={2} p={2}>
        <Typography variant="body1" fontWeight={"bold"} color={"primary"}>
          Create Leave Type
        </Typography>
        <Grid container spacing={1}>
          <Grid item xs={9}>
            <FormControl fullWidth>
              <InputLabel>Category</InputLabel>
              <Select
                label="Category"
                size="small"
                value={leave_category}
                fullWidth
                disabled={isLoading}
                onChange={(e) => setLeaveCategory(e.target.value)}
              >
                {isSuccess &&
                  data.map((category) => {
                    return (
                      <MenuItem key={category?.id} value={category}>
                        {category?.category_name}
                      </MenuItem>
                    );
                  })}
              </Select>
            </FormControl>
          </Grid>
          <Grid
            item
            xs={3}
            display={"flex"}
            alignItems={"center"}
            justifyContent={"center"}
          >
            <IconButton size="small" onClick={(e) => setAnchorEl(e.target)}>
              <AddCircleOutline />
            </IconButton>
          </Grid>
        </Grid>

        <TextField
          label="Leave title"
          {...leaveForm.getFieldProps("leave_title")}
          id="leave_title"
          name="leave_title"
        />
        <TextField
          label="Maximum days per annum"
          {...leaveForm.getFieldProps("max_days")}
          id="max_days"
          name="max_days"
        />
        <FormControlLabel
          label="Paid"
          control={<Checkbox checked={paid} onClick={() => setPaid(!paid)} />}
        />
        <Collapse in={paid}>
          <Stack rowGap={1}>
            <Box display={"flex"} alignItems={"center"} columnGap={1}>
              {!percent && (
                <Typography variant="h6" color={"textSecondary"}>
                  Ksh
                </Typography>
              )}
              <TextField
                {...leaveForm.getFieldProps("amount")}
                type="number"
                id="amount"
                name="amount"
                variant="outlined"
                label="Amount"
              />
              {percent && (
                <Typography variant="h6" color={"textSecondary"}>
                  %
                </Typography>
              )}
            </Box>

            <FormControlLabel
              label="Percent"
              control={
                <Checkbox
                  checked={percent}
                  onClick={() => setPercent(!percent)}
                />
              }
            />
          </Stack>
        </Collapse>
        <Box display={"flex"} justifyContent={"center"}>
          <LoadingButton
            loading={addloading}
            size={"small"}
            type="submit"
            variant="contained"
          >
            Submit
          </LoadingButton>
        </Box>
        <Popover
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        >
          <CreateLeaveCategory />
        </Popover>
      </Stack>
    </form>
  );
}

function LeaveTypeCard({ leave }) {
  return (
    <Card>
      <CardHeader
        subheader={
          <Typography variant="body2" fontWeight={"bold"}>
            {leave.leave_title}
          </Typography>
        }
      />
      <CardMedia
        src="/assets/defaults/picture.png"
        component={"img"}
        height={100}
      />
      <CardContent>
        <Typography variant="body2" fontWeight={"bold"}>
          {leave.leave_category.category_name.toUpperCase()}
        </Typography>
        <Typography variant="body2">Max days {leave.max_days}</Typography>
        {leave.paid ? (
          <Chip size="small" color="primary" label="paid" />
        ) : (
          <Chip size="small" color="secondary" label="Not paid" />
        )}
      </CardContent>
    </Card>
  );
}

function CreateLeaveCategory() {
  const [addCategory, { isLoading, isSuccess, data, isError }] =
    useAddLeaveCategoryMutation();
  return (
    <Formik
      initialValues={{
        category_name: "",
      }}
      onSubmit={(values) => {
        addCategory(values)
          .unwrap()
          .then(
            () => {
              alert("Success");
            },
            () => alert("Failed")
          )
          .catch((error) => console.log(error));
      }}
      validationSchema={Yup.object({
        category_name: Yup.string().required("* required"),
      })}
    >
      <Form>
        <Stack rowGap={1} p={2}>
          <Field name="category_name">
            {({ field, meta }) => {
              return (
                <TextField
                  variant="outlined"
                  fullWidth
                  {...field}
                  label={"Category"}
                  helperText={meta.touched && meta.error}
                />
              );
            }}
          </Field>
          <LoadingButton loading={isLoading} variant="contained" type="submit">
            Submit
          </LoadingButton>
        </Stack>
      </Form>
    </Formik>
  );
}
