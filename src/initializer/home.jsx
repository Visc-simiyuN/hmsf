import {
  Notifications,
  Search,
  BedroomBabySharp,
  FoodBank,
  Home,
  People,
  PeopleAltOutlined,
  Receipt,
  Settings,
  CloudUpload,
  Add,
  Diversity2,
  Lan,
  ArrowForward,
  MonetizationOn,
  Restaurant,
  Inventory,
  AccountBalance,
  Edit,
  ArrowDropUp,
  ArrowDropDown,
  Factory,
  LanOutlined,
} from "@mui/icons-material";
import {
  Typography,
  Box,
  useTheme,
  IconButton,
  Stack,
  Avatar,
  MenuItem,
  Divider,
  AppBar,
  Menu,
  Badge,
  Popover,
  List,
  ListItemButton,
  ListItemIcon,
  ListItem,
  ListItemText,
  CssBaseline,
  TextField,
  Grid,
  CardMedia,
  Card,
  CardContent,
  CardHeader,
  CardActionArea,
  Tabs,
  Tab,
  Button,
  Tooltip,
  CircularProgress,
  Skeleton,
  FormControlLabel,
  Radio,
  Select,
  Grow,
  Zoom,
  FormControl,
  InputLabel,
  RadioGroup,
  Backdrop,
  Collapse,
} from "@mui/material";

import { Outlet, useLocation, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { grey, indigo } from "@mui/material/colors";
import { StyledModal } from "../hotel/components";
import { LoadingButton } from "@mui/lab";
import { logIn, logOut } from "../redux/main";
import { Field, Form, Formik, useFormik } from "formik";
import * as Yup from "yup";
import { a11yProps, CustomTabPanel } from "../globalComponents/tabset";
import {
  useAddDepartmentMutation,
  useAddDesignationMutation,
  useAddTermMutation,
  useCreateCompanyMutation,
  useGetCompanyAppsQuery,
  useGetCompanyPreferencesQuery,
  useGetCompanyQuery,
  useGetDepartmentsQuery,
  useGetDesignationsQuery,
  useGetEmploymentTermsQuery,
  useLazyGetDesignationsQuery,
  useUpdateCompanyPreferencesMutation,
  useUpdateCompanyProfileMutation,
} from "../redux/api/datafetch";
import { RightDrawer } from "../globalComponents/rightdrawer";
import { updatePurchaseDrawer } from "../redux/accounts";
import {
  openSecondaryDrawer,
  updateCompany,
  updateMessage,
} from "../redux/commons";
import { StyledMessageBox } from "../globalComponents/components";

export default function Company() {
  const { company } = useSelector((state) => state.commons);
  const [value, setValue] = useState(Boolean(company) ? 1 : 0);

  return (
    <Box bgcolor={indigo[50]} px={2} mt={2}>
      <>
        <Tabs
          style={{ padding: 0, margin: 0 }}
          value={value}
          onChange={(event, newValue) => {
            setValue(newValue);
          }}
        >
          <Tab
            style={{ padding: 0 }}
            label="Company profile"
            {...a11yProps(0)}
          />
          <Tab disabled={!Boolean(company)} label="Apps" {...a11yProps(1)} />
          <Tab
            disabled={!Boolean(company)}
            label="Preferences"
            {...a11yProps(2)}
          />
          <Tab
            disabled={!Boolean(company)}
            label="Structure"
            {...a11yProps(3)}
          />
        </Tabs>
        <Divider />

        <CustomTabPanel value={value} index={0}>
          <CompanyProfile />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          <MyApps />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={2}>
          <Preferences />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={3}>
          <Structure />
        </CustomTabPanel>
      </>
    </Box>
  );
}

const Structure = () => {
  const theme = useTheme();
  const [value, setValue] = useState(0);
  return (
    <Stack rowGap={1}>
      <RightDrawer />
      <Tabs
        style={{ padding: 0, margin: 0 }}
        value={value}
        onChange={(event, newValue) => {
          setValue(newValue);
        }}
      >
        <Tab
          label="Unit company"
          style={{ alignItems: "start" }}
          {...a11yProps(0)}
        />
        <Tab
          style={{ alignItems: "start" }}
          label="Branch company"
          {...a11yProps(1)}
        />
      </Tabs>
      <CustomTabPanel value={value} index={0}>
        <Stack p={1} rowGap={2}>
          <Typography variant="body1" color={"textSecondary"}>
            * Warning : Setting this part will overide the Branch company
            settings
          </Typography>
          <Department />
          <Divider />
          <Terms />
        </Stack>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Typography variant="subtitle1" color={"textSecondary"}>
          * Warning : Setting this part will overide the Unit company settings
        </Typography>
      </CustomTabPanel>
    </Stack>
  );
};

function Terms() {
  const dispatch = useDispatch();
  const { isLoading, isSuccess, isError, error, data } =
    useGetEmploymentTermsQuery();

  //handlers
  const handleTermClick = (term) => {};

  const handleCreateTerm = () => {
    dispatch(updatePurchaseDrawer("terms"));
    dispatch(openSecondaryDrawer(true));
  };

  return (
    <Stack rowGap={2}>
      <Box display={"flex"} justifyContent={"space-between"}>
        <Typography fontWeight={"bold"} color={"primary"}>
          Employment Terms
        </Typography>
        <Button
          startIcon={<Add />}
          size={"small"}
          variant="contained"
          onClick={handleCreateTerm}
        >
          Term
        </Button>
      </Box>

      <List dense>
        {isLoading && (
          <Stack rowGap={1}>
            <Skeleton variant="text" animation="wave" />
            <Skeleton variant="text" animation="wave" />
            <Skeleton variant="text" animation="wave" />
            <Skeleton variant="text" animation="wave" />
          </Stack>
        )}
        {isSuccess &&
          data.map((term) => (
            <ListItemButton key={term.id}>
              <Typography variant="body2">{term.term_of_employment}</Typography>
            </ListItemButton>
          ))}
        {data?.length == 0 && <Typography>No terms</Typography>}
      </List>
    </Stack>
  );
}

export const CreateTerm = () => {
  const [addTerm, { isLoading, isSuccess, isError, error }] =
    useAddTermMutation();
  const termForm = useFormik({
    initialValues: {
      term_of_employment: "",
    },
    onSubmit: (values) => {
      addTerm(values);
      if (isSuccess) {
        termForm.handleReset();
        alert("Term created successfully");
      } else if (isError) {
        alert("Term creation failed");
      }
    },
    validationSchema: Yup.object({
      term_of_employment: Yup.string().required("* required"),
    }),
  });
  return (
    <Zoom in={true}>
      <Stack rowGap={1} p={2}>
        <Typography mx={"auto"} color={"primary"} fontWeight={"bold"}>
          Create Term of Employment
        </Typography>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            termForm.handleSubmit(e);
          }}
        >
          <Stack rowGap={1}>
            <TextField
              {...termForm.getFieldProps("term_of_employment")}
              variant="standard"
              label="Term"
              name="term_of_employment"
              id="term_of_employment"
              helperText={
                termForm.touched.term_of_employment &&
                termForm.errors.term_of_employment
              }
            />
            <Box display={"flex"} width={"50%"} mx={"auto"}>
              <LoadingButton
                loading={isLoading}
                type="submit"
                size="small"
                variant="contained"
                fullWidth
              >
                Submit
              </LoadingButton>
            </Box>
          </Stack>
        </form>
        <Divider />
      </Stack>
    </Zoom>
  );
};

