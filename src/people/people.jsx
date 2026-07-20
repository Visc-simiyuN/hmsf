import {
  Edit,
  Search,
  Add,
  CheckCircle,
  Cancel,
  ArrowBack,
  ArrowForward,
  CheckBox,
  Home,
  House,
  Payment,
  People,
  Receipt,
  Report,
  Settings,
  Email,
  Person,
  PersonPinCircle,
  Phone,
  DeviceHub,
  LocationOn,
  CancelOutlined,
  CheckCircleOutline,
  EditOutlined,
  LockClock,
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
  Badge,
  List,
  ListItemButton,
  ListItemIcon,
  ListItem,
  Tabs,
  Tab,
  Button,
  Grid,
  Input,
  InputAdornment,
  FormControlLabel,
  Radio,
  FormControl,
  InputLabel,
  Select,
  Drawer,
  TextField,
  Collapse,
  Backdrop,
  Card,
  CardContent,
  CardHeader,
  Grow,
  Tooltip,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useLocation, useNavigate } from "react-router";
import { useState } from "react";
import { Field, Form, Formik, useFormik } from "formik";
import * as Yup from "yup";
import { a11yProps, CustomTabPanel } from "../globalComponents/tabset";
import {
  useAddApplicantMutation,
  useAddUserMutation,
  useGetApplicantsQuery,
  useGetCustomersQuery,
  useGetDepartmentsQuery,
  useGetDesignationsQuery,
  useGetEmploymentTermsQuery,
  useGetPaymentModesQuery,
  useGetPeopleConfigsQuery,
  useGetPeopleQuery,
  useGetProfileQuery,
  useGetVendorsQuery,
  useLazyGetDesignationsQuery,
  useUpdatePeopleConfigsMutation,
  useUpdateProfileMutation,
} from "../redux/api/datafetch";
import { DataGrid } from "@mui/x-data-grid";
import { RightDrawer } from "../globalComponents/rightdrawer";
import { updatePurchaseDrawer } from "../redux/accounts";
import {
  openSecondaryDrawer,
  updateDrawerWidth,
  updateMessage,
} from "../redux/commons";
import {
  CalendarIcon,
  DatePicker,
  LocalizationProvider,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LoadingButton } from "@mui/lab";
import dayjs from "dayjs";
import { StyledMessageBox } from "../globalComponents/components";

export default function PeopleHome() {
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [value, setValue] = useState(0);
  const user = useSelector((state) => state.main.user);
  const { drawerWidth, max_view } = useSelector((state) => state.commons);
  const minimizeDrawer = () => {
    dispatch(updateDrawerWidth(!max_view));
  };
  return (
    <Stack>
      <Drawer
        variant="permanent"
        style={{ zIndex: theme.zIndex.appBar - 1 }}
        PaperProps={{
          style: {
            width: `${drawerWidth.lg}%`,
          },
        }}
      >
        <Box
          display={"flex"}
          flexDirection={max_view ? "row" : "column"}
          alignItems={"center"}
          columnGap={1}
          justifyContent={"space-between"}
          backgroundColor={theme.palette.grey[200]}
          mt={8}
          overflow={""}
          px={2}
        >
          <ListItemText primary="VS" />
          <IconButton size="small" onClick={minimizeDrawer}>
            {max_view ? (
              <ArrowBack color="primary" fontSize="small" />
            ) : (
              <ArrowForward color="primary" fontSize="small" />
            )}
          </IconButton>
        </Box>
        <Divider />
        <List dense>
          <ListItemButton
            style={{
              backgroundColor:
                (location.pathname == "/people" ||
                  location.pathname == "/people") &&
                theme.palette.secondary.light,
            }}
            onClick={() => {
              navigate("/people", { state: null, replace: false });
            }}
          >
            <ListItemIcon>
              <Home color="primary" />
            </ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItemButton>
          <ListItemButton
            style={{
              backgroundColor:
                location.pathname == "/people/users" &&
                theme.palette.secondary.light,
            }}
            onClick={() => {
              navigate("/people/users", { state: null, replace: false });
            }}
          >
            <ListItemIcon>
              <People color="primary" />
            </ListItemIcon>
            <ListItemText primary="Users" />
          </ListItemButton>
          <ListItemButton
            style={{
              backgroundColor:
                location.pathname == "/people/attendance" &&
                theme.palette.secondary.light,
            }}
            onClick={() => {
              navigate("/people/attendance", { state: null, replace: false });
            }}
          >
            <ListItemIcon>
              <People color="primary" />
            </ListItemIcon>
            <ListItemText primary="Attendance" />
          </ListItemButton>
          <ListItemButton
            style={{
              backgroundColor:
                location.pathname == "/people/timesheets" &&
                theme.palette.secondary.light,
            }}
            onClick={() => {
              navigate("/people/timesheets", { state: null, replace: false });
            }}
          >
            <ListItemIcon>
              <LockClock color="primary" />
            </ListItemIcon>
            <ListItemText primary="Timesheets" />
          </ListItemButton>
          <ListItemButton
            style={{
              backgroundColor:
                location.pathname == "/people/leave" &&
                theme.palette.secondary.light,
            }}
            onClick={() => {
              navigate("/people/leave", { state: null, replace: false });
            }}
          >
            <ListItemIcon>
              <CheckBox color="primary" />
            </ListItemIcon>
            <ListItemText primary="Leave" />
          </ListItemButton>
          <ListItemButton
            style={{
              backgroundColor:
                location.pathname == "/people/reports" &&
                theme.palette.secondary.light,
            }}
            onClick={() => {
              navigate("/people/reports", { state: null, replace: false });
            }}
          >
            <ListItemIcon>
              <Report color="primary" />
            </ListItemIcon>
            <ListItemText primary="Reports" />
          </ListItemButton>

          <ListItem>
            <ListItemIcon></ListItemIcon>
            <ListItemText secondary="Snapshot 1.2.1" />
          </ListItem>
        </List>
      </Drawer>
      <Box ml={`${drawerWidth.lg}%`} width={`${100 - drawerWidth.lg}%`}>
        <Outlet />
      </Box>
    </Stack>
  );
}

