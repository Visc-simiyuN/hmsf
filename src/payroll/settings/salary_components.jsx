import { LoadingButton } from "@mui/lab";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardHeader,
  Checkbox,
  Collapse,
  Divider,
  FormControlLabel,
  Grid,
  Grow,
  IconButton,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Radio,
  RadioGroup,
  Slide,
  Stack,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import {
  useAddSalaryComponentMutation,
  useGetPeopleQuery,
  useGetSalaryComponentsQuery,
  useGetPayrollDepartmentsQuery,
  useUpdateSalaryComponentVersionMutation,
  useUpdatePayrollDesignationsMutation,
} from "../../redux/api/datafetch";
import { Field, Form, Formik, useFormik } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import {
  Add,
  ArrowBack,
  ArrowDropDown,
  ArrowDropUp,
} from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { updatePurchaseDrawer } from "../../redux/accounts";
import { openSecondaryDrawer, updateMessage } from "../../redux/commons";
import { StyledMessageBox } from "../../globalComponents/components";
import { CustomTabPanel } from "../../globalComponents/tabset";
import { DataGrid, useGridApiRef } from "@mui/x-data-grid";

export default function SalaryComponents() {
  const theme = useTheme();
  const [value, setValue] = useState(0);
  const [selected_component, setSelectedComponent] = useState(null);
  const dispatch = useDispatch();
  const handleAdd = () => {
    setValue(1);
  };
  const handleComponentClick = (component) => {
    setSelectedComponent(component);
    setValue(2);
  };
  const handleBack = () => setValue(0);
  const { isLoading, isSuccess, data, isError, error } =
    useGetSalaryComponentsQuery(null, {
      refetchOnFocus: true,
      refetchOnMountOrArgChange: true,
    });

  if (isLoading) {
    return <StyledMessageBox text={"Loading ..."} />;
  } else if (isError) {
    return <StyledMessageBox text={"Error loading resources"} />;
  } else if (isSuccess) {
    return (
      <Grow in={true}>
        <Box>
          <CustomTabPanel value={value} index={0}>
            <Stack rowGap={2} p={3}>
              <Box
                display={"flex"}
                justifyContent={"space-between"}
                alignItems={"center"}
              >
                <Typography
                  variant="subtitle1"
                  fontWeight={"bold"}
                  color={"primary"}
                >
                  Salary Components
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<Add />}
                  onClick={handleAdd}
                >
                  Salary Component
                </Button>
              </Box>
              <Divider />
              <Stack>
                {Boolean(data.length) ? (
                  <Grid container spacing={1}>
                    {data.map((s_component) => (
                      <Grid item xs={4} key={s_component.id}>
                        <CardActionArea
                          style={{ height: "100%" }}
                          onClick={() => handleComponentClick(s_component)}
                        >
                          <Card
                            style={{
                              height: "100%",
                              backgroundColor: theme.palette.secondary.main,
                            }}
                          >
                            <CardContent>
                              <Typography fontWeight={"bold"}>
                                {s_component.component_title}
                              </Typography>
                              <Typography variant={"body2"}>
                                {s_component.description}
                              </Typography>
                            </CardContent>
                          </Card>
                        </CardActionArea>
                      </Grid>
                    ))}
                  </Grid>
                ) : (
                  <StyledMessageBox text={"No components"} />
                )}
              </Stack>
              <Stack rowGap={2}>
                <Box
                  display={"flex"}
                  justifyContent={"space-between"}
                  alignItems={"center"}
                >
                  <Typography
                    variant="subtitle1"
                    fontWeight={"bold"}
                    color={"primary"}
                  >
                    Basic salary allocation
                  </Typography>
                </Box>
                <Divider />
                <Departments />
              </Stack>
            </Stack>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <CreateSalaryComponent goBack={handleBack} />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={2}>
            {selected_component && (
              <ComponentView
                goBack={handleBack}
                component={selected_component}
              />
            )}
          </CustomTabPanel>
        </Box>
      </Grow>
    );
  }
}