function Department() {
  const dispatch = useDispatch();
  const { isLoading, isSuccess, isError, error, data } = useGetDepartmentsQuery(
    undefined,
    {
      refetchOnFocus: true,
      refetchOnMountOrArgsChange: true,
    }
  );
  const [currDepartment, setCurrDepartment] = useState(null);

  //handlers
  const handleDepartmentClick = (department) => {
    setCurrDepartment(department);
  };

  const handleClose = () => {
    setWidth(12);
  };

  const handleCreateDpt = () => {
    dispatch(updatePurchaseDrawer("department"));
    dispatch(openSecondaryDrawer(true));
  };

  return (
    <Grow in={true}>
      <Stack rowGap={1} mt={2}>
        <Box display={"flex"} justifyContent={"space-between"}>
          <Typography color={"primary"} fontWeight={"bold"}>
            Departments
          </Typography>
          <Button
            startIcon={<Add />}
            size="small"
            variant="contained"
            onClick={handleCreateDpt}
          >
            Department
          </Button>
        </Box>
        <Divider />
        {isLoading && <StyledMessageBox text={"Loading..."} />}
        {isSuccess && Boolean(data.length) ? (
          <List dense>
            {data.map((department) => (
              <DepartmentView key={department.id} department={department} />
            ))}
          </List>
        ) : (
          <StyledMessageBox text={"Department will appear here"} />
        )}
      </Stack>
    </Grow>
  );
}