export const Users = () => {
  const [value, setValue] = useState(0);

  const handleChange = (e, v) => {
    setValue(v);
  };
  return (
    <Stack rowGap={2} p={2}>
      <Tabs value={value} onChange={handleChange}>
        <Tab label="Employees" {...a11yProps(0)} />
        <Tab label="Vendors" {...a11yProps(1)} />
        <Tab label="Customers" {...a11yProps(2)} />
        <Tab label="Outsourcing" {...a11yProps(3)} />
        <Tab label="Reports" {...a11yProps(4)} />
        <Tab label="Preferences" {...a11yProps(5)} />
      </Tabs>
      <Divider />
      <CustomTabPanel value={value} index={0}>
        <PeopleEmployees />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Vendors />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <Customers />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        <Outsource />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={4}>
        reports
      </CustomTabPanel>
      <CustomTabPanel value={value} index={5}>
        <UserPreferences />
      </CustomTabPanel>
    </Stack>
  );
};

const Preference = ({ item, pref_id }) => {
  const dispatch = useDispatch();
  const [updatePreference, { isLoading }] = useUpdatePeopleConfigsMutation();

  const handleUpdate = async () => {
    const toggled_value = !item.value;
    const dict = { body: { [item.key]: toggled_value }, id: pref_id };

    await updatePreference(dict)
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

function UserPreferences() {
  const { isLoading, isSuccess, isError, data, error } =
    useGetPeopleConfigsQuery();
  if (isLoading) {
    return <Typography>Loading...</Typography>;
  } else {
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
            User roles
          </Typography>
          <Preference
            item={{
              key: "multiple_roles_per_user",
              title: "Multiple roles per user",
              value: data?.multiple_roles_per_user,
            }}
            pref_id={data?.id}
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
            Permisions
          </Typography>
          <Preference
            item={{
              key: "multiple_roles_per_user",
              title: "Enable employee self check in and out",
              value: data?.multiple_roles_per_user,
            }}
            pref_id={data?.id}
          />
          <Preference
            item={{
              key: "report_sharing",
              title: "Enable sharing report",
              value: data?.report_sharing,
            }}
            pref_id={data?.id}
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
            Portal
          </Typography>
          <Preference
            item={{
              key: "employee_portal_access",
              title: "Enable employee portal access",
              value: data?.employee_portal_access,
            }}
            pref_id={data?.id}
          />
          <Preference
            item={{
              key: "customer_portal_access",
              title: "Enable customers portal access",
              value: data?.customer_portal_access,
            }}
            pref_id={data?.id}
          />
          <Preference
            item={{
              key: "vendor_portal_access",
              title: "Enable vendor portal access",
              value: data?.vendor_portal_access,
            }}
            pref_id={data?.id}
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
            Emailing
          </Typography>

          <Preference
            item={{
              key: "email_invitation",
              title: "Enable user registration by email",
              value: data?.email_invitation,
            }}
            pref_id={data?.id}
          />
          <Collapse in={data?.email_invitation}>
            <Formik
              intitialState={{
                email_message: "",
                invitation_email: "",
                reply_email: "",
              }}
              onSubmit={(values, helpers) => {}}
            >
              <Form>
                <Stack rowGap={1}>
                  <Field name="email_message">
                    {({ field, meta }) => (
                      <TextField
                        {...field}
                        variant="outlined"
                        label="Message"
                      />
                    )}
                  </Field>
                  <Field name="invitation_email">
                    {({ field, meta }) => (
                      <TextField
                        {...field}
                        variant="outlined"
                        label="Invitation email"
                      />
                    )}
                  </Field>
                  <Field name="reply_email">
                    {({ field, meta }) => (
                      <TextField
                        {...field}
                        variant="outlined"
                        label="Reply email"
                      />
                    )}
                  </Field>
                  <LoadingButton type="submit">Submit</LoadingButton>
                </Stack>
              </Form>
            </Formik>
          </Collapse>
        </Stack>
      </Stack>
    );
  }
}

export function Customers() {
  const dispatch = useDispatch();
  const { data, isLoading, error } = useGetCustomersQuery(undefined, {
    pollingInterval: 60000,
  });

  console.log(data);

  const cols = [
    {
      field: "name",
      headerName: "Name",
      flex: 2,
      renderCell: ({ row }) => {
        return (
          <Box
            display={"flex"}
            width={"100%"}
            height={"100%"}
            columnGap={2}
            alignItems={"center"}
          >
            <Avatar src={row.customer_profile?.profile_image} />
            {`${row.first_name}  ${row.last_name}`}
          </Box>
        );
      },
    },
    { field: "username", headerName: "Username", flex: 1 },
    { field: "email", headerName: "Email", flex: 1 },
    {
      field: "primary_phone",
      headerName: "Contact",
      flex: 1,
      valueGetter: (value, row) => row.customer_profile?.primary_phone,
    },
    {
      field: "id_number",
      headerName: "ID No",
      flex: 1,
      valueGetter: (value, row) => row.customer_profile?.id_number,
    },
  ];

  const handleCreateEmployee = () => {
    dispatch(updatePurchaseDrawer("customer"));
    dispatch(openSecondaryDrawer(true));
  };

  return (
    <Stack rowGap={1} mt={1}>
      <RightDrawer />
      <Box display={"flex"} justifyContent={"space-between"}>
        <Input
          startAdornment={
            <InputAdornment position="start">
              <Search />
            </InputAdornment>
          }
        />
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleCreateEmployee}
        >
          customer
        </Button>
      </Box>
      <DataGrid
        disableColumnFilter
        disableColumnSorting
        // hideFooter={data?.length < 50}
        loading={isLoading}
        rows={data}
        columns={cols}
        slotProps={{
          loadingOverlay: {
            variant: "skeleton",
            noRowsVariant: "skeleton",
          },
        }}
        intitialState={{
          pagination: {
            paginationModel: {
              pageSize: 15,
            },
          },
        }}
      />
    </Stack>
  );
}
const Outsource = () => {
  const dispatch = useDispatch();
  const { rtk_params } = useSelector((state) => state.commons);
  const { data, isLoading, isError, error } = useGetApplicantsQuery(
    undefined,
    rtk_params
  );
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
    { field: "gender", headerName: "Gender", flex: 1 },
    { field: "email", headerName: "Email", flex: 1 },
    { field: "primary_phone", headerName: "Contact", flex: 1 },
  ];

  const handleCreateEmployee = () => {
    dispatch(updatePurchaseDrawer("applicant"));
    dispatch(openSecondaryDrawer(true));
  };

  return (
    <Stack rowGap={1} mt={1}>
      <RightDrawer />
      <Box display={"flex"} justifyContent={"space-between"}>
        <Input
          startAdornment={
            <InputAdornment position="start">
              <Search />
            </InputAdornment>
          }
        />
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleCreateEmployee}
        >
          Applicant
        </Button>
      </Box>
      {data && data?.length > 0 ? (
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
        <StyledMessageBox text={"Your job applicants will appear here"} />
      )}
    </Stack>
  );
};
export const Vendors = () => {
  const dispatch = useDispatch();
  const { data, isLoading, error } = useGetVendorsQuery(undefined, {
    pollingInterval: 60000,
    skipPollingIfUnfocused: true,
    refetchOnFocus: true,
  });

  console.log(data);
  const cols = [
    {
      field: "name",
      headerName: "Name",
      flex: 2,
      renderCell: ({ row }) => {
        return (
          <Box
            display={"flex"}
            width={"100%"}
            height={"100%"}
            columnGap={2}
            alignItems={"center"}
          >
            <Avatar src={row.profile?.profile_image} />
            {`${row.first_name}  ${row.last_name}`}
          </Box>
        );
      },
    },
    { field: "username", headerName: "Username", flex: 1 },
    { field: "email", headerName: "Email", flex: 1 },
    {
      field: "primary_phone",
      headerName: "Contact",
      flex: 1,
      valueGetter: (value, row) => row.vendor_profile?.primary_phone,
    },
    {
      field: "id-number",
      headerName: "ID No",
      flex: 1,
      valueGetter: (value, row) => row.vendor_profile?.id_number,
    },
  ];

  const handleCreateVendor = () => {
    dispatch(updatePurchaseDrawer("vendor"));
    dispatch(openSecondaryDrawer(true));
  };

  return (
    <Stack rowGap={1} mt={1}>
      <RightDrawer />
      <Box display={"flex"} justifyContent={"space-between"}>
        <Input
          startAdornment={
            <InputAdornment position="start">
              <Search />
            </InputAdornment>
          }
        />
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleCreateVendor}
        >
          vendor
        </Button>
      </Box>
      <DataGrid
        disableColumnFilter
        disableColumnSorting
        disableColumnMenu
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
    </Stack>
  );
};
export const PeopleEmployees = () => {
  const dispatch = useDispatch();
  const { rtk_params } = useSelector((state) => state.commons);
  const [currentEmployee, setCurrentEmployee] = useState(null);
  const [value, setValue] = useState(0);
  const { data, isLoading, error } = useGetPeopleQuery(undefined, rtk_params);

  const cols = [
    {
      field: "fullname",
      headerName: "Name",
      flex: 2,
      renderCell: ({ row, value }) => {
        return (
          <Box
            display={"flex"}
            width={"100%"}
            height={"100%"}
            columnGap={2}
            alignItems={"center"}
          >
            <Avatar src={row.employee_profile?.profile_image} />
            {value}
          </Box>
        );
      },
    },
    {
      field: "username",
      headerName: "Username",
      flex: 1,
    },
    { field: "email", headerName: "Email", flex: 1 },
    {
      field: "department",
      headerName: "Department",
      flex: 1,
      valueGetter: (value, row) =>
        row.employee_profile.department?.department_title,
    },
    {
      field: "designation",
      headerName: "Designation",
      flex: 1,
      valueGetter: (value, row) =>
        row.employee_profile.designation?.designation_title,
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

  const handleRowClick = (row) => {
    setCurrentEmployee(row);
    setValue(1);
  };

  const handleBack = () => {
    setValue(0);
  };

  return (
    <Stack rowGap={1} mt={1}>
      <RightDrawer />

      <CustomTabPanel value={value} index={0}>
        <Box display={"flex"} justifyContent={"space-between"}>
          <Input
            startAdornment={
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            }
          />
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleCreateEmployee}
          >
            Employee
          </Button>
        </Box>
        {data && data?.length > 0 ? (
          <DataGrid
            disableColumnFilter
            disableColumnSorting
            disableColumnMenu
            hideFooter
            loading={isLoading}
            rows={data}
            columns={cols}
            onRowClick={({ row }) => handleRowClick(row)}
            slotProps={{
              loadingOverlay: {
                variant: "skeleton",
                noRowsVariant: "skeleton",
              },
            }}
          />
        ) : (
          <StyledMessageBox text={"Employees will appear here"} />
        )}
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <EmployeeView employee={currentEmployee} back={handleBack} />
      </CustomTabPanel>
    </Stack>
  );
};
export const NewApplicant = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const [addApplicant, response] = useAddApplicantMutation();
  const [value, setValue] = useState(2);
  const [open, setOpen] = useState(false);
  const [profile_image, setProfileImage] = useState(null);
  const [date_of_birth, setDateOfBirth] = useState(dayjs());
  const [cv, setCV] = useState(null);
  const [id, setID] = useState(null);
  const [application_letter, setApplicationLetter] = useState(null);
  const [certificate, setCertificate] = useState(null);
  const applicantForm = useFormik({
    initialValues: {
      username: "",
      first_name: "",
      middle_name: "",
      last_name: "",
      email: "",
      primary_phone: "",
      id_number: "",
      location: "",
    },
    onSubmit: (values) => {
      const dob = dayjs(date_of_birth).format("YYYY-MM-DD");
      const clean_applicant = { ...values, date_of_birth: dob };
      addApplicant(clean_applicant)
        .unwrap()
        .then(
          () =>
            dispatch(
              updateMessage({
                severity: "success",
                message: "Applicant creation success",
              })
            ),
          () =>
            dispatch(
              updateMessage({
                severity: "error",
                message: "Applicant creation error",
              })
            )
        )
        .catch((error) => console.log(error));
    },
    validationSchema: Yup.object({
      username: Yup.string().required("* required"),
      first_name: Yup.string().required("* required"),
      middle_name: Yup.string(),
      last_name: Yup.string().required("* required"),
      email: Yup.string().required("* required"),
      primary_phone: Yup.string().required("* required"),
      id_number: Yup.string().required("* required"),
      location: Yup.string(),
    }),
  });
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        applicantForm.handleSubmit(e);
      }}
    >
      <Stack rowGap={2} display={"flex"} p={2}>
        <TextField
          required
          {...applicantForm.getFieldProps("username")}
          variant="outlined"
          label="Username"
          id="username"
          name="username"
          helperText={
            applicantForm.touched.username && applicantForm.errors.username
          }
        />
        <Box display={"flex"} justifyContent={"space-between"} columnGap={2}>
          <TextField
            required
            {...applicantForm.getFieldProps("first_name")}
            variant="outlined"
            label="First name"
            id="first_name"
            name="first_name"
            helperText={
              applicantForm.touched.first_name &&
              applicantForm.errors.first_name
            }
          />
          <TextField
            {...applicantForm.getFieldProps("middle_name")}
            variant="outlined"
            label="Middle name"
            id="middle_name"
            name="middle_name"
            helperText={
              applicantForm.touched.middle_name &&
              applicantForm.errors.middle_name
            }
          />
          <TextField
            required
            {...applicantForm.getFieldProps("last_name")}
            variant="outlined"
            label="Last name"
            id="last_name"
            name="last_name"
            helperText={
              applicantForm.touched.last_name && applicantForm.errors.last_name
            }
          />
        </Box>
        <Box display={"flex"} justifyContent={"space-between"} columnGap={2}>
          <TextField
            required
            {...applicantForm.getFieldProps("email")}
            variant="outlined"
            label="Email"
            id="email"
            name="email"
            helperText={
              applicantForm.touched.email && applicantForm.errors.email
            }
          />
          <TextField
            required
            {...applicantForm.getFieldProps("primary_phone")}
            variant="outlined"
            label="Primary phone"
            id="primary_phone"
            name="primary_phone"
            helperText={
              applicantForm.touched.primary_phone &&
              applicantForm.errors.primary_phone
            }
          />
        </Box>
        <Box display={"flex"} justifyContent={"space-between"} columnGap={2}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              disableFuture
              value={date_of_birth}
              label="Date of birth"
              format="DD MMM YYYY"
              onChange={(value) => {
                setDateOfBirth(value);
              }}
            />
          </LocalizationProvider>
          <TextField
            required
            {...applicantForm.getFieldProps("id_number")}
            variant="outlined"
            label="ID number"
            id="id_number"
            name="id_number"
            helperText={
              applicantForm.touched.id_number && applicantForm.errors.id_number
            }
          />
          <TextField
            required
            {...applicantForm.getFieldProps("location")}
            variant="outlined"
            label="Location"
            id="location"
            name="location"
            helperText={
              applicantForm.touched.location && applicantForm.errors.location
            }
          />
        </Box>
        <Button
          variant="text"
          size="small"
          style={{ display: open ? "none" : "flex" }}
          onClick={() => setOpen(true)}
        >
          More fields
        </Button>
        <Collapse in={open}>
          <Tabs
            value={value}
            onChange={(event, newValue) => {
              setValue(newValue);
            }}
          >
            <Tab label="Employment" disabled={true} {...a11yProps(0)} />
            <Tab label="Other" disabled={true} {...a11yProps(1)} />
            <Tab label="Files" {...a11yProps(2)} />
          </Tabs>
          <Divider />
          <CustomTabPanel value={value} index={0}>
            <Box
              display={"flex"}
              columnGap={2}
              flexDirection={"column"}
              rowGap={1}
              pt={1}
            >
              <TextField
                variant="standard"
                label="Designation"
                id="designation"
                name="designation"
                {...applicantForm.getFieldProps("designation")}
              />
              <TextField
                variant="standard"
                label="Terms of employment"
                id="terrms_of_employment"
                name="terrms_of_employment"
                {...applicantForm.getFieldProps("terrms_of_employment")}
              />
            </Box>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <Box
              display={"flex"}
              columnGap={2}
              flexDirection={"column"}
              rowGap={1}
              pt={1}
            >
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  disableFuture
                  label="Significant date"
                  format="DD MMM YYYY"
                />
              </LocalizationProvider>
              <TextField
                variant="standard"
                label="Related person"
                id="related_person"
                name="related_person"
                {...applicantForm.getFieldProps("related_person")}
              />
            </Box>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={2}>
            <Typography color={"textSecondary"} variant="body2">
              * All uploads must be in PDF file format.
            </Typography>
            <Grid container spacing={2} mt={1}>
              <Grid item>
                <Button
                  variant="contained"
                  component="label"
                  color={cv ? "success" : "primary"}
                >
                  CV
                  <input
                    type="file"
                    accept={"file"}
                    style={{ display: "none" }}
                    onChange={(e) => setCV(e.target.files[0])}
                  />
                </Button>
              </Grid>
              <Grid item>
                <Button
                  variant="contained"
                  component="label"
                  color={id ? "success" : "primary"}
                >
                  ID Top
                  <input
                    type="file"
                    accept={"file"}
                    style={{ display: "none" }}
                    onChange={(e) => setID(e.target.files[0])}
                  />
                </Button>
              </Grid>
              <Grid item>
                <Button
                  variant="contained"
                  component="label"
                  color={application_letter ? "success" : "primary"}
                >
                  Application letter
                  <input
                    type="file"
                    accept={"file"}
                    style={{ display: "none" }}
                    onChange={(e) => setApplicationLetter(e.target.files[0])}
                  />
                </Button>
              </Grid>
              <Grid item>
                <Button
                  variant="contained"
                  component="label"
                  color={certificate ? "success" : "primary"}
                >
                  Recommended certification
                  <input
                    type="file"
                    accept={"file"}
                    style={{ display: "none" }}
                    onChange={(e) => setCertificate(e.target.files[0])}
                  />
                </Button>
              </Grid>
            </Grid>
          </CustomTabPanel>
        </Collapse>

        <LoadingButton
          variant="contained"
          type="submit"
          loading={response.isLoading}
        >
          Submit
        </LoadingButton>
      </Stack>
    </form>
  );
};
export const NewEmployee = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { isLoading, isSuccess, data, isError } = useGetDepartmentsQuery();
  const [addUser, response] = useAddUserMutation();
  const [value, setValue] = useState(0);
  const [open, setOpen] = useState(false);
  const [profile_image, setProfileImage] = useState(null);
  const [cv, setCV] = useState(null);
  const [id, setID] = useState(null);
  const [application_letter, setApplicationLetter] = useState(null);
  const [certificate, setCertificate] = useState(null);
  const [department, setDepartment] = useState(null);
  const [designation, setDesignation] = useState(null);
  const [term, setTerm] = useState(null);
  const [dob, setDob] = useState(dayjs());
  const [
    trigger,
    {
      isLoading: desLoading,
      isSuccess: desIsSuccess,
      data: desData,
      isError: desIsError,
    },
  ] = useLazyGetDesignationsQuery();

  const {
    isLoading: tLoading,
    isSuccess: tIsSuccess,
    isError: tIsError,
    error: tError,
    data: tData,
  } = useGetEmploymentTermsQuery();

  return (
    <Formik
      initialValues={{
        username: "",
        first_name: "",
        middle_name: "",
        last_name: "",
        email: "",
        gender: "male",
        id_number: "",
        primary_phone: "",
        secondary_phone: "",
        location: "",
      }}
      onSubmit={(values, helpers) => {
        const dobirth = dayjs(dob).format("YYYY-MM-DD");
        const user = {
          ...values,
          email: values.email.toLowerCase(),
          department,
          designation,
          term,
          date_of_birth: dobirth,
        };
        addUser(user)
          .unwrap()
          .then(
            () => {
              dispatch(
                updateMessage({
                  severity: "success",
                  message: "Employee creation success!",
                })
              );
              helpers.handleReset();
            },
            () => {
              dispatch(
                updateMessage({
                  severity: "error",
                  message: "Employee creation error!",
                })
              );
            }
          )
          .catch((error) => console.log(error));
      }}
      validationSchema={Yup.object({
        username: Yup.string().required("* required"),
        first_name: Yup.string().required("* required"),
        middle_name: Yup.string(),
        last_name: Yup.string().required("* required"),
        email: Yup.string().required("* required"),
        id_number: Yup.string().required("* required"),
        primary_phone: Yup.string().required("* required"),
      })}
    >
      <Form>
        <Stack rowGap={2} display={"flex"} p={2}>
          <Field name="username">
            {(props) => {
              const { field, meta } = props;
              return (
                <TextField
                  {...field}
                  variant="outlined"
                  required
                  label="Username"
                  helperText={meta.touched && meta.error}
                />
              );
            }}
          </Field>
          <Box display={"flex"} justifyContent={"space-between"} columnGap={2}>
            <Field name="first_name">
              {(props) => {
                const { field, meta } = props;
                return (
                  <TextField
                    {...field}
                    variant="outlined"
                    required
                    label="First name"
                    helperText={meta.touched && meta.error}
                  />
                );
              }}
            </Field>
            <Field name="middle_name">
              {(props) => {
                const { field, meta } = props;
                return (
                  <TextField
                    {...field}
                    variant="outlined"
                    label="Middle name"
                    helperText={meta.touched && meta.error}
                  />
                );
              }}
            </Field>
            <Field name="last_name">
              {(props) => {
                const { field, meta } = props;
                return (
                  <TextField
                    {...field}
                    variant="outlined"
                    required
                    label="Last name"
                    helperText={meta.touched && meta.error}
                  />
                );
              }}
            </Field>
          </Box>
          <Box display={"flex"} justifyContent={"space-between"} columnGap={2}>
            <Field name="id_number">
              {(props) => {
                const { field, meta } = props;
                return (
                  <TextField
                    {...field}
                    variant="outlined"
                    required
                    label="ID number"
                    helperText={meta.touched && meta.error}
                  />
                );
              }}
            </Field>
            <Field name="primary_phone">
              {(props) => {
                const { field, meta } = props;
                return (
                  <TextField
                    {...field}
                    variant="outlined"
                    required
                    label="Primary phone"
                    helperText={meta.touched && meta.error}
                  />
                );
              }}
            </Field>
            <Field name="gender">
              {(props) => {
                const { field, meta } = props;
                return (
                  <TextField
                    {...field}
                    variant="outlined"
                    required
                    select
                    style={{ width: "8em" }}
                    label="Gender"
                    helperText={meta.touched && meta.error}
                  >
                    <MenuItem value="male">Male</MenuItem>
                    <MenuItem value="female">Female</MenuItem>
                  </TextField>
                );
              }}
            </Field>
          </Box>
          <Field name="location">
            {(props) => {
              const { field, meta } = props;
              return (
                <TextField
                  {...field}
                  variant="outlined"
                  required
                  label="Location"
                  helperText={meta.touched && meta.error}
                />
              );
            }}
          </Field>

          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              disableFuture
              value={dob}
              label="Date of birth"
              format="DD MMM YYYY"
            />
          </LocalizationProvider>
          <Field name="email">
            {(props) => {
              const { field, meta } = props;
              return (
                <TextField
                  {...field}
                  variant="outlined"
                  required
                  label="Email"
                  helperText={meta.touched && meta.error}
                />
              );
            }}
          </Field>

          <Button
            variant="text"
            size="medium"
            style={{ display: open ? "none" : "flex" }}
            onClick={() => setOpen(true)}
          >
            More Fields
          </Button>
          <Collapse in={open}>
            <Tabs
              value={value}
              onChange={(event, newValue) => {
                setValue(newValue);
              }}
            >
              <Tab label="Employment" {...a11yProps(0)} />
              <Tab label="Other" {...a11yProps(1)} />
              <Tab label="Files" {...a11yProps(2)} />
            </Tabs>
            <Divider />
            <CustomTabPanel value={value} index={0}>
              <Box
                display={"flex"}
                columnGap={2}
                flexDirection={"column"}
                rowGap={1}
                pt={1}
              >
                <FormControl>
                  <InputLabel>Department</InputLabel>
                  <Select
                    label="Department"
                    size="small"
                    value={department}
                    fullWidth
                    disabled={isLoading}
                    onChange={(e) => {
                      setDepartment(e.target.value);
                      trigger(e.target.value.id);
                    }}
                  >
                    {isSuccess &&
                      data.map((department) => {
                        return (
                          <MenuItem key={department?.id} value={department}>
                            {department?.department_title}
                          </MenuItem>
                        );
                      })}
                  </Select>
                </FormControl>
                <FormControl>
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

                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    disableFuture
                    label="Date of employment"
                    format="DD MMM YYYY"
                  />
                </LocalizationProvider>
                <FormControl>
                  <InputLabel>Terms of Employment</InputLabel>
                  <Select
                    label="Terms of Employment"
                    size="small"
                    value={term}
                    fullWidth
                    disabled={tLoading}
                    onChange={(e) => setTerm(e.target.value)}
                  >
                    {tIsSuccess &&
                      tData.map((term) => {
                        return (
                          <MenuItem key={term?.id} value={term}>
                            {term?.term_of_employment}
                          </MenuItem>
                        );
                      })}
                  </Select>
                </FormControl>
              </Box>
            </CustomTabPanel>
            <CustomTabPanel value={value} index={1}>
              <Box
                display={"flex"}
                columnGap={2}
                flexDirection={"column"}
                rowGap={1}
                pt={1}
              >
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    disableFuture
                    label="Significant date"
                    format="DD MMM YYYY"
                  />
                </LocalizationProvider>
                <Field name="related_person">
                  {(props) => {
                    const { field, meta } = props;
                    return (
                      <TextField
                        {...field}
                        variant="standard"
                        required
                        label="Related person"
                        helperText={meta.touched && meta.error}
                      />
                    );
                  }}
                </Field>
              </Box>
            </CustomTabPanel>
            <CustomTabPanel value={value} index={2}>
              <Grid container spacing={2} mt={1}>
                <Grid item>
                  <Button
                    variant="contained"
                    component="label"
                    color={cv ? "success" : "primary"}
                  >
                    CV
                    <input
                      type="file"
                      accept={"file"}
                      style={{ display: "none" }}
                      onChange={(e) => setCV(e.target.files[0])}
                    />
                  </Button>
                </Grid>
                <Grid item>
                  <Button
                    variant="contained"
                    component="label"
                    color={id ? "success" : "primary"}
                  >
                    ID Top
                    <input
                      type="file"
                      accept={"file"}
                      style={{ display: "none" }}
                      onChange={(e) => setID(e.target.files[0])}
                    />
                  </Button>
                </Grid>
                <Grid item>
                  <Button
                    variant="contained"
                    component="label"
                    color={application_letter ? "success" : "primary"}
                  >
                    Application letter
                    <input
                      type="file"
                      accept={"file"}
                      style={{ display: "none" }}
                      onChange={(e) => setApplicationLetter(e.target.files[0])}
                    />
                  </Button>
                </Grid>
                <Grid item>
                  <Button
                    variant="contained"
                    component="label"
                    color={certificate ? "success" : "primary"}
                  >
                    Recommended certification
                    <input
                      type="file"
                      accept={"file"}
                      style={{ display: "none" }}
                      onChange={(e) => setCertificate(e.target.files[0])}
                    />
                  </Button>
                </Grid>
              </Grid>
            </CustomTabPanel>
          </Collapse>

          <LoadingButton
            size="small"
            loading={response.isLoading}
            variant="contained"
            type="submit"
          >
            Submit
          </LoadingButton>
        </Stack>
      </Form>
    </Formik>
  );
};
const EmployeeView = ({ employee, back }) => {
  const location = useLocation();
  const [value, setValue] = useState(0);
  const handleChange = (e, val) => {
    setValue(val);
  };
  return (
    <Stack rowGap={1}>
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Box display={"flex"} columnGap={3}>
          <IconButton size="small" onClick={() => back()}>
            <ArrowBack fontSize="small" />
          </IconButton>
          <Typography variant="h6" fontWeight={"bold"} color={"textSecondary"}>
            {employee.fullname}
          </Typography>
        </Box>
        {location.pathname.includes("account") ? (
          <Tabs value={value} onChange={handleChange}>
            <Tab label="Profile" {...a11yProps(0)} />
            <Tab label="Salary" {...a11yProps(1)} />
            <Tab label="Reimbursements" {...a11yProps(2)} />
            <Tab label="Payslips" {...a11yProps(3)} />
          </Tabs>
        ) : (
          <Tabs value={value} onChange={handleChange}>
            <Tab label="Profile" {...a11yProps(0)} />
            <Tab label="Attendance" {...a11yProps(1)} />
          </Tabs>
        )}
      </Box>
      <Divider />
      <CustomTabPanel value={value} index={0}>
        <Summary employee={employee} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        {location.pathname.includes("account") ? (
          <Salary employee={employee} />
        ) : (
          <Typography>Attendance</Typography>
        )}
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <Reimbursements employee={employee} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        <Payslips employee={employee} />
      </CustomTabPanel>
    </Stack>
  );
};
function Salary({ employee }) {
  return (
    <Grid container spacing={1}>
      <Grid item xs={6} display={"flex"} flexDirection={"column"} rowGap={1}>
        <Card>
          <CardContent>
            <Typography fontWeight={"bold"}>Salary components</Typography>
            <Divider />
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={6} display={"flex"} flexDirection={"column"} rowGap={1}>
        <Card>
          <CardContent
            style={{ display: "flex", flexDirection: "column", rowGap: 1 }}
          >
            <Typography fontWeight={"bold"}>Deductions</Typography>
            <Divider />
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
  return (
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
        <Button size="small" variant="contained">
          Apply
        </Button>
      </Box>
      <Divider />
      {/* <DataGrid /> */}
      <Collapse in={true}>
        <ReimbursementApplicationForm />
      </Collapse>
    </Stack>
  );
}
function Summary({ employee }) {
  const handleDisableportal = () => {};
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(false);
  const [openDepartment, setOpenDepartment] = useState(false);
  const [openDesignation, setOpenDesignation] = useState(false);
  const [updateProfile, request] = useUpdateProfileMutation();
  const profile = employee.employee_profile;

  const { isSuccess, data, isLoading, isError } = useGetPaymentModesQuery(
    undefined,
    {
      pollingInterval: 60000,
      skipPollingIfUnfocused: true,
    }
  );
  const paymodes = isSuccess
    ? data.filter((mode) => mode.type_of_mode === "Expense")
    : [];

  const [pay_mode, setPayMode] = useState(
    isSuccess && paymodes.length ? paymodes[0] : ""
  );

  const handleUpdateEmployee = () => {
    if (pay_mode !== "") {
      updateProfile({
        id: employee.profile.id,
        body: { mode_of_payment: pay_mode.id },
      })
        .unwrap()
        .then(
          () => {
            alert("Success");
            setOpen(false);
          },
          () => {
            alert("Server error");
            setOpen(false);
          }
        )
        .catch((error) => console.log(error));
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
  return (
    <Grid container spacing={1}>
      <Grid item xs={4} display={"flex"} flexDirection={"column"} rowGap={1}>
        <Card>
          <CardHeader subheader={employee?.fullname} />
          <CardContent style={{ rowGap: 1 }}>
            <Typography fontWeight={"bold"} color={"textSecondary"}>
              Basic Information
            </Typography>
            <Divider />
            <Box display={"flex"} justifyContent={"center"} py={2}>
              <Avatar
                style={{ width: "7em", height: "7em" }}
                src={employee?.employee_profile?.profile_image}
                alt="img"
              />
            </Box>
            <Box display={"flex"} justifyContent={"center"}>
              <LoadingButton size="small" onClick={handleDisableportal}>
                Disable portal
              </LoadingButton>
            </Box>
            <List dense>
              <ListItem>
                <ListItemIcon>
                  <Email fontSize="small" />
                </ListItemIcon>
                <ListItemText primary={employee?.email} secondary="email" />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <Phone fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary={employee?.employee_profile?.primary_phone}
                  secondary="phone"
                />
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
                  primary={
                    profile.date_of_birth
                      ? dayjs(profile.date_of_birth, "YYYY-MM-DD").format(
                          "DD MMM YYYY"
                        )
                      : ""
                  }
                  secondary="Date of birth"
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <LocationOn fontSize="small" />
                </ListItemIcon>
                <ListItemText primary={profile.location} secondary="location" />
              </ListItem>
            </List>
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
                {profile.department ? (
                  <Chip
                    size="small"
                    label={profile.department.department_title}
                  />
                ) : (
                  <Chip size="small" label="None" />
                )}
                <Tooltip title="edit" placement="top-end">
                  <IconButton
                    size="small"
                    onClick={() => setOpenDepartment(true)}
                  >
                    <EditOutlined fontSize="small" color="primary" />
                  </IconButton>
                </Tooltip>
              </Box>
              <Collapse in={openDepartment}>
                {openDepartment && (
                  <DepartmentReset
                    close={handleCloseDepartment}
                    employee={employee}
                  />
                )}
              </Collapse>
              <Box display={"flex"} columnGap={2} alignItems={"center"}>
                <PersonPinCircle fontSize="small" />
                <Typography
                  fontWeight={"bold"}
                  variant="body2"
                  color={"textSecondary"}
                >
                  Designation
                </Typography>
                {profile.designation ? (
                  <Chip
                    size="small"
                    label={profile.designation.designation_title}
                  />
                ) : (
                  <Chip size="small" label="None" />
                )}
                <Tooltip title="edit" placement="top-end">
                  <IconButton
                    size="small"
                    onClick={() => setOpenDesignation(true)}
                  >
                    <EditOutlined fontSize="small" color="primary" />
                  </IconButton>
                </Tooltip>
              </Box>
              <Collapse in={openDesignation}>
                {openDesignation && (
                  <DesignationReset
                    department={profile.department}
                    close={handleCloseDesignation}
                    employee={employee}
                  />
                )}
              </Collapse>
            </Stack>
          </CardContent>
        </Card>
        {location.pathname.includes("accounts") && (
          <Card>
            <CardContent
              style={{ display: "flex", flexDirection: "column", rowGap: 1 }}
            >
              <Typography fontWeight={"bold"} color={"textSecondary"}>
                Payment information
              </Typography>
              <Divider />
              {profile.mode_of_payment?.payment_mode ? (
                <Stack display="flex" my={1}>
                  <Typography variant="body2" color={"textSecondary"}>
                    Mode of Payment{" "}
                  </Typography>
                  <Box display={"flex"} columnGap={3} alignItems={"center"}>
                    <Chip
                      size={"small"}
                      label={profile?.mode_of_payment?.payment_mode}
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
                  <Box
                    display={open ? "none" : "flex"}
                    justifyContent={"center"}
                  >
                    <Button
                      variant="text"
                      startIcon={<Add />}
                      onClick={() => setOpen(true)}
                    >
                      Payment mode
                    </Button>
                  </Box>
                </Stack>
              )}
              <Collapse in={open}>
                <Box
                  display={"flex"}
                  alignItems={"center"}
                  rowGap={1}
                  columnGap={5}
                >
                  <FormControl>
                    <InputLabel>Payment mode</InputLabel>
                    <Select
                      label="Payment mode"
                      size="small"
                      value={pay_mode}
                      fullWidth
                      style={{ width: "10em" }}
                      disabled={isLoading}
                      onChange={(e) => {
                        setPayMode(e.target.value);
                      }}
                    >
                      {isSuccess &&
                        paymodes.map((pay_mode) => {
                          return (
                            <MenuItem key={pay_mode?.id} value={pay_mode}>
                              {pay_mode.payment_mode}
                            </MenuItem>
                          );
                        })}
                    </Select>
                    <Typography variant="body2" color={"textSecondary"}>
                      {error}
                    </Typography>
                  </FormControl>

                  <LoadingButton
                    variant="contained"
                    type="submit"
                    disabled={pay_mode == ""}
                    loading={request.isLoading}
                    onClick={handleUpdateEmployee}
                  >
                    Update
                  </LoadingButton>
                </Box>
              </Collapse>
            </CardContent>
          </Card>
        )}
      </Grid>
    </Grid>
  );
}
function Payslips({ employee }) {
  const MONTHS = [];
  const [month, setMonth] = useState(dayjs());
  const [open, setOpen] = useState(false);
  const handleDisableportal = () => {};
  return (
    <Stack rowGap={1}>
      <Box display={"flex"} justifyContent={"flex-end"} rowGap={2}>
        <IconButton size="small">
          <Search fontSize="small" />
        </IconButton>
      </Box>
    </Stack>
  );
}
function ReimbursementApplicationForm() {
  return (
    <Formik>
      <Form>
        <Stack rowGap={1}>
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
          <Button variant="contained">Attach file</Button>
          <Typography variant="body2">PDF, JPEG, PNG only</Typography>
          <Field>
            {(props) => {
              const { field, meta } = props;
              return <TextField placeholder="Message" />;
            }}
          </Field>
          <LoadingButton variant="contained" type="submit">
            Submit
          </LoadingButton>
        </Stack>
      </Form>
    </Formik>
  );
}

function DepartmentReset({ close, employee }) {
  const { isLoading, isSuccess, isError, error, data } =
    useGetDepartmentsQuery();
  const [department, setDepartment] = useState(
    isSuccess && data.length ? data[0] : { title: "None", id: "None" }
  );
  const [updateUserProfile, update_req] = useUpdateProfileMutation();

  const handleSetDepartment = () => {
    updateUserProfile({
      id: employee.employee_profile.id,
      body: { department: department.id },
    })
      .unwrap()
      .then(
        () => {
          alert("Update success");
          close();
        },
        () => alert("Update failed")
      )
      .catch((error) => console.log(error));
  };
  return (
    <Stack rowGap={1}>
      {isLoading && <Typography>Loading...</Typography>}
      {isSuccess && (
        <Box display={"flex"} alignItems={"center"} columnGap={1}>
          <Box display={"flex"} width={"50%"}>
            <FormControl>
              <InputLabel>Department</InputLabel>
              <Select
                label="Department"
                size="small"
                value={department}
                disabled={isLoading || isError}
                style={{ width: "15em" }}
                onChange={(e) => {
                  setDepartment(e.target.value);
                }}
              >
                {data.map((department) => (
                  <MenuItem key={department.id} value={department}>
                    {department.department_title}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
          <LoadingButton
            loading={update_req.isLoading}
            variant="contained"
            onClick={handleSetDepartment}
          >
            Save
          </LoadingButton>
        </Box>
      )}
    </Stack>
  );
}

function DesignationReset({ close, employee, department }) {
  const dispatch = useDispatch();
  const { isLoading, isSuccess, isError, error, data } =
    useGetDesignationsQuery(department?.id);
  const [designation, setDesignation] = useState(
    isSuccess && data.length ? data[0] : { title: "None", id: "None" }
  );
  const [updateUserProfile, update_req] = useUpdateProfileMutation();

  const handleSetDesignation = () => {
    updateUserProfile({
      id: employee.employee_profile.id,
      body: { designation: designation.id },
    })
      .unwrap()
      .then(
        () => {
          dispatch(
            updateMessage({ severity: "success", message: "Update success" })
          );
          close();
        },
        () =>
          dispatch(
            updateMessage({ severity: "error", message: "Update failed" })
          )
      )
      .catch((error) => console.log(error));
  };
  return (
    <Stack rowGap={1}>
      {isLoading && <Typography>Loading...</Typography>}
      {isSuccess && Boolean(employee.employee_profile.department) && (
        <Box display={"flex"} alignItems={"center"} columnGap={1}>
          <Box display={"flex"} width={"50%"}>
            <FormControl>
              <InputLabel>Designation</InputLabel>
              <Select
                label="Designation"
                size="small"
                value={designation}
                disabled={isLoading || isError}
                style={{ width: "15em" }}
                onChange={(e) => {
                  setDesignation(e.target.value);
                }}
              >
                {data.map((designation) => (
                  <MenuItem key={designation.id} value={designation}>
                    {designation.designation_title}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
          <LoadingButton
            loading={update_req.isLoading}
            variant="contained"
            onClick={handleSetDesignation}
          >
            Save
          </LoadingButton>
        </Box>
      )}
    </Stack>
  );
}