export function CreateSalaryComponent({ goBack }) {
  const theme = useTheme();
  const apiRef = useGridApiRef();
  const dispatch = useDispatch();
  const [addSalaryComponent, { isLoading, isError, isSuccess, error }] =
    useAddSalaryComponentMutation();
  const people = useGetPeopleQuery();
  const [open, setOpen] = useState(false);
  const [is_active, setIsActive] = useState(false);
  const [is_taxable, setIsTaxable] = useState(false);
  const [apply_before_lop, setApplyBeforeLop] = useState(false);
  const [show_on_payslip, setShowOnPayslip] = useState(false);
  const [is_one_time, setOneTime] = useState(false);

  const initialValues = {
    component_title: "",
    name_on_payslip: "",
    description: "",
    amount: "",
  };
  const onSubmit = (values, helpers) => {
    const selected_rows = Array.from(apiRef.current.getSelectedRows().values());
    const user_ids = selected_rows.map((user) => user.id);
    const s_comp = {
      component: {
        component_title: values.component_title,
        description: values.description,
        subscribers: user_ids,
      },
      version: {
        is_active,
        is_taxable,
        apply_before_lop,
        show_on_payslip,
        is_one_time,
        amount: values.amount,
      },
    };
    // console.log(s_comp)
    addSalaryComponent(s_comp)
      .unwrap()
      .then(
        () => {
          dispatch(
            updateMessage({
              severity: "success",
              message: "Salary component creation success",
            })
          );
          goBack();
        },
        () =>
          dispatch(
            updateMessage({
              severity: "error",
              message: "Salary component creation failed",
            })
          )
      );
  };

  const validationSchema = Yup.object({
    component_title: Yup.string().required("* required"),
    description: Yup.string(),
    name_on_payslip: Yup.string().required("* required"),
    amount: Yup.string().required("* required"),
  });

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

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      <Form>
        <Stack rowGap={2} px={1}>
          <Box display={"flex"} columnGap={2} alignItems={"center"}>
            <IconButton onClick={() => goBack()}>
              <ArrowBack />
            </IconButton>
            <Typography variant="subtitle1" color="primary" fontWeight={"bold"}>
              Salary component
            </Typography>
          </Box>
          <Divider />
          <Grid container spacing={1}>
            <Grid item xs={6}>
              {" "}
              <Field name="component_title">
                {({ field, meta }) => (
                  <TextField
                    fullWidth
                    label="Component title"
                    placeholder="e.g Basic salary, House alowance"
                    {...field}
                    helperText={meta.touched && meta.error}
                    error={meta.touched && meta.error}
                  />
                )}
              </Field>
            </Grid>
            <Grid item xs={6}>
              {" "}
              <Field name="description">
                {({ field, meta }) => (
                  <TextField
                    fullWidth
                    label="Description"
                    {...field}
                    helperText={meta.touched && meta.error}
                    error={meta.touched && meta.error}
                  />
                )}
              </Field>
            </Grid>
            <Grid item xs={6}>
              <Field name="name_on_payslip">
                {({ field, meta }) => (
                  <TextField
                    fullWidth
                    label="Name on payslip"
                    {...field}
                    helperText={meta.touched && meta.error}
                    error={meta.touched && meta.error}
                  />
                )}
              </Field>
            </Grid>
          </Grid>

          <Grid container spacing={1}>
            <Grid item xs={6}>
              <Field name="amount">
                {({ field, meta }) => (
                  <TextField
                    fullWidth
                    label="Amount"
                    {...field}
                    placeholder="Amount or percent of basic e.g 50 or 50%"
                    helperText={meta.touched && meta.error}
                    error={meta.touched && meta.error}
                  />
                )}
              </Field>
            </Grid>
          </Grid>

          <RadioGroup row>
            <FormControlLabel
              label="Active"
              onClick={() => setIsActive(!is_active)}
              control={<Radio size="small" checked={is_active} />}
            />
            <FormControlLabel
              label="Taxable"
              onClick={() => setIsTaxable(!is_taxable)}
              control={<Radio size="small" checked={is_taxable} />}
            />
            <FormControlLabel
              label="Apply before LOP"
              onClick={() => setApplyBeforeLop(!apply_before_lop)}
              control={<Radio size="small" checked={apply_before_lop} />}
            />
            <FormControlLabel
              label="Show on payslip"
              onClick={() => setShowOnPayslip(!show_on_payslip)}
              control={<Radio size="small" checked={show_on_payslip} />}
            />
            <FormControlLabel
              label="One time"
              onClick={() => setOneTime(!is_one_time)}
              control={<Radio size="small" checked={is_one_time} />}
            />
          </RadioGroup>
          <Divider variant="middle" />
          <ListItemButton onClick={() => setOpen(!open)}>
            <ListItemText
              primary="Component subscribers"
              primaryTypographyProps={{
                fontWeight: "bold",
                color: theme.palette.text.secondary,
              }}
            />
            <ListItemIcon>
              {open ? <ArrowDropUp /> : <ArrowDropDown />}
            </ListItemIcon>
          </ListItemButton>
          <Collapse in={open}>
            <DataGrid
              disableColumnFilter
              disableColumnSorting
              disableColumnMenu
              checkboxSelection
              apiRef={apiRef}
              getRowId={(row) => row.id}
              hideFooter
              loading={people.isLoading}
              rows={people.data}
              columns={_cols}
              slotProps={{
                loadingOverlay: {
                  variant: "skeleton",
                  noRowsVariant: "skeleton",
                },
              }}
            />
          </Collapse>

          <Box display={"flex"} justifyContent={"space-between"} px={2}>
            <Button variant="contained" color="error" onClick={() => goBack()}>
              Cancel
            </Button>
            <LoadingButton
              type="submit"
              loading={isLoading}
              variant="contained"
            >
              Save
            </LoadingButton>
          </Box>
        </Stack>
      </Form>
    </Formik>
  );
}