const DepartmentView = ({ department }) => {
  const [open, setOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const handleDeptClick = () => {
    setOpen(!open);
  };
  return (
    <Stack>
      <ListItemButton onClick={handleDeptClick}>
        <ListItemIcon>
          <Lan />
        </ListItemIcon>
        <ListItemText
          primary={department.department_title}
          primaryTypographyProps={{ fontWeight: "bold" }}
        />
        <ListItemIcon>
          {open ? <ArrowDropUp /> : <ArrowDropDown />}
        </ListItemIcon>
      </ListItemButton>
      <Collapse in={open}>
        <Stack p={2}>
          <Typography>Designations</Typography>
          <Divider />
          <Box display="flex" justifyContent={"flex-end"}>
            <Tooltip title="new designation">
              <IconButton
                size="small"
                onClick={(e) => setAnchorEl(e.target)}
                color="primary"
              >
                <Add fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
          {department.designations.map((desig) => (
            <Designation designation={desig} key={desig.id} />
          ))}
        </Stack>
      </Collapse>
      <Popover
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        onClose={() => setAnchorEl(null)}
      >
        <Box>
          <CreateDesignation dept_id={department.id} />
        </Box>
      </Popover>
    </Stack>
  );
};
function Designation({ designation }) {
  const dispatch = useDispatch();
  const theme = useTheme();
  return (
    <ListItemButton key={designation.id}>
      <ListItemIcon>
        <LanOutlined />
      </ListItemIcon>
      <ListItemText primary={designation.designation_title} />
    </ListItemButton>
  );
}

export const CreateDepartment = () => {
  const [addDept, { isLoading, isSuccess, isError, error }] =
    useAddDepartmentMutation();
  const depForm = useFormik({
    initialValues: {
      department_title: "",
    },
    onSubmit: (values) => {
      addDept(values);
    },
    validationSchema: Yup.object({
      department_title: Yup.string().required("* required"),
    }),
  });
  return (
    <Zoom in={true}>
      <Stack rowGap={1} p={2}>
        <Typography mx={"auto"} color={"primary"} fontWeight={"bold"}>
          Create Department
        </Typography>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            depForm.handleSubmit(e);
          }}
        >
          <Stack rowGap={1}>
            <TextField
              {...depForm.getFieldProps("department_title")}
              variant="standard"
              label="Title"
              name="department_title"
              id="department_title"
              helperText={
                depForm.touched.department_title &&
                depForm.errors.department_title
              }
            />
            <Box display={"flex"} width={"50%"} mx={"auto"}>
              <LoadingButton
                loading={isLoading}
                type="submit"
                size="small"
                variant="contained"
                fullWidth
              >
                Submit
              </LoadingButton>
            </Box>
          </Stack>
        </form>
        <Divider />
      </Stack>
    </Zoom>
  );
};

export const CreateDesignation = ({ dept_id }) => {
  const { isLoading, isSuccess, data, isError } = useGetDepartmentsQuery();

  const [
    addDesig,
    {
      isLoading: desigLoading,
      isSuccess: desigIsSuccess,
      isError: desigIsError,
      error: desigError,
    },
  ] = useAddDesignationMutation();

  const initialValues = {
    designation_title: "",
  };
  const onSubmit = (values) => {
    const desig = { ...values, department: dept_id };
    console.log(desig);

    addDesig(desig);
  };
  const validationSchema = Yup.object({
    designation_title: Yup.string().required("* required"),
  });
  return (
    <Zoom in={true}>
      <Stack rowGap={1} p={3}>
        <Typography mx={"auto"} color={"primary"}>
          Create designation
        </Typography>
        <Formik
          initialValues={initialValues}
          onSubmit={onSubmit}
          validationSchema={validationSchema}
        >
          <Form>
            <Stack rowGap={1}>
              <Field name="designation_title">
                {({ field, meta }) => (
                  <TextField
                    {...field}
                    variant="outlined"
                    label="Title"
                    error={meta.touched && meta.error}
                    helperText={meta.touched && meta.error}
                  />
                )}
              </Field>

              <Box display={"flex"} width={"50%"} mx={"auto"}>
                <LoadingButton
                  loading={desigLoading}
                  type="submit"
                  size="small"
                  variant="contained"
                  fullWidth
                >
                  Submit
                </LoadingButton>
              </Box>
            </Stack>
          </Form>
        </Formik>
      </Stack>
    </Zoom>
  );
};

