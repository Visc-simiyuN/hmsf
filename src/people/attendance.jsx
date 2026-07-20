import {
  Autocomplete,
  Avatar,
  Box,
  Button,
  Collapse,
  Divider,
  FormControl,
  FormControlLabel,
  Grid,
  IconButton,
  Input,
  InputLabel,
  ListItemText,
  MenuItem,
  Popover,
  Radio,
  RadioGroup,
  Select,
  Skeleton,
  Slide,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import { LoadingButton } from "@mui/lab";
import {
  DateCalendar,
  DatePicker,
  DayCalendarSkeleton,
  LocalizationProvider,
  MobileTimePicker,
  PickersDay,
  StaticDatePicker,
  TimePicker,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useCallback, useState } from "react";
import { a11yProps, CustomTabPanel } from "../globalComponents/tabset";
import {
  useAddAttendanceMutation,
  useGetAttendanceQuery,
  useGetDepartmentsQuery,
  useGetHolidaysQuery,
  useGetPeopleQuery,
  useGetWorkCalendarQuery,
  useLazyGetDesignationsQuery,
  useUpdateWorkCalendarMutation,
} from "../redux/api/datafetch";
import { DataGrid, useGridApiRef } from "@mui/x-data-grid";
import dayjs from "dayjs";
import {
  AddCircleOutline,
  ArrowBack,
  BarChart,
  CheckCircle,
  CheckCircleOutline,
  PrintOutlined,
  RemoveCircle,
  RemoveCircleOutline,
  SettingsOutlined as SetIcon,
} from "@mui/icons-material";
import { useGetShiftsQuery, useGetWeekDaysQuery } from "../redux/api/datafetch";
import { Field, FieldArray, Form, Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { StyledMessageBox } from "../globalComponents/components";
import { updateMessage } from "../redux/commons";

export default function Attendance() {
  const [value, setValue] = useState(0);
  return (
    <Stack rowGap={1} p={2}>
      <Tabs
        style={{ alignItems: "start" }}
        value={value}
        onChange={(event, newValue) => {
          setValue(newValue);
        }}
      >
        <Tab
          style={{ display: "flex", alignItems: "start" }}
          label="Register"
          {...a11yProps(0)}
        />
        <Tab
          style={{ display: "flex", alignItems: "start" }}
          label="Scheduler"
          {...a11yProps(1)}
        />
        <Tab
          style={{ display: "flex", alignItems: "start" }}
          label="Preferences"
          {...a11yProps(2)}
        />
        <Tab
          style={{ display: "flex", alignItems: "start" }}
          label="Settings"
          {...a11yProps(3)}
        />
      </Tabs>
      <CustomTabPanel value={value} index={0}>
        <Register />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Scheduler />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <Preferences />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        <Settings />
      </CustomTabPanel>
    </Stack>
  );
}

const Register = () => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const { rtk_params } = useSelector((state) => state.commons);
  const [value, setValue] = useState(0);
  const [selectedDay, setSelectedDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [date, setDate] = useState(dayjs().format("YYYY-MM-DD"));
  const department_query = useGetDepartmentsQuery();
  const holidays = useGetHolidaysQuery(undefined, rtk_params);
  const [sorted, setSorted] = useState(null);
  const [department, setDepartment] = useState(null);
  const [val, setVal] = useState(0);
  const [action, setAction] = useState("login");
  const [designation, setDesignation] = useState(null);
  const people = useGetPeopleQuery();
  const { isLoading, isSuccess, data, currentData, isFetching } =
    useGetAttendanceQuery(selectedDay, rtk_params);

  const [addAttendance, addAttendanceReq] = useAddAttendanceMutation();

  const [
    trigger,
    {
      isLoading: desLoading,
      isSuccess: desIsSuccess,
      data: desData,
      isError: desIsError,
    },
  ] = useLazyGetDesignationsQuery();

  const [anchorEl, setAnchorEl] = useState(null);
  const [sortSchema, setSortSchema] = useState(null);

  const sort_data = useCallback(() => {
    const clean_data = data?.filter(
      (user) => user.department.id == sortSchema.department?.id
    );
  }, [sortSchema]);
  const cols = [
    {
      field: "user",
      headerName: "Name",
      flex: 1.5,
      renderCell: ({ value }) => {
        return (
          <Box
            display={"flex"}
            columnGap={1}
            alignItems={"center"}
            height={"100%"}
          >
            <Avatar
              src={value?.emloyee_profile?.profile_image}
              style={{ height: 30, width: 30 }}
              alte={"profile_image"}
            />
            {value.fullname}
          </Box>
        );
      },
    },

    {
      field: "login",
      headerName: "Login",
      flex: 1,
      valueFormatter: (value) =>
        value ? dayjs(value, "YYYY-MM-DDTHH:mm:ssZ").format("HH:mm:ss") : "",
    },
    {
      field: "logout",
      headerName: "Logout",
      flex: 1,
      valueFormatter: (value) =>
        value ? dayjs(value, "YYYY-MM-DDTHH:mm:ssZ").format("HH:mm:ss") : "",
    },
    {
      field: "status",
      headerName: "On time",
      flex: 0.5,
      renderCell: ({ value }) => {
        return (
          <Box display="flex" height={"100%"} alignItems={"center"}>
            <RemoveCircle fontSize="small" color="error" />
          </Box>
        );
      },
    },
  ];

  const _cols = [
    {
      field: "fullname",
      headerName: "Name",
      flex: 1.5,
      renderCell: ({ value, row }) => {
        return (
          <Box display={"flex"} columnGap={1} alignItems={"center"}>
            <Avatar
              src={row.employee_profile?.profile_image}
              style={{ height: 30, width: 30 }}
              alt={"profile_image"}
            />
            {value}
          </Box>
        );
      },
    },
    {
      field: "department",
      headerName: "Department",
      flex: 0.5,
      valueGetter: (value, row) =>
        row.employee_profile.department?.department_title,
    },
    {
      field: "designation",
      headerName: "Designation",
      flex: 0.5,
      valueGetter: (value, row) =>
        row.employee_profile.designation?.designation_title,
    },
  ];

  const [mannualCheck, setMannualCheck] = useState(false);
  const getHolidayTitle = () => {
    let title = "";
    if (!Boolean(selectedDay)) {
      return title;
    }

    const holiday = holidays.isSuccess
      ? holidays.data.filter((hd) => hd.holiday_date == selectedDay)
      : [];
    if (holiday.length) {
      title = holiday[0].holiday_title;
    }
    return title;
  };

  const handleApply = () => {
    setAnchorEl(null);
    setSortSchema({
      date,
      department,
      designation,
    });
  };

  const getRows = () => {
    if (mannualCheck) {
      return people.isSuccess ? people.data : [];
    } else {
      return Boolean(sorted) ? sorted : data;
    }
  };

  const apiRef = useGridApiRef();

  const handleMannualCheck = () => {
    const selected_rows = Array.from(apiRef.current.getSelectedRows().values());
    const user_ids = selected_rows.map((user) => user.id);
    const data = {
      action,
      user_ids,
    };
    addAttendance(data)
      .unwrap()
      .then(
        () =>
          dispatch(
            updateMessage({
              severity: "success",
              message: "Attendance marking success",
            })
          ),
        () =>
          dispatch(
            updateMessage({
              severity: "error",
              message: "Attendance marking failed",
            })
          )
      );
  };

  return (
    <Stack rowGap={1}>
      <Popover
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        open={Boolean(anchorEl)}
        anchorOrigin={{ horizontal: "center", vertical: "bottom" }}
      >
        <Stack rowGap={1} p={2}>
          <Box display={"flex"} mx={"auto"}>
            <Typography variant="subtitle1">Customize Sorting</Typography>
          </Box>
          <Divider variant="middle" />
          <Box display={"flex"} columnGap={1} alignItems={"center"}>
            <FormControl fullWidth>
              <InputLabel>Department</InputLabel>
              <Select
                label="Department"
                size="small"
                value={department}
                fullWidth
                disabled={department_query.isLoading}
                onChange={(e) => {
                  setDepartment(e.target.value);
                  trigger(e.target.value.id);
                }}
              >
                {department_query.isSuccess &&
                  department_query.data.map((department) => {
                    return (
                      <MenuItem key={department?.id} value={department}>
                        {department?.department_title}
                      </MenuItem>
                    );
                  })}
              </Select>
            </FormControl>
          </Box>
          <Box display={"flex"} columnGap={1} alignItems={"center"}>
            <FormControl fullWidth>
              <InputLabel>Designation</InputLabel>
              <Select
                label="Designation"
                size="small"
                value={designation}
                fullWidth
                disabled={desLoading || department == null}
                onChange={(e) => setDesignation(e.target.value)}
              >
                {desIsSuccess &&
                  desData.map((designation) => {
                    return (
                      <MenuItem key={designation?.id} value={designation}>
                        {designation?.designation_title}
                      </MenuItem>
                    );
                  })}
              </Select>
            </FormControl>
          </Box>
          <Box>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                disableFuture
                label={"Select date"}
                format="DD MMM YYYY"
              />
            </LocalizationProvider>
          </Box>
          <Box display={"flex"} justifyContent={"space-between"} p={2}>
            <Button
              variant="contained"
              color="error"
              size="small"
              onClick={() => setAnchorEl(null)}
            >
              Cancel
            </Button>
            <Button variant="contained" size="small" onClick={handleApply}>
              Apply
            </Button>
          </Box>
        </Stack>
      </Popover>

      <Box display={"flex"} justifyContent="end">
        <Tabs
          value={value}
          onChange={(event, newValue) => {
            setValue(newValue);
          }}
        >
          <Tab label="Checking" {...a11yProps(0)} />
          <Tab label="Requests" {...a11yProps(1)} />
          <Tab label="Work calendar" {...a11yProps(2)} />
        </Tabs>
      </Box>
      <Divider />
      <CustomTabPanel value={value} index={0}>
        <Grid
          container
          spacing={1}
          columns={{ xs: 8, sm: 8, md: 8, lg: 12, xl: 12 }}
        >
          <Grid
            item
            xs={8}
            display={"flex"}
            flexDirection={"column"}
            rowGap={2}
          >
            <Box
              display={"flex"}
              alignItems={"center"}
              justifyContent={"space-between"}
            >
              <Box display={"flex"} columnGap={2}>
                <Button
                  startIcon={<SetIcon fontSize="small" />}
                  size="small"
                  onClick={(e) => setAnchorEl(e.target)}
                >
                  Custom Sort
                </Button>
                <Button
                  size="small"
                  startIcon={<CheckCircleOutline fontSize="small" />}
                  onClick={(e) => {
                    setMannualCheck(!mannualCheck);
                  }}
                  variant={mannualCheck ? "contained" : "text"}
                >
                  Mannual Checking
                </Button>
                <Button
                  size="small"
                  startIcon={<BarChart fontSize="small" />}
                  variant={"text"}
                >
                  Stats
                </Button>
              </Box>
              <Box>
                <ListItemText
                  primary={
                    selectedDay !== null &&
                    dayjs(selectedDay).format("DD MMM YYYY")
                  }
                  secondary={getHolidayTitle()}
                  primaryTypographyProps={{
                    fontWeight: "bold",
                    color: theme.palette.text.secondary,
                  }}
                />
              </Box>
            </Box>
            {mannualCheck && (
              <Box
                columnGap={1}
                display={"flex"}
                justifyContent="flex-end"
                alignItems={"center"}
              >
                <Box columnGap={1} display={"flex"} alignItems={"center"}>
                  <FormControl>
                    <InputLabel>Action</InputLabel>
                    <Select
                      label="Action"
                      size="small"
                      value={action}
                      style={{ width: "10em" }}
                      onChange={(e) => {
                        setAction(e.target.value);
                      }}
                    >
                      <MenuItem value={"login"}>Login</MenuItem>
                      <MenuItem value={"logout"}>Logout</MenuItem>
                    </Select>
                  </FormControl>
                  <LoadingButton
                    loading={addAttendanceReq.isLoading}
                    variant="contained"
                    color="success"
                    onClick={handleMannualCheck}
                  >
                    Go
                  </LoadingButton>
                </Box>
              </Box>
            )}

            <DataGrid
              disableColumnFilter
              disableColumnSorting
              disableColumnMenu
              rowSelection={mannualCheck}
              checkboxSelection={mannualCheck}
              apiRef={mannualCheck ? apiRef : undefined}
              getRowId={(row) => row.id}
              hideFooter
              loading={mannualCheck ? isLoading : people.isLoading}
              rows={getRows()}
              columns={mannualCheck ? _cols : cols}
              slotProps={{
                loadingOverlay: {
                  variant: "skeleton",
                  noRowsVariant: "skeleton",
                },
              }}
            />
          </Grid>
          <Grid item xs={4} columnGap={1}>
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
                      holidays.data.filter(
                        (hd) =>
                          hd.holiday_date ==
                          current_date.day.format("YYYY-MM-DD")
                      ).length > 0;

                    return isSelected ? (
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
                    ) : (
                      <PickersDay
                        day={current_date.day}
                        disabled={current_date.outsideCurrentMonth}
                        onDaySelect={(d) => {
                          setSelectedDate(dayjs(d).format("YYYY-MM-DD"));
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
            <Divider />
            <Stack display={"flex"}></Stack>
          </Grid>
        </Grid>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}></CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <WorkCalendar />
      </CustomTabPanel>
    </Stack>
  );
};

const HalfDay = () => {
  const { isLoading, isSuccess, isError, data } = useGetWorkCalendarQuery();
  if (isLoading) {
    return <StyledMessageBox text={"Loading ..."} />;
  } else if (isSuccess) {
    return (
      <Formik
        initialValues={{
          schedule: [{ title: "", start_time: dayjs(), stop_time: dayjs() }],
        }}
      >
        <Form>
          <Stack
            display={"flex"}
            borderRadius={5}
            border={"1px solid gray"}
            p={2}
            rowGap={2}
          >
            <Typography variant="body2" color={"textSecondary"}>
              Half day working
            </Typography>
            <AdvancedCalendarOption
              item={{
                title: "Enable half-day working",
                value: data.half_day_working,
                key: "half_day_working",
              }}
              pref_id={data.id}
            />
            <Collapse in={data.half_day_working}>
              <Typography variant="body2" color={"textSecondary"}>
                Create schedule
              </Typography>
              <Stack rowGap={1}>
                <FieldArray name="schedule">
                  {(props) => {
                    const { push, remove, form } = props;
                    const { schedule } = form.values;

                    return (
                      <Stack rowGap={1}>
                        {schedule.map((rec, index) => {
                          return (
                            <Grid container spacing={1} key={index}>
                              <Grid item xs={4}>
                                <Field name={`schedule[${index}].title`}>
                                  {({ field }) => (
                                    <TextField
                                      fullWidth
                                      label="Title"
                                      {...field}
                                    />
                                  )}
                                </Field>
                              </Grid>

                              <Grid item xs={3}>
                                <Field name={`schedule[${index}].start_time`}>
                                  {({ field }) => (
                                    <LocalizationProvider
                                      dateAdapter={AdapterDayjs}
                                    >
                                      <TimePicker
                                        label="Start time"
                                        format="HH : mm"
                                        ampm={false}
                                      />
                                    </LocalizationProvider>
                                  )}
                                </Field>
                              </Grid>
                              <Grid item xs={3}>
                                <Field name={`schedule[${index}].stop_time`}>
                                  {({ field }) => (
                                    <LocalizationProvider
                                      dateAdapter={AdapterDayjs}
                                    >
                                      <TimePicker
                                        label="Stoppage time"
                                        format="HH : mm"
                                        ampm={false}
                                      />
                                    </LocalizationProvider>
                                  )}
                                </Field>
                              </Grid>

                              {index > 0 && (
                                <Grid
                                  item
                                  xs={1}
                                  display={"flex"}
                                  justifyContent={"center"}
                                  alignItems={"center"}
                                >
                                  <IconButton
                                    color="error"
                                    size="small"
                                    onClick={() => remove(index)}
                                  >
                                    <RemoveCircleOutline fontSize="small" />
                                  </IconButton>
                                </Grid>
                              )}
                              <Grid
                                item
                                xs={1}
                                display={"flex"}
                                justifyContent={"center"}
                                alignItems={"center"}
                              >
                                <IconButton
                                  size="small"
                                  color="primary"
                                  onClick={() =>
                                    push({
                                      title: "",
                                      start_time: 0,
                                      stop_time: "",
                                    })
                                  }
                                >
                                  <AddCircleOutline fontSize="small" />
                                </IconButton>
                              </Grid>
                            </Grid>
                          );
                        })}
                      </Stack>
                    );
                  }}
                </FieldArray>
              </Stack>
            </Collapse>
          </Stack>
        </Form>
      </Formik>
    );
  } else {
    return <StyledMessageBox text={"An error occured!"} />;
  }
};

const Shifts = () => {
  const { isLoading, isSuccess, isError, data } = useGetWorkCalendarQuery();
  if (isSuccess) {
    return (
      <Formik
        initialValues={{
          shifts: [{ title: "", start_time: dayjs(), stop_time: dayjs() }],
        }}
      >
        <Form>
          <Stack
            display={"flex"}
            borderRadius={5}
            border={"1px solid gray"}
            p={2}
            rowGap={2}
          >
            <Typography variant="body2" color={"textSecondary"}>
              Shift working
            </Typography>
            <AdvancedCalendarOption
              item={{
                title: "Enable shift working",
                value: data.shift_working,
                key: "shift_working",
              }}
              pref_id={data.id}
            />

            <Collapse in={data.shift_working}>
              <Typography variant="body2" color={"textSecondary"}>
                Create shift
              </Typography>
              <Stack rowGap={1}>
                <FieldArray name="shifts">
                  {(props) => {
                    const { push, remove, form } = props;
                    const { shifts } = form.values;

                    return (
                      <Stack rowGap={1}>
                        {shifts.map((rec, index) => {
                          return (
                            <Grid container spacing={1} key={index}>
                              <Grid item xs={4}>
                                <Field name={`shifts[${index}].title`}>
                                  {({ field }) => (
                                    <TextField
                                      fullWidth
                                      label="Title"
                                      {...field}
                                    />
                                  )}
                                </Field>
                              </Grid>

                              <Grid item xs={3}>
                                <Field name={`shifts[${index}].start_time`}>
                                  {({ field }) => (
                                    <LocalizationProvider
                                      dateAdapter={AdapterDayjs}
                                    >
                                      <TimePicker
                                        label="Start time"
                                        format="HH : mm"
                                        ampm={false}
                                      />
                                    </LocalizationProvider>
                                  )}
                                </Field>
                              </Grid>
                              <Grid item xs={3}>
                                <Field name={`shifts[${index}].stop_time`}>
                                  {({ field }) => (
                                    <LocalizationProvider
                                      dateAdapter={AdapterDayjs}
                                    >
                                      <TimePicker
                                        label="Stoppage time"
                                        format="HH : mm"
                                        ampm={false}
                                      />
                                    </LocalizationProvider>
                                  )}
                                </Field>
                              </Grid>

                              {index > 0 && (
                                <Grid
                                  item
                                  xs={1}
                                  display={"flex"}
                                  justifyContent={"center"}
                                  alignItems={"center"}
                                >
                                  <IconButton
                                    color="error"
                                    size="small"
                                    onClick={() => remove(index)}
                                  >
                                    <RemoveCircleOutline fontSize="small" />
                                  </IconButton>
                                </Grid>
                              )}
                              <Grid
                                item
                                xs={1}
                                display={"flex"}
                                justifyContent={"center"}
                                alignItems={"center"}
                              >
                                <IconButton
                                  size="small"
                                  color="primary"
                                  onClick={() =>
                                    push({
                                      title: "",
                                      start_time: 0,
                                      stop_time: "",
                                    })
                                  }
                                >
                                  <AddCircleOutline fontSize="small" />
                                </IconButton>
                              </Grid>
                            </Grid>
                          );
                        })}
                      </Stack>
                    );
                  }}
                </FieldArray>
              </Stack>
            </Collapse>
          </Stack>
        </Form>
      </Formik>
    );
  }
};

const DayBreak = ({ week_days }) => {
  const [day_break, setEnableDayBreak] = useState(false);
  const [automatic, setAutomatic] = useState(false);
  const [manual, setMannual] = useState(false);
  const { isLoading, isSuccess, isError, data } = useGetWorkCalendarQuery();

  if (isSuccess) {
    return (
      <Formik
        initialValues={{
          day_break: [
            { day: "", title: "", start_time: dayjs(), stop_time: dayjs() },
          ],
        }}
      >
        <Form>
          <Stack
            display={"flex"}
            borderRadius={5}
            border={"1px solid gray"}
            p={2}
            rowGap={2}
          >
            <Typography variant="body2" color={"textSecondary"}>
              Day break
            </Typography>
            <AdvancedCalendarOption
              item={{
                title: "Enable day breaks",
                value: data.day_breaks,
                key: "day_breaks",
              }}
              pref_id={data.id}
            />

            <Collapse in={data.day_breaks}>
              <Typography variant="body2" color={"textSecondary"}>
                Create break
              </Typography>
              <Stack rowGap={1}>
                <Typography variant="body2" color={"textSecondary"}>
                  * Mannual mode requires employee to effect break personally
                  hence different time logs.
                </Typography>
                <Typography variant="body2" color={"textSecondary"}>
                  * Automatic mode logs same break time out for all employees
                </Typography>
                <AdvancedCalendarOption
                  item={{
                    title: "Automatic",
                    value: data.automatic_day_break,
                    key: "automatic_day_break",
                  }}
                  pref_id={data.id}
                />
                <AdvancedCalendarOption
                  item={{
                    title: "Automatic",
                    value: data.automatic_day_break,
                    key: "automatic_day_break",
                  }}
                  pref_id={data.id}
                />
                <FieldArray name="day_break">
                  {(props) => {
                    const { push, remove, form } = props;
                    const { day_break } = form.values;

                    return (
                      <Stack rowGap={1}>
                        {day_break.map((rec, index) => {
                          return (
                            <Grid container spacing={1} key={index}>
                              <Grid item xs={3}>
                                <Field name={`day_break[${index}].day`}>
                                  {({ field }) => (
                                    <TextField
                                      placeholder="Select day"
                                      fullWidth
                                      select={true}
                                    >
                                      {week_days.map((day) => (
                                        <MenuItem value={day}>
                                          {day.weekday}
                                        </MenuItem>
                                      ))}
                                    </TextField>
                                  )}
                                </Field>
                              </Grid>
                              <Grid item xs={3}>
                                <Field name={`day_break[${index}].title`}>
                                  {({ field }) => (
                                    <TextField
                                      fullWidth
                                      label="Title"
                                      {...field}
                                    />
                                  )}
                                </Field>
                              </Grid>

                              <Grid item xs={2}>
                                <Field name={`day_break[${index}].start_time`}>
                                  {({ field }) => (
                                    <LocalizationProvider
                                      dateAdapter={AdapterDayjs}
                                    >
                                      <TimePicker
                                        label="Start"
                                        format="HH : mm"
                                        ampm={false}
                                      />
                                    </LocalizationProvider>
                                  )}
                                </Field>
                              </Grid>
                              <Grid item xs={2}>
                                <Field name={`day_break[${index}].stop_time`}>
                                  {({ field }) => (
                                    <LocalizationProvider
                                      dateAdapter={AdapterDayjs}
                                    >
                                      <TimePicker
                                        label="Stop"
                                        format="HH : mm"
                                        ampm={false}
                                      />
                                    </LocalizationProvider>
                                  )}
                                </Field>
                              </Grid>

                              {index > 0 && (
                                <Grid
                                  item
                                  xs={1}
                                  display={"flex"}
                                  justifyContent={"center"}
                                  alignItems={"center"}
                                >
                                  <IconButton
                                    color="error"
                                    size="small"
                                    onClick={() => remove(index)}
                                  >
                                    <RemoveCircleOutline fontSize="small" />
                                  </IconButton>
                                </Grid>
                              )}
                              <Grid
                                item
                                xs={1}
                                display={"flex"}
                                justifyContent={"center"}
                                alignItems={"center"}
                              >
                                <IconButton
                                  size="small"
                                  color="primary"
                                  onClick={() =>
                                    push({
                                      day: "",
                                      title: "",
                                      start_time: 0,
                                      stop_time: "",
                                    })
                                  }
                                >
                                  <AddCircleOutline fontSize="small" />
                                </IconButton>
                              </Grid>
                            </Grid>
                          );
                        })}
                      </Stack>
                    );
                  }}
                </FieldArray>
              </Stack>
            </Collapse>
          </Stack>
        </Form>
      </Formik>
    );
  }
};

const ShiftBreak = () => {
  const shifts = [];
  const [shift_break, setEnableDayBreak] = useState(false);
  const { isLoading, isSuccess, isError, data } = useGetWorkCalendarQuery();

  if (isSuccess) {
    return (
      <Formik
        initialValues={{
          shift_break: [
            { shift: "", title: "", start_time: dayjs(), stop_time: dayjs() },
          ],
        }}
      >
        <Form>
          <Stack
            display={"flex"}
            borderRadius={5}
            border={"1px solid gray"}
            p={2}
            rowGap={2}
          >
            <Typography variant="body2" color={"textSecondary"}>
              Shift break
            </Typography>

            <AdvancedCalendarOption
              item={{
                title: "Enable shift breaks",
                value: data.shift_breaks,
                key: "shift_breaks",
              }}
              pref_id={data.id}
            />
            <Collapse in={data.shift_break}>
              <Typography variant="body2" color={"textSecondary"}>
                Create shift break
              </Typography>
              <Stack rowGap={1}>
                <FieldArray name="shift_break">
                  {(props) => {
                    const { push, remove, form } = props;
                    const { shift_break } = form.values;

                    return (
                      <Stack rowGap={1}>
                        {shift_break.map((rec, index) => {
                          return (
                            <Grid container spacing={1} key={index}>
                              <Grid item xs={3}>
                                <Field name={`shift_break[${index}].day`}>
                                  {({ field }) => (
                                    <TextField
                                      placeholder="Select day"
                                      fullWidth
                                      select={true}
                                    >
                                      {shifts.map((shift) => (
                                        <MenuItem value={shift}>
                                          {shift}
                                        </MenuItem>
                                      ))}
                                    </TextField>
                                  )}
                                </Field>
                              </Grid>
                              <Grid item xs={3}>
                                <Field name={`shift_break[${index}].title`}>
                                  {({ field }) => (
                                    <TextField
                                      fullWidth
                                      label="Title"
                                      {...field}
                                    />
                                  )}
                                </Field>
                              </Grid>

                              <Grid item xs={2}>
                                <Field
                                  name={`shift_break[${index}].start_time`}
                                >
                                  {({ field }) => (
                                    <LocalizationProvider
                                      dateAdapter={AdapterDayjs}
                                    >
                                      <TimePicker
                                        label="Start"
                                        format="HH : mm"
                                        ampm={false}
                                      />
                                    </LocalizationProvider>
                                  )}
                                </Field>
                              </Grid>
                              <Grid item xs={2}>
                                <Field name={`shift_break[${index}].stop_time`}>
                                  {({ field }) => (
                                    <LocalizationProvider
                                      dateAdapter={AdapterDayjs}
                                    >
                                      <TimePicker
                                        label="Stop"
                                        format="HH : mm"
                                        ampm={false}
                                      />
                                    </LocalizationProvider>
                                  )}
                                </Field>
                              </Grid>

                              {index > 0 && (
                                <Grid
                                  item
                                  xs={1}
                                  display={"flex"}
                                  justifyContent={"center"}
                                  alignItems={"center"}
                                >
                                  <IconButton
                                    color="error"
                                    size="small"
                                    onClick={() => remove(index)}
                                  >
                                    <RemoveCircleOutline fontSize="small" />
                                  </IconButton>
                                </Grid>
                              )}
                              <Grid
                                item
                                xs={1}
                                display={"flex"}
                                justifyContent={"center"}
                                alignItems={"center"}
                              >
                                <IconButton
                                  size="small"
                                  color="primary"
                                  onClick={() =>
                                    push({
                                      shift: "",
                                      title: "",
                                      start_time: "",
                                      stop_time: "",
                                    })
                                  }
                                >
                                  <AddCircleOutline fontSize="small" />
                                </IconButton>
                              </Grid>
                            </Grid>
                          );
                        })}
                      </Stack>
                    );
                  }}
                </FieldArray>
              </Stack>
            </Collapse>
          </Stack>
        </Form>
      </Formik>
    );
  }
};

const LossOfPay = () => {
  const dispatch = useDispatch();
  const { isLoading, isSuccess, isError, data } = useGetWorkCalendarQuery();
  const [updateWorkCalendar, update_req] = useUpdateWorkCalendarMutation();

  const updateLossPay = (val) => {
    updateWorkCalendar({ id: data.id, body: { loss_of_pay: val } })
      .unwrap()
      .then(
        () =>
          dispatch(
            updateMessage({
              severity: "success",
              message: "work calendar update success",
            })
          ),
        () =>
          dispatch(
            updateMessage({
              severity: "error",
              message: "work calendar update failed",
            })
          )
      )
      .catch(() =>
        dispatch(
          updateMessage({
            severity: "error",
            message: "work calendar update failed",
          })
        )
      );
  };

  if (isLoading) {
    return <StyledMessageBox text={"Loading ..."} />;
  } else if (isSuccess) {
    return (
      <Stack
        display={"flex"}
        borderRadius={5}
        border={"1px solid gray"}
        p={2}
        rowGap={2}
      >
        <Typography variant="body2" color={"textSecondary"}>
          Loss of pay periods
        </Typography>
        <RadioGroup row>
          <FormControlLabel
            disabled={update_req.isLoading}
            label="Pay"
            control={
              <Radio
                checked={data.loss_of_pay == 0}
                onClick={() => updateLossPay(0)}
                size="small"
              />
            }
          />
          <FormControlLabel
            disabled={update_req.isLoading}
            label="Carry forward"
            control={
              <Radio
                size="small"
                checked={data.loss_of_pay == 1}
                onClick={() => updateLossPay(1)}
              />
            }
          />
          <FormControlLabel
            disabled={update_req.isLoading}
            label="Apply to deductions"
            control={
              <Radio
                size="small"
                checked={data.loss_of_pay == 2}
                onClick={() => updateLossPay(2)}
              />
            }
          />
        </RadioGroup>
      </Stack>
    );
  }
};

const PayWeekendsHolidays = () => {
  const { isLoading, isSuccess, isError, data } = useGetWorkCalendarQuery();
  if (isLoading) {
    return <StyledMessageBox text={"Loading ..."} />;
  } else if (isSuccess) {
    return (
      <Stack
        display={"flex"}
        borderRadius={5}
        border={"1px solid gray"}
        p={2}
        rowGap={2}
      >
        <Typography variant="body2" color={"textSecondary"}>
          Paid Weekends and Holidays
        </Typography>
        <AdvancedCalendarOption
          item={{
            title: "Paid weekend",
            value: data.paid_weekend,
            key: "paid_weekend",
          }}
          pref_id={data.id}
        />
        <AdvancedCalendarOption
          item={{
            title: "Paid holiday",
            value: data.paid_holiday,
            key: "paid_holiday",
          }}
          pref_id={data.id}
        />
      </Stack>
    );
  }
};

const AdvancedCalendarOption = ({ item, pref_id }) => {
  const dispatch = useDispatch();
  const [updateWorkCalendar, { isLoading }] = useUpdateWorkCalendarMutation();

  const handleUpdate = async () => {
    const toggled_value = !item.value;
    const dict = { body: { [item.key]: toggled_value }, id: pref_id };

    await updateWorkCalendar(dict)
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

const WorkCalendar = () => {
  const { isLoading, isSuccess, isError, data } = useGetWorkCalendarQuery();

  const weekdays = useGetWeekDaysQuery(undefined, {
    refetchOnFocus: true,
  });

  const getWeekends = () => {
    const curr_weekend_days = [];
    if (weekdays.isSuccess && isSuccess) {
      const days_arr = data.weekend_days.split(",");
      return weekdays.data.filter((day) =>
        days_arr.some((el) => el == day.day_no)
      );
    }
    return [];
  };

  const first_day_of_week =
    weekdays.isSuccess & isSuccess
      ? weekdays.data.find((day) => day.day_no == data.first_day_week)
      : null;

  const first_year_d =
    weekdays.isSuccess & isSuccess
      ? dayjs(
          `${data.first_day_year}-${new Date().getFullYear()}`,
          "DD-MM-YYYY"
        )
      : dayjs();
  const [first_year_day, setFirstYearDay] = useState(first_year_d);
  const [first_week_day, setFirstWeekDay] = useState();
  const [date, setDate] = useState(first_year_d);
  const [weekends, setWeekends] = useState(getWeekends());

  return (
    <Stack rowGap={1} p={1}>
      {weekdays.isLoading && (
        <Skeleton
          variant="rectangular"
          height={100}
          width={"100%"}
          animation="wave"
        />
      )}
      {weekdays.isSuccess && (
        <>
          <Typography variant="body1" color={"textSecondary"}>
            Working period and mode
          </Typography>
          <Stack
            display={"flex"}
            borderRadius={5}
            border={"1px solid gray"}
            p={2}
            rowGap={2}
          >
            <Grid container spacing={1}>
              <Grid
                item
                xs={6}
                display={"flex"}
                flexDirection={"column"}
                rowGap={1}
              >
                <Typography variant="body2" color={"textSecondary"}>
                  First day of the week
                </Typography>
                <Autocomplete
                  fullWidth
                  value={first_week_day}
                  options={weekdays.data}
                  onChange={(e, value) => setFirstWeekDay(value)}
                  getOptionLabel={(option) => option.weekday}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      variant="outlined"
                      label="Select day"
                    />
                  )}
                />
              </Grid>
              <Grid
                item
                xs={6}
                display={"flex"}
                flexDirection={"column"}
                rowGap={1}
              >
                <Typography variant="body2" color={"textSecondary"}>
                  Weekend days
                </Typography>
                <Autocomplete
                  multiple
                  fullWidth
                  value={weekends}
                  onChange={(e, value) => setWeekends(value)}
                  options={weekdays.data}
                  getOptionLabel={(option) =>
                    `${option.weekday} 
              ${option.is_weekend ? "(weekend)" : ""} 
              `
                  }
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      variant="outlined"
                      label="Select day"
                    />
                  )}
                />
              </Grid>
              <Grid
                item
                xs={6}
                display={"flex"}
                flexDirection={"column"}
                rowGap={1}
              >
                <Typography variant="body2" color={"textSecondary"}>
                  First day of working year
                </Typography>
                <Box display={"flex"}>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      label="First day of year"
                      format="DD MMMM"
                      value={date}
                      onChange={(val) => setDate(val)}
                    />
                  </LocalizationProvider>
                </Box>
              </Grid>
            </Grid>
            <Box display={"flex"} justifyContent={"center"}>
              <Button variant="contained">Save</Button>
            </Box>
          </Stack>

          <Shifts />
          <HalfDay />
          <DayBreak week_days={weekdays.data} />
          <ShiftBreak />
          <LossOfPay />
          <PayWeekendsHolidays />
        </>
      )}
      {weekdays.error && (
        <Typography color={"error"}>Fetching error...</Typography>
      )}
    </Stack>
  );
};

const Scheduler = () => {
  const [notify, setNotify] = useState(false);
  const [scheduler_time, setSchedulerTime] = useState(dayjs());
  return (
    <Stack rowGap={1}>
      <Typography variant="body1" color={"textSecondary"}>
        Check absents against leaves to update loss of pay
      </Typography>
      <Stack
        display={"flex"}
        borderRadius={5}
        border={"1px solid gray"}
        p={2}
        rowGap={2}
      >
        <Typography variant="body2" color={"textSecondary"}>
          When to run the scheduler
        </Typography>
        <Box display={"flex"}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <TimePicker
              value={scheduler_time}
              format="HH:mm"
              label="Scheduler time"
              ampm={false}
            />
          </LocalizationProvider>
        </Box>

        <FormControlLabel
          label="Notify employee"
          control={
            <Radio
              size="small"
              checked={notify}
              onClick={() => setNotify(!notify)}
            />
          }
        />
      </Stack>
    </Stack>
  );
};

const Preferences = () => {
  const [password_protection, setPasswordProtection] = useState(false);

  return (
    <Stack rowGap={1}>
      <Stack
        display={"flex"}
        borderRadius={5}
        border={"1px solid gray"}
        p={2}
        rowGap={2}
      >
        <Typography variant="body2" color={"textSecondary"}>
          Exports and imports
        </Typography>
        <Button variant="text">Import attendance</Button>
        <Button variant="text">Export attendance</Button>
        <Button variant="text">Download template</Button>
        <Typography variant="body2" color={"textSecondary"}>
          Ensure data to be imported is in the same format as the template
        </Typography>
        <Typography variant="body2" color={"textSecondary"}>
          * Download the template for easy data upload.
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
          Protect reports with password, password is shared via email.
        </Typography>
        <FormControlLabel
          label="Password protection"
          control={
            <Radio
              size="small"
              checked={password_protection}
              onClick={() => setPasswordProtection(!password_protection)}
            />
          }
        />
      </Stack>
    </Stack>
  );
};

const WorkingHours = () => {
  const [tolerance_unit, setToleranceUnit] = useState("minutes");
  const [grace_period_unit, setGracePeriodUnit] = useState("minutes");
  const [grace_frequency_unit, setGraceFrequencyUnit] = useState("week");
  const [enable_grace_period, setEnableGracePeriod] = useState(false);
  const [notifyEmployee, setNotifyEmployee] = useState(false);
  const [remindchecking, setRemindChecking] = useState(false);
  const [guest, setGuest] = useState(false);

  return (
    <Stack
      display={"flex"}
      borderRadius={5}
      border={"1px solid gray"}
      p={2}
      rowGap={2}
    >
      <Typography variant="body1" color={"textSecondary"}>
        Working hours
      </Typography>
      <Typography variant="body2" color={"textSecondary"}>
        * Leave earliest checking blank if you prefer login at any time.
      </Typography>
      <Box display={"flex"}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <Box display={"flex"} columnGap={2}>
            <TimePicker label="Earliest check in" format="HH:mm" ampm={false} />
            <TimePicker label="Latest check in" format="HH:mm" ampm={false} />
          </Box>
        </LocalizationProvider>
      </Box>
      <Box display={"flex"}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <TimePicker label="Latest check out" format="HH:mm" ampm={false} />
        </LocalizationProvider>
      </Box>

      <Typography variant="body2" color={"textSecondary"}>
        Tolerance (Deviation)
      </Typography>
      <Box display={"flex"} columnGap={1} alignItems={"center"}>
        <TextField
          variant="outlined"
          type="number"
          size="small"
          sx={{ textAlign: "end", width: "7em" }}
        />

        <Select
          size="small"
          style={{ width: "10em" }}
          value={tolerance_unit}
          onChange={(e) => setToleranceUnit(e.target.value)}
        >
          <MenuItem value="minutes">Minutes</MenuItem>
          <MenuItem value="hours">Hours</MenuItem>
        </Select>
      </Box>
      <Divider />
      <Typography variant="body2" color={"textSecondary"}>
        Allow employee to check in late at least several times without loss of
        pay
      </Typography>
      <FormControlLabel
        label="Enable Grace period"
        control={
          <Radio
            size="small"
            checked={enable_grace_period}
            onClick={() => setEnableGracePeriod(!enable_grace_period)}
          />
        }
      />
      <Collapse in={enable_grace_period}>
        <Stack rowGap={1}>
          <Typography variant="body2" color={"textSecondary"}>
            Grace period tolerance time
          </Typography>
          <Box display={"flex"} columnGap={1} alignItems={"center"}>
            <TextField
              variant="outlined"
              type="number"
              size="small"
              sx={{ textAlign: "end", width: "7em" }}
            />
            <Select
              size="small"
              style={{ width: "8em" }}
              value={grace_period_unit}
              onChange={(e) => setGracePeriodUnit(e.target.value)}
            >
              <MenuItem value="minutes">Minutes</MenuItem>
              <MenuItem value="hours">Hours</MenuItem>
            </Select>
          </Box>
          <Typography variant="body2" color={"textSecondary"}>
            Grace period frequency
          </Typography>
          <Box display={"flex"} columnGap={1} alignItems={"center"}>
            <TextField
              variant="outlined"
              type="number"
              size="small"
              sx={{ textAlign: "end", width: "7em" }}
            />
            <Typography variant="body1" color={"textSecondary"}>
              per
            </Typography>
            <Select
              size="small"
              style={{ width: "8em" }}
              value={grace_frequency_unit}
              onChange={(e) => setGraceFrequencyUnit(e.target.value)}
            >
              <MenuItem value="week">Week</MenuItem>
              <MenuItem value="month">Month</MenuItem>
              <MenuItem value="year">Year</MenuItem>
            </Select>
          </Box>
        </Stack>
      </Collapse>

      <FormControlLabel
        label="Notify employee on amount remaining"
        control={
          <Radio
            size="small"
            checked={notifyEmployee}
            onClick={() => setNotifyEmployee(!notifyEmployee)}
          />
        }
      />
      {/* <Button variant="text">Customize message</Button> */}
      <Divider />
      <Typography variant="body2" color={"textSecondary"}>
        Check in / out reminder
      </Typography>
      <FormControlLabel
        label="Remind employee on check in / out"
        control={
          <Radio
            size="small"
            checked={remindchecking}
            onClick={() => setRemindChecking(!remindchecking)}
          />
        }
      />
      {/* <Button variant="text">Customize message</Button> */}

      <Typography variant="body2" color={"textSecondary"}>
        Allow employee to check in as guest (When not working)
      </Typography>
      <FormControlLabel
        label="Enable guest employee"
        control={
          <Radio
            size="small"
            checked={guest}
            onClick={() => setGuest(!guest)}
          />
        }
      />
    </Stack>
  );
};

const AttendanceMode = () => {
  const [strict, setStrict] = useState(false);
  return (
    <Stack
      display={"flex"}
      borderRadius={5}
      border={"1px solid gray"}
      p={2}
      rowGap={2}
    >
      <Typography variant="body2" color={"textSecondary"}>
        Attendance mode
      </Typography>
      <Grid container spacing={1}>
        <Grid item xs={6}>
          <FormControlLabel
            label="Strict"
            control={
              <Radio
                size="small"
                checked={strict}
                onClick={() => setStrict(!strict)}
              />
            }
          />
        </Grid>
        <Grid item xs={6}>
          <FormControlLabel
            label="Lenient"
            control={
              <Radio
                size="small"
                checked={!strict}
                onClick={() => setStrict(!strict)}
              />
            }
          />
        </Grid>
      </Grid>
      <Button variant="text">view modes</Button>
    </Stack>
  );
};

const Overtime = () => {
  const [overtime, setOvertime] = useState(false);
  const [automaticOvertime, setAutomaticOvertime] = useState(false);
  return (
    <Stack
      display={"flex"}
      borderRadius={5}
      border={"1px solid gray"}
      p={2}
      rowGap={2}
    >
      <Typography variant="body2" color={"textSecondary"}>
        Overtime
      </Typography>
      <FormControlLabel
        label="Overtime"
        control={
          <Radio
            size="small"
            checked={overtime}
            onClick={() => setOvertime(!overtime)}
          />
        }
      />

      <Collapse in={overtime}>
        <Stack rowGap={1}>
          <Typography variant="body2" color={"textSecondary"}>
            Overtime mode
          </Typography>
          <Grid container spacing={1}>
            <Grid item xs={6}>
              <FormControlLabel
                label="Automatic"
                control={
                  <Radio
                    size="small"
                    checked={automaticOvertime}
                    onClick={() => setAutomaticOvertime(!automaticOvertime)}
                  />
                }
              />
            </Grid>
            <Grid item xs={6}>
              <FormControlLabel
                label="Mannual"
                control={
                  <Radio
                    checked={!automaticOvertime}
                    onClick={() => setAutomaticOvertime(!automaticOvertime)}
                    size="small"
                  />
                }
              />
            </Grid>
          </Grid>
          <Typography variant="body2" color={"textSecondary"}>
            * Auto mode takes effect after lapse of tolerance time, beyond check
            out time
          </Typography>
        </Stack>
      </Collapse>
    </Stack>
  );
};

const RestrictChecking = () => {
  const [value, setValue] = useState(0);
  return (
    <Stack
      display={"flex"}
      borderRadius={5}
      border={"1px solid gray"}
      p={2}
      rowGap={2}
    >
      <Typography variant="body2" color={"textSecondary"}>
        Check in and out restrictions
      </Typography>
      <Tabs
        style={{ alignItems: "start" }}
        value={value}
        onChange={(event, newValue) => {
          setValue(newValue);
        }}
      >
        <Tab label="Web App" {...a11yProps(0)} />
        <Tab label="Mobile App" {...a11yProps(1)} />
        <Tab label="Attendance Dev Interface" {...a11yProps(2)} />
      </Tabs>
      <CustomTabPanel value={value} index={0}></CustomTabPanel>
      <CustomTabPanel value={value} index={1}></CustomTabPanel>
      <CustomTabPanel value={value} index={2}></CustomTabPanel>
    </Stack>
  );
};

const PermissionRequest = () => {
  const [max_req_units, setMax_ReqUnits] = useState("week");
  const [regular_units, setRegularUnits] = useState("week");
  const [permission, setPermission] = useState(false);
  const [regularization, setRegularization] = useState(false);
  return (
    <Stack
      display={"flex"}
      borderRadius={5}
      border={"1px solid gray"}
      p={2}
      rowGap={2}
    >
      <Typography variant="body2" color={"textSecondary"}>
        Allow employees request permissions for absentia / lateness
      </Typography>
      <FormControlLabel
        label="Enable permissions"
        control={
          <Radio
            size="small"
            checked={permission}
            onClick={() => setPermission(!permission)}
          />
        }
      />
      <Typography variant="body2" color={"textSecondary"}>
        Maximum requests per employee
      </Typography>
      <Box display={"flex"} columnGap={1} alignItems={"center"}>
        <TextField
          variant="outlined"
          type="number"
          size="small"
          sx={{ textAlign: "end", width: "7em" }}
        />
        <Typography variant="body1" color={"textSecondary"}>
          per
        </Typography>
        <Select
          size="small"
          style={{ width: "8em" }}
          value={max_req_units}
          onChange={(e) => setMax_ReqUnits(e.target.value)}
        >
          <MenuItem value="week">Week</MenuItem>
          <MenuItem value="month">Month</MenuItem>
          <MenuItem value="year">Year</MenuItem>
        </Select>
      </Box>
      <Divider />
      <Typography variant="body2" color={"textSecondary"}>
        Allow employees check in / out in later in case of interruptions.
      </Typography>
      <FormControlLabel
        label="Attendance regularization"
        control={
          <Radio
            size="small"
            checked={regularization}
            onClick={() => setRegularization(!regularization)}
          />
        }
      />
      <Typography variant="body2" color={"textSecondary"}>
        Maximum requests per employee
      </Typography>
      <Box display={"flex"} columnGap={1} alignItems={"center"}>
        <TextField
          variant="outlined"
          type="number"
          size="small"
          sx={{ textAlign: "end", width: "7em" }}
        />
        <Typography variant="body1" color={"textSecondary"}>
          per
        </Typography>
        <Select
          size="small"
          style={{ width: "8em" }}
          value={regular_units}
          onChange={(e) => setRegularUnits(e.target.value)}
        >
          <MenuItem value="week">Week</MenuItem>
          <MenuItem value="month">Month</MenuItem>
          <MenuItem value="year">Year</MenuItem>
        </Select>
      </Box>
    </Stack>
  );
};

function RestrictAccess() {
  const [value2, setValue2] = useState(0);
  return (
    <Stack
      display={"flex"}
      borderRadius={5}
      border={"1px solid gray"}
      p={2}
      rowGap={2}
    >
      <Typography variant="body2" color={"textSecondary"}>
        Restricted access
      </Typography>
      <Tabs
        style={{ alignItems: "start" }}
        value={value2}
        onChange={(event, newValue) => {
          setValue2(newValue);
        }}
      >
        <Tab label="Geolocking" {...a11yProps(0)} />
        <Tab label="IP Locking" {...a11yProps(1)} />
        <Tab label="Remote check in" {...a11yProps(2)} />
      </Tabs>
      <CustomTabPanel value={value2} index={0}>
        <Typography variant="body2" color={"textSecondary"}>
          Enable check in/out only in particular locations
        </Typography>
      </CustomTabPanel>
      <CustomTabPanel value={value2} index={1}>
        <Typography variant="body2" color={"textSecondary"}>
          Enable check in/out only using particular device (e.g company WIFI
          router)
        </Typography>
      </CustomTabPanel>
      <CustomTabPanel value={value2} index={2}>
        <Typography variant="body2" color={"textSecondary"}>
          Enable check in/out remotely for business tripping / remote working
        </Typography>
      </CustomTabPanel>
    </Stack>
  );
}

function Settings() {
  const { isLoading, isSuccess, data } = useGetPeopleQuery();

  return (
    <Stack p={1} rowGap={1}>
      <WorkingHours />
      <PermissionRequest />
      <AttendanceMode />
      <Overtime />
      <RestrictChecking />
      <RestrictAccess />

      {isSuccess && (
        <Stack
          display={"flex"}
          borderRadius={5}
          border={"1px solid gray"}
          p={2}
          rowGap={2}
        >
          <Typography variant="body2" color={"textSecondary"}>
            Set attendance admin
          </Typography>
          <Autocomplete
            fullWidth
            options={data}
            getOptionLabel={(option) =>
              `${option.first_name} ${option.last_name}`
            }
            renderInput={(params) => (
              <TextField {...params} variant="outlined" label="Select user" />
            )}
          />
        </Stack>
      )}
      {isLoading && (
        <Skeleton
          variant="rectangular"
          animation="wave"
          height={10}
          width={"100%"}
        />
      )}
    </Stack>
  );
}