function ComponentView({ component, goBack }) {
  const { isLoading, isSuccess, isError, data } = useGetSalaryComponentsQuery(
    component.id
  );
  const apiRef = useGridApiRef();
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

  console.log(data);

  if (isLoading) {
    return <StyledMessageBox text={"Loading ..."} />;
  } else if (isError) {
    return <StyledMessageBox text={"Error loading resources"} />;
  } else if (isSuccess) {
    return (
      <Stack rowGap={1} p={1}>
        <Box display={"flex"} columnGap={2} alignItems={"center"}>
          <IconButton onClick={() => goBack()}>
            <ArrowBack />
          </IconButton>
          <Typography fontWeight={"bold"} color="primary">
            {data.component_title}
          </Typography>
        </Box>
        <Divider />
        <Typography fontWeight={"bold"} color={"textSecondary"}>
          Amount {data.active_version?.amount}
        </Typography>
        <Grid container spacing={1}>
          <Grid item xs={3}>
            <Option
              item={{
                title: "Active",
                key: "is_active",
                value: data.active_version?.is_active,
              }}
              component_id={data.active_version?.id}
            />
          </Grid>
          <Grid item xs={3}>
            <Option
              item={{
                title: "Taxable",
                key: "is_taxable",
                value: data.active_version?.is_taxable,
              }}
              component_id={data.active_version?.id}
            />
          </Grid>
          <Grid item xs={3}>
            <Option
              item={{
                title: "Apply before LOP",
                key: "apply_before_lop",
                value: data.active_version?.apply_before_lop,
              }}
              component_id={data.active_version?.id}
            />
          </Grid>
          <Grid item xs={3}>
            <Option
              item={{
                title: "Show on payslip",
                key: "show_on_payslip",
                value: data.active_version?.show_on_payslip,
              }}
              component_id={data.active_version?.id}
            />
          </Grid>
          <Grid item xs={3}>
            <Option
              item={{
                title: "One time",
                key: "is_one_time",
                value: data.active_version?.is_one_time,
              }}
              component_id={data.active_version?.id}
            />
          </Grid>
        </Grid>
        <Box>
          <Typography variant={"body2"} fontWeight={"bold"} color={"primary"}>
            Subscribers
          </Typography>
        </Box>
        {Boolean(data.component_subscribers.length) ? (
          <DataGrid
            disableColumnFilter
            disableColumnSorting
            disableColumnMenu
            apiRef={apiRef}
            loading={isLoading}
            getRowId={(row) => row.id}
            hideFooter
            rows={data.component_subscribers}
            columns={_cols}
            slotProps={{
              loadingOverlay: {
                variant: "skeleton",
                noRowsVariant: "skeleton",
              },
            }}
          />
        ) : (
          <StyledMessageBox text={"No subscribers"} />
        )}
      </Stack>
    );
  }
}