const UpdatablePreference = ({ item, pref_id }) => {
  const dispatch = useDispatch();
  const [updatePreference, { isLoading }] =
    useUpdateCompanyPreferencesMutation();

  const handleUpdate = async () => {
    await updatePreference({
      [item.key]: !item?.value || true,
      id: pref_id,
    })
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
const Preferences = () => {
  const [value, setValue] = useState(0);
  const { isLoading, isSuccess, isError, error, data } =
    useGetCompanyPreferencesQuery(undefined, {
      refetchOnFocus: true,
      skipPollingIfUnfocused: true,
    });
  const [updatePreference, update_req] = useUpdateCompanyPreferencesMutation();
  return (
    <Box columnGap={1} display={"flex"} p={2}>
      {isError && (
        <Box width={"100%"}>
          <StyledMessageBox text={"There are no preferences set"} />{" "}
        </Box>
      )}
      {isSuccess && (
        <Grid container spacing={2}>
          <Grid item xs={3}>
            <Tabs
              style={{ alignItems: "start" }}
              value={value}
              onChange={(event, newValue) => {
                setValue(newValue);
              }}
              orientation="vertical"
            >
              <Tab
                style={{ display: "flex", alignItems: "start" }}
                label="communications"
                {...a11yProps(0)}
              />
              <Tab
                style={{ display: "flex", alignItems: "start" }}
                label="Employee Details"
                {...a11yProps(1)}
              />
              <Tab
                style={{ display: "flex", alignItems: "start" }}
                label="More options"
                {...a11yProps(2)}
              />
            </Tabs>
          </Grid>
          <Grid item xs={9}>
            <CustomTabPanel value={value} index={0}>
              <Stack rowGap={3}>
                <Stack>
                  <Typography variant="body2" color={"textSecondary"}>
                    Enable notifications to be sent to users
                  </Typography>
                  <UpdatablePreference
                    item={{
                      title: "Allow notification",
                      key: "allow_notification",
                      value: data.allow_notification,
                    }}
                    pref_id={data.id}
                  />
                </Stack>
                <Stack>
                  <Typography variant="body2" color={"textSecondary"}>
                    Enable employees chat
                  </Typography>
                  <FormControlLabel
                    label="Allow Chat"
                    onClick={() =>
                      updatePreference({ allow_chat: !data?.allow_chat })
                    }
                    control={<Radio size="small" checked={data?.allow_chat} />}
                  />
                </Stack>
                <Stack>
                  <Typography variant="body2" color={"textSecondary"}>
                    Enable users bot
                  </Typography>
                  <FormControlLabel
                    label="Bot for users"
                    onClick={() =>
                      updatePreference({ allow_bot: !data?.allow_bot })
                    }
                    control={<Radio size="small" checked={data?.allow_bot} />}
                  />
                </Stack>
              </Stack>
            </CustomTabPanel>
            <CustomTabPanel value={value} index={1}>
              <Stack rowGap={3}>
                <Stack>
                  <Typography variant="body2" color={"textSecondary"}>
                    Enable birthday notifications to employees
                  </Typography>
                  <FormControlLabel
                    label="Birth day notification"
                    onClick={() =>
                      updatePreference({
                        allow_birth_day_notice: !data?.allow_birth_day_notice,
                      })
                    }
                    control={
                      <Radio
                        size="small"
                        checked={data?.allow_birth_day_notice}
                      />
                    }
                  />
                </Stack>
                <Stack>
                  <Typography variant="body2" color={"textSecondary"}>
                    Employment anniversary notification
                  </Typography>
                  <FormControlLabel
                    label="Employment anniversary"
                    onClick={() =>
                      updatePreference({
                        allow_employement_anniversary:
                          !data?.allow_employement_anniversary,
                      })
                    }
                    control={
                      <Radio
                        size="small"
                        checked={data?.allow_employement_anniversary}
                      />
                    }
                  />
                </Stack>
                <Stack>
                  <Typography variant="body2" color={"textSecondary"}>
                    Enable user to hide mobile number on profile
                  </Typography>
                  <FormControlLabel
                    label="Mobile number"
                    onClick={() =>
                      updatePreference({
                        hide_mobile_number: !data?.hide_mobile_number,
                      })
                    }
                    control={
                      <Radio size="small" checked={data?.hide_mobile_number} />
                    }
                  />
                </Stack>
              </Stack>
            </CustomTabPanel>
            <CustomTabPanel value={value} index={2}>
              <Stack rowGap={3} px={3}>
                <Stack>
                  <Typography variant="body2" color={"textSecondary"}>
                    Enable search by mobile number
                  </Typography>
                  <FormControlLabel
                    label="Search by phone number"
                    onClick={() =>
                      updatePreference({
                        search_by_phone: !data?.search_by_phone,
                      })
                    }
                    control={
                      <Radio size="small" checked={data?.search_by_phone} />
                    }
                  />
                </Stack>
                <Stack>
                  <Typography variant="body2" color={"textSecondary"}>
                    Allow employee to update their profile picture
                  </Typography>
                  <FormControlLabel
                    label="Profile picture update"
                    onClick={() =>
                      updatePreference({
                        employee_update_profile_picture:
                          !data?.employee_update_profile_picture,
                      })
                    }
                    control={
                      <Radio
                        size="small"
                        checked={data?.employee_update_profile_picture}
                      />
                    }
                  />
                </Stack>
                <Stack>
                  <Typography variant="body2" color={"textSecondary"}>
                    Select system time format
                  </Typography>
                  <RadioGroup row value={data?.twelve_hour_system}>
                    <FormControlLabel
                      label="12 Hr System"
                      onClick={() =>
                        updatePreference({
                          twelve_hour_system: !data?.twelve_hour_system,
                        })
                      }
                      control={
                        <Radio
                          size="small"
                          checked={data?.twelve_hour_system}
                        />
                      }
                    />
                    <FormControlLabel
                      label="24 Hr System"
                      onClick={() =>
                        updatePreference({
                          twelve_hour_system: !data?.twelve_hour_system,
                        })
                      }
                      control={
                        <Radio
                          size="small"
                          checked={!data?.twelve_hour_system}
                        />
                      }
                    />
                  </RadioGroup>
                </Stack>
                <Formik
                  initialValues={
                    data || {
                      departmental_employee_id: "",
                      employee_id_start_number: "",
                      employee_id_digits: "",
                      employee_id_prefix: "",
                    }
                  }
                  validationSchema={Yup.object({
                    employee_profile_main_name:
                      Yup.string().required("* required"),
                    departmental_employee_id:
                      Yup.string().required("* required"),
                    employee_id_start_number:
                      Yup.string().required("* required"),
                    employee_id_digits: Yup.string().required("* required"),
                    employee_id_prefix: Yup.string().required("* required"),
                  })}
                  onSubmit={(values) => {}}
                  enableReinitialize={true}
                >
                  <Form>
                    <Stack
                      display={"flex"}
                      borderRadius={5}
                      border={"1px solid gray"}
                      p={2}
                      rowGap={2}
                    >
                      <Typography variant="body1" color={"textSecondary"}>
                        Employee ID generation
                      </Typography>
                      <Typography variant="body2" color={"textSecondary"}>
                        Level of application
                      </Typography>
                      <Box display={"flex"} columnGap={3}>
                        <FormControlLabel
                          label="General for all employees"
                          onClick={() =>
                            updatePreference({
                              departmental_employee_id:
                                !data.departmental_employee_id,
                            })
                          }
                          control={
                            <Radio
                              size="small"
                              checked={!data?.departmental_employee_id}
                            />
                          }
                        />
                        <FormControlLabel
                          label="Departmental (using department short code)"
                          onClick={() =>
                            updatePreference({
                              departmental_employee_id:
                                !data?.departmental_employee_id,
                            })
                          }
                          control={
                            <Radio
                              size="small"
                              checked={data?.departmental_employee_id}
                            />
                          }
                        />
                      </Box>
                      <Field name="employee_id_start_number">
                        {(props) => {
                          const { field, meta } = props;
                          return (
                            <TextField
                              {...field}
                              variant="standard"
                              style={{ width: "10em" }}
                              label="Starting number"
                              helperText={meta.touched && meta.error}
                            />
                          );
                        }}
                      </Field>
                      <Field name="employee_id_digits">
                        {(props) => {
                          const { field, meta } = props;
                          return (
                            <TextField
                              {...field}
                              variant="standard"
                              style={{ width: "10em" }}
                              label="Minimum number of digits"
                              helperText={meta.touched && meta.error}
                            />
                          );
                        }}
                      </Field>

                      <Typography variant="body2" color={"textSecondary"}>
                        Prefix
                      </Typography>
                      <Field name="employee_id_prefix">
                        {(props) => {
                          const { field, meta } = props;
                          return (
                            <TextField
                              {...field}
                              variant="outlined"
                              label="Prefix"
                              helperText={meta.touched && meta.error}
                            />
                          );
                        }}
                      </Field>
                      <Typography>Sample EMP/YR/DPT/001</Typography>
                      <FormControlLabel
                        label="Restart every year"
                        onClick={() =>
                          updatePreference({
                            employee_id_annual_restart:
                              !data?.employee_id_annual_restart,
                          })
                        }
                        control={
                          <Radio
                            size="small"
                            checked={data?.employee_id_annual_restart}
                          />
                        }
                      />
                      <Box
                        display={"flex"}
                        justifyContent={"center"}
                        width={"25%"}
                        mx={"auto"}
                      >
                        <LoadingButton
                          type="submit"
                          fullWidth
                          variant="contained"
                        >
                          Save
                        </LoadingButton>
                      </Box>
                    </Stack>
                  </Form>
                </Formik>
              </Stack>
              <Stack
                display={"flex"}
                borderRadius={5}
                border={"1px solid gray"}
                p={2}
                rowGap={2}
                my={1}
              >
                <Typography variant="body2" color={"textSecondary"}>
                  Name shown in employee profile (Others as initials except
                  username)
                </Typography>
                <Select
                  fullWidth
                  size="small"
                  value={data?.employee_profile_main_name}
                  onChange={(e) =>
                    updatePreference({
                      employee_profile_main_name: e.target.value,
                    })
                  }
                >
                  <MenuItem value={"username"}>Username</MenuItem>
                  <MenuItem value={"first_name"}>First name</MenuItem>
                  <MenuItem value={"last__name"}>Last name</MenuItem>
                </Select>
              </Stack>
            </CustomTabPanel>
          </Grid>
        </Grid>
      )}
    </Box>
  );
};

const MyApps = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const { company, currentDomain } = useSelector((state) => state.commons);
  const columns = { xs: 6, sm: 6, md: 9, lg: 12, xl: 15 };

  const handleAppClick = (url) => {
    navigate(`/${url}`, { replace: false });
  };

  // const domain = currentDomain?.split(".")[0];

  // const { isLoading, isSuccess, isError, data, error } = useGetCompanyAppsQuery(
  //   domain,
  //   {
  //     refetchOnFocus: true,
  //     refetchOnMountOrArgChange: true,
  //     refetchOnReconnect: true,
  //   }
  // );

  // console.log("apps", data);
  return (
    <Stack rowGap={1} mt={2}>
      <Grid container spacing={2} columns={columns}>
        <Grid item xs={3}>
          <CardActionArea onClick={() => handleAppClick("people")}>
            <Card
              elevation={2}
              style={{ backgroundColor: theme.palette.secondary.main }}
            >
              <CardHeader
                title={
                  <Box display={"flex"} columnGap={2} alignItems={"center"}>
                    <People color="primary" />
                    <Typography
                      color="primary"
                      variant="subtitle1"
                      fontWeight={"bold"}
                    >
                      People
                    </Typography>
                  </Box>
                }
                subheader={
                  <Box display={"flex"} justifyContent={"center"}></Box>
                }
              />
            </Card>
          </CardActionArea>
        </Grid>
        <Grid item xs={3}>
          <CardActionArea onClick={() => handleAppClick("hotel/home")}>
            <Card
              elevation={2}
              style={{ backgroundColor: theme.palette.secondary.main }}
            >
              <CardHeader
                title={
                  <Box display={"flex"} columnGap={2} alignItems={"center"}>
                    <Restaurant color="primary" />
                    <Typography
                      color="primary"
                      variant="subtitle1"
                      fontWeight={"bold"}
                    >
                      Restaurant
                    </Typography>
                  </Box>
                }
                subheader={
                  <Box display={"flex"} justifyContent={"center"}></Box>
                }
              />
            </Card>
          </CardActionArea>
        </Grid>
        <Grid item xs={3}>
          <CardActionArea onClick={() => handleAppClick("inventory")}>
            <Card
              elevation={2}
              style={{ backgroundColor: theme.palette.secondary.main }}
            >
              <CardHeader
                title={
                  <Box display={"flex"} columnGap={2} alignItems={"center"}>
                    <Inventory color="primary" />
                    <Typography
                      color="primary"
                      variant="subtitle1"
                      fontWeight={"bold"}
                    >
                      Inventory
                    </Typography>
                  </Box>
                }
                subheader={
                  <Box display={"flex"} justifyContent={"center"}></Box>
                }
              />
            </Card>
          </CardActionArea>
        </Grid>
        <Grid item xs={3}>
          <CardActionArea onClick={() => handleAppClick("accounts")}>
            <Card
              elevation={2}
              style={{ backgroundColor: theme.palette.secondary.main }}
            >
              <CardHeader
                title={
                  <Box display={"flex"} columnGap={2} alignItems={"center"}>
                    <AccountBalance color="primary" />
                    <Typography
                      color="primary"
                      variant="subtitle1"
                      fontWeight={"bold"}
                    >
                      Accounts
                    </Typography>
                  </Box>
                }
                subheader={
                  <Box display={"flex"} justifyContent={"center"}></Box>
                }
              />
            </Card>
          </CardActionArea>
        </Grid>
        <Grid item xs={3}>
          <CardActionArea onClick={() => handleAppClick("payroll")}>
            <Card
              elevation={2}
              style={{ backgroundColor: theme.palette.secondary.main }}
            >
              <CardHeader
                title={
                  <Box display={"flex"} columnGap={2} alignItems={"center"}>
                    <MonetizationOn color="primary" />
                    <Typography
                      color="primary"
                      variant="subtitle1"
                      fontWeight={"bold"}
                    >
                      Payroll
                    </Typography>
                  </Box>
                }
                subheader={
                  <Box display={"flex"} justifyContent={"center"}></Box>
                }
              />
            </Card>
          </CardActionArea>
        </Grid>
        <Grid item xs={3}>
          <CardActionArea onClick={() => handleAppClick("processing")}>
            <Card
              elevation={2}
              style={{ backgroundColor: theme.palette.secondary.main }}
            >
              <CardHeader
                title={
                  <Box display={"flex"} columnGap={2} alignItems={"center"}>
                    <Factory color="primary" />
                    <Typography
                      color="primary"
                      variant="subtitle1"
                      fontWeight={"bold"}
                    >
                      Processing
                    </Typography>
                  </Box>
                }
              />
            </Card>
          </CardActionArea>
        </Grid>
      </Grid>
    </Stack>
  );
};

const UpdateComponent = ({ values, company_id }) => {
  const { title, value } = values;
  const dispatch = useDispatch();
  const [edit, setEdit] = useState(false);
  const __title = title.split(" ").join("_");
  const initials = {
    [__title]: "",
  };
  const [updateCompany, { isLoading }] = useUpdateCompanyProfileMutation();
  const validationSchema = Yup.object({
    [__title]: Yup.string().required("required"),
  });
  const onSubmit = async (data, helpers) => {
    const item = {
      id: company_id,
      body: data,
    };
    await updateCompany(item)
      .unwrap()
      .then(
        () =>
          dispatch(
            updateMessage({
              severity: "success",
              message: "Company update success!",
            })
          ),
        () =>
          dispatch(
            updateMessage({
              severity: "error",
              message: "Company update error!",
            })
          )
      );
    setEdit(!edit);
    helpers.resetForm();
  };
  return (
    <Stack rowGap={1}>
      <Box display={"flex"} columnGap={1} alignItems={"center"}>
        <Box>
          <ListItemText primary={value} secondary={title} />
        </Box>

        {!edit && (
          <IconButton size="small" onClick={() => setEdit(!edit)}>
            <Edit fontSize="small" color="primary" />
          </IconButton>
        )}
      </Box>
      <Collapse in={edit}>
        <Formik
          initialValues={initials}
          validationSchema={validationSchema}
          onSubmit={onSubmit}
        >
          <Form>
            <Grid container spacing={0.5}>
              <Grid item xs={8}>
                <Field name={`${__title}`}>
                  {({ field, meta }) => {
                    return (
                      <TextField
                        label={title}
                        fullWidth
                        error={meta.touched && meta.error}
                        {...field}
                      />
                    );
                  }}
                </Field>
              </Grid>
              <Grid item xs={4} display={"flex"} alignItems={"center"}>
                <LoadingButton
                  type="submit"
                  variant="outlined"
                  loading={isLoading}
                >
                  Update
                </LoadingButton>
              </Grid>
            </Grid>
          </Form>
        </Formik>
      </Collapse>
    </Stack>
  );
};

const CompanyProfile = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const [create, setCreate] = useState(false);
  const [edit, setEdit] = useState(false);
  const { data, isLoading, isError, error, isSuccess, status } =
    useGetCompanyQuery();

  useEffect(() => {
    if (!isLoading && isSuccess) {
      dispatch(updateCompany(data));
    }
  }, [isSuccess, isLoading]);

  //  /assets/defaults/picture.png
  if (isLoading) {
    return (
      <Stack display={"flex"} justifyContent={"center"} py={5}>
        <Box display={"flex"} justifyContent={"center"} width={"100%"}>
          <Skeleton
            variant="rectangular"
            animation={"wave"}
            width={250}
            height={250}
          />
        </Box>

        <Grid
          container
          spacing={1}
          colums={{ xs: 6, sm: 6, md: 9, lg: 12, xl: 12 }}
        >
          <Grid item xs={3}>
            <Skeleton
              variant="text"
              animation={"wave"}
              width={"100%"}
              height={20}
            />
          </Grid>
          <Grid item xs={3}>
            <Skeleton
              variant="text"
              animation={"wave"}
              width={"100%"}
              height={20}
            />
          </Grid>
          <Grid item xs={3}>
            <Skeleton
              variant="text"
              animation={"wave"}
              width={"100%"}
              height={20}
            />
          </Grid>
          <Grid item xs={3}>
            <Skeleton
              variant="text"
              animation={"wave"}
              width={"100%"}
              height={20}
            />
          </Grid>
          <Grid item xs={3}>
            <Skeleton
              variant="text"
              animation={"wave"}
              width={"100%"}
              height={20}
            />
          </Grid>
        </Grid>

        <Skeleton
          variant="text"
          animation={"wave"}
          width={"100%"}
          height={20}
        />
        <Skeleton
          variant="text"
          animation={"wave"}
          width={"100%"}
          height={20}
        />
      </Stack>
    );
  } else if (isSuccess) {
    return (
      <Stack rowGap={1} display={"flex"} pt={1} alignItems={"start"}>
        <Grid container spacing={1}>
          <Grid item xs={6}>
            <Box display={"flex"} justifyContent={"center"} width={"100%"}>
              <Avatar
                style={{ borderRadius: 10, height: 250, width: 250 }}
                src={data.profile_image}
                alt="image"
              />
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Grid container spacing={1}>
              <Grid item xs={6}>
                <UpdateComponent
                  company_id={data.id}
                  values={{
                    title: "company name",
                    value: data.company_name,
                  }}
                />
              </Grid>
              <Grid item xs={6}>
                <UpdateComponent
                  company_id={data.id}
                  values={{
                    title: "email",
                    value: data.email,
                  }}
                />
              </Grid>
              <Grid item xs={6}>
                <UpdateComponent
                  company_id={data.id}
                  values={{
                    title: "primary contact",
                    value: data.primary_contact,
                  }}
                />
              </Grid>
              <Grid item xs={6}>
                <UpdateComponent
                  company_id={data.id}
                  values={{
                    title: "secondary contact",
                    value: data.secondary_contact,
                  }}
                />
              </Grid>
              <Grid item xs={6}>
                <UpdateComponent
                  company_id={data.id}
                  values={{
                    title: "postal_code",
                    value: data.postal_code,
                  }}
                />
              </Grid>
              <Grid item xs={6}>
                <ListItemText
                  primary={`${data.longitude} ${data.latitude}`}
                  secondary="coordinates"
                />
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Stack>
    );
  } else if (isError) {
    return <CompanyCreation />;
  } else if (isSuccess && data.length < 1 && !create) {
    return (
      <Stack p={3} rowGap={2}>
        <Typography>No company details</Typography>
        <Button
          variant="contained"
          onClick={() => {
            setCreate(true);
          }}
        >
          Create company
        </Button>
      </Stack>
    );
  } else {
    return <CompanyCreation />;
  }
};

function CompanyCreation() {
  const dispatch = useDispatch();
  const [profile_image, setProfileImage] = useState(null);

  const [createCompany, result] = useCreateCompanyMutation();

  return (
    <Formik
      initialValues={{
        company_name: "",
        email: "",
        primary_contact: "",
        secondary_contact: "",
        postal_code: "",
        longitude: "",
        latitude: "",
      }}
      onSubmit={(values) => {
        const company = { ...values, profile_image };
        createCompany(company)
          .unwrap()
          .then(
            () => {
              dispatch(
                updateMessage({
                  message: "Company creation success",
                  severity: "success",
                })
              );
            },
            () => {
              dispatch(
                updateMessage({
                  message: "Company creation failed",
                  severity: "error",
                })
              );
            }
          )
          .catch((error) => {
            dispatch(
              updateMessage({ message: "Network error", severity: "warning" })
            );
          });
      }}
      validationSchema={Yup.object({
        company_name: Yup.string().required("* required"),
        email: Yup.string().email("invalid email").required("* required"),
        primary_contact: Yup.string().required("* required"),
      })}
    >
      <Form>
        <Stack rowGap={1} mt={2}>
          <Stack alignItems={"center"}>
            <Avatar
              style={{ borderRadius: 10, height: 250, width: 250 }}
              src={
                profile_image
                  ? URL.createObjectURL(profile_image)
                  : "/assets/defaults/picture.png"
              }
              alt="image"
            />
            <Tooltip title="Upload">
              <Button
                variant="contained"
                component="label"
                endIcon={<CloudUpload />}
                style={{ width: "25%" }}
              >
                <input
                  type="file"
                  style={{ display: "none" }}
                  onChange={(e) => setProfileImage(e.target.files[0])}
                />
              </Button>
            </Tooltip>
          </Stack>
          <Grid container spacing={1}>
            <Grid item xs={6}>
              <Field name="company_name">
                {({ field, meta }) => (
                  <TextField
                    fullWidth
                    label="Company name"
                    required
                    {...field}
                    error={meta.touched && meta.error}
                    helperText={meta.touched && meta.error}
                  />
                )}
              </Field>
            </Grid>
            <Grid item xs={6}>
              <Field name="email">
                {({ field, meta, form }) => {
                  return (
                    <TextField
                      error={meta.touched && meta.error}
                      fullWidth
                      label="Primary email"
                      required
                      {...field}
                      helperText={meta.touched && meta.error}
                    />
                  );
                }}
              </Field>
            </Grid>
            <Grid item xs={6}>
              <Field name="primary_contact">
                {({ field, meta }) => (
                  <TextField
                    error={meta.touched && meta.error}
                    fullWidth
                    label="Primary contact"
                    required
                    {...field}
                    helperText={meta.touched && meta.error}
                  />
                )}
              </Field>
            </Grid>
            <Grid item xs={6}>
              <Field name="secondary_contact">
                {({ field, meta }) => (
                  <TextField
                    error={meta.touched && meta.error}
                    fullWidth
                    label="Secondary contact"
                    {...field}
                    helperText={meta.touched && meta.error}
                  />
                )}
              </Field>
            </Grid>
            <Grid item xs={12}>
              <Field name="postal_code">
                {({ field, meta }) => (
                  <TextField
                    error={meta.touched && meta.error}
                    fullWidth
                    label="Postal code"
                    required
                    {...field}
                    helperText={meta.touched && meta.error}
                  />
                )}
              </Field>
            </Grid>
            <Grid item xs={6}>
              <Field name="longitude">
                {({ field, meta }) => (
                  <TextField
                    error={meta.touched && meta.error}
                    fullWidth
                    label="Longitude"
                    {...field}
                    helperText={meta.touched && meta.error}
                  />
                )}
              </Field>
            </Grid>
            <Grid item xs={6}>
              <Field name="latitude">
                {({ field, meta }) => (
                  <TextField
                    error={meta.touched && meta.error}
                    fullWidth
                    label="Latitude"
                    {...field}
                    helperText={meta.touched && meta.error}
                  />
                )}
              </Field>
            </Grid>
          </Grid>
          <LoadingButton
            variant="contained"
            loading={result.isLoading}
            type="sumbit"
          >
            Submit
          </LoadingButton>
        </Stack>
      </Form>
    </Formik>
  );
}