const Departments = () => {
  const theme = useTheme();
  const [value, setValue] = useState(0);
  const [department, setDepartment] = useState(null);
  const { isLoading, isSuccess, isError, data, error } =
    useGetPayrollDepartmentsQuery(undefined, {
      refetchOnFocus: true,
      refetchOnMountOrArgChange: true,
    });

  const handleDeptClick = (dept) => {
    setDepartment(dept);
    setValue(1);
  };

  const handleBack = () => setValue(0);

  console.log(data);
  if (isLoading) {
    return <StyledMessageBox text={"Loading..."} />;
  } else if (isError) {
    return <StyledMessageBox text={"Error loading resources"} />;
  } else if (isSuccess) {
    return (
      <Stack>
        <CustomTabPanel value={value} index={0}>
          <Slide direction="right" in={true}>
            {Boolean(data.length) ? (
              <Grid container spacing={1}>
                {data.map((department) => (
                  <Grid item xs={4} key={department.id}>
                    <CardActionArea
                      style={{ height: "100%" }}
                      onClick={() => {
                        handleDeptClick(department);
                      }}
                    >
                      <Card
                        style={{
                          height: "100%",
                          backgroundColor: theme.palette.primary.main,
                        }}
                      >
                        <CardContent>
                          <Typography fontWeight={"bold"} color={"secondary"}>
                            {department.department_title}
                          </Typography>
                          <Typography variant={"body2"} color={"secondary"}>
                            Department
                          </Typography>
                        </CardContent>
                      </Card>
                    </CardActionArea>
                  </Grid>
                ))}
              </Grid>
            ) : (
              <StyledMessageBox text={"Departments will appear here"} />
            )}
          </Slide>
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          {Boolean(department) && (
            <DesignationView department={department} goBack={handleBack} />
          )}
        </CustomTabPanel>
      </Stack>
    );
  }
};

function DesignationView({ department, goBack }) {
  const { designations } = department;
  return (
    <Slide direction="left" in={true}>
      <Stack rowGap={1}>
        <Box display={"flex"} columnGap={2} alignItems={"center"}>
          <IconButton size="small" onClick={() => goBack()}>
            <ArrowBack />
          </IconButton>
          <Typography fontWeight={"bold"} color={"textSecondary"}>
            {department.department_title}
          </Typography>
        </Box>
        <Grid container spacing={1}>
          {designations.map((designation) => {
            return (
              <Grid item xs={6} key={designation.id}>
                <EditableDesignation designation={designation} />
              </Grid>
            );
          })}
        </Grid>
      </Stack>
    </Slide>
  );
}

const EditableDesignation = ({ designation }) => {
  const dispatch = useDispatch();
  const [updatDesig, req] = useUpdatePayrollDesignationsMutation();
  const onSubmit = (values, helpers) => {
    updatDesig({ id: designation.id, body: values })
      .unwrap()
      .then(
        () =>
          dispatch(
            updateMessage({
              severity: "success",
              message: "Basic salary update successful",
            })
          ),
        () =>
          dispatch(
            updateMessage({
              severity: "error",
              message: "Basic salary update failed",
            })
          )
      );
  };
  return (
    <Formik
      initialValues={{ basic_salary: "" || designation.basic_salary }}
      validationSchema={Yup.object({
        basic_salary: Yup.string().required("required"),
      })}
      onSubmit={onSubmit}
      enableReinitialize={true}
    >
      <Form>
        <Card>
          <CardContent>
            <Stack rowGap={2}>
              <Typography>{designation.designation_title}</Typography>
              <Box display={"flex"} columnGap={2} alignItems={"center"}>
                <Field name="basic_salary">
                  {({ field, meta }) => (
                    <TextField
                      label="Basic Salary"
                      {...field}
                      error={meta.touched && meta.error}
                      helperText={meta.touched && meta.error}
                    />
                  )}
                </Field>
                <LoadingButton
                  variant="contained"
                  type={"submit"}
                  loading={req.isLoading}
                >
                  Update
                </LoadingButton>
              </Box>
            </Stack>
          </CardContent>
        </Card>
      </Form>
    </Formik>
  );
};

const Option = ({ item, component_id }) => {
  const dispatch = useDispatch();
  const [updateComponentVersion, { isLoading }] =
    useUpdateSalaryComponentVersionMutation();

  const handleUpdate = async () => {
    const toggled_value = !item.value;
    const dict = { body: { [item.key]: toggled_value }, id: component_id };

    await updateComponentVersion(dict)
      .unwrap()
      .then(
        () =>
          dispatch(
            updateMessage({
              severity: "success",
              message: "Salary component update success!",
            })
          ),
        () =>
          dispatch(
            updateMessage({
              severity: "error",
              message: "Salary component update failed!",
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
