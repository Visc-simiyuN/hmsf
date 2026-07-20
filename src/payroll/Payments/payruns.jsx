import {
  Divider,
  Stack,
  Box,
  Button,
  Grid,
  Typography,
  ListItemButton,
  ListItemText,
  Skeleton,
  TextField,
  Slide,
  Grow,
  IconButton,
  Tooltip,
  Avatar,
} from "@mui/material";
import {
  useAddPayrunMutation,
  useGetPayrunsQuery,
} from "../../redux/api/datafetch";
import dayjs from "dayjs";
import { StyledMessageBox } from "../../globalComponents/components";
import { Field, Form, Formik, setIn } from "formik";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { LoadingButton } from "@mui/lab";
import * as Yup from "yup";
import { updateMessage } from "../../redux/commons";
import { CustomTabPanel } from "../../globalComponents/tabset";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import {
  ArrowBack,
  CheckCircle,
  DeleteForever,
  Visibility,
} from "@mui/icons-material";
import { DataGrid } from "@mui/x-data-grid";

// create payrun, history payrolls
// payrun=> process pay for the month of {} with settings already in place shown
// show the payrun before implementation
// show for all employees, some employees,
// cols->name, paid days, gross, deductions, taxes, benefits, reembursements, net,
// apply other deductions e.g one time deductions
// view computed pay runs

export default function Payrun() {
  const [value, setValue] = useState(0);
  const [selectedPayrun, setSelectedPayrun] = useState(null);
  const { isLoading, isSuccess, data, isError, error } = useGetPayrunsQuery(
    undefined,
    { refetchOnFocus: true, refetchOnMountOrArgChange: true }
  );
  console.log(data);
  const handleBack = () => setValue(0);
  const handlePayrunClick = (prun) => {
    setSelectedPayrun(prun);
    setValue(2);
  };

  if (isLoading) {
    return <StyledMessageBox text={"Loading ..."} />;
  } else if (isError) {
    return <StyledMessageBox text={"Error loading resources"} />;
  } else if (isSuccess) {
    return (
      <Stack rowGap={1} p={1} mt={2}>
        <Box display={"flex"} justifyContent={"space-between"} mx={1}>
          <Typography color={"primary"} fontWeight={"bold"}>
            Payrun
          </Typography>
          <Button variant="contained" onClick={() => setValue(1)}>
            Create payrun
          </Button>
        </Box>
        <Divider />
        <CustomTabPanel value={value} index={0}>
          <Grow in={true}>
            <Stack rowGap={1}>
              {Boolean(data.length) ? (
                <Stack>
                  {data.map((prun) => (
                    <Grid container spacing={1}>
                      <Grid item xs={6}>
                        <ListItemButton onClick={() => handlePayrunClick(prun)}>
                          <ListItemText
                            primary={`${prun.payrun_title} ${dayjs(
                              prun.date_from,
                              "YYYY-MM-DD"
                            ).format("DD MMM YYYY")} to ${dayjs(
                              prun.date_to,
                              "YYYY-MM-DD"
                            ).format("DD MMM YYYY")}`}
                            secondary={`Created : ${dayjs(
                              prun.date_created,
                              "YYYY-MM-DDTHH:mm:ssZ"
                            ).format("DD MMM YYYY")} at ${dayjs(
                              prun.date_created,
                              "YYYY-MM-DDTHH:mm:ssZ"
                            ).format("HH:mm:ss")}`}
                          />
                        </ListItemButton>
                      </Grid>
                      <Grid
                        item
                        xs={2}
                        display={"flex"}
                        justifyContent={"center"}
                        alignItems={"center"}
                      >
                        <Tooltip title="view">
                          <IconButton color="primary">
                            <Visibility />
                          </IconButton>
                        </Tooltip>
                      </Grid>
                      <Grid
                        item
                        xs={2}
                        display={"flex"}
                        justifyContent={"center"}
                        alignItems={"center"}
                      >
                        <Tooltip title="approve">
                          <IconButton color="primary">
                            <CheckCircle fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Grid>
                      <Grid
                        item
                        xs={2}
                        display={"flex"}
                        justifyContent={"center"}
                        alignItems={"center"}
                      >
                        <Tooltip title="delete">
                          <IconButton color="error">
                            <DeleteForever fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Grid>
                    </Grid>
                  ))}
                </Stack>
              ) : (
                <StyledMessageBox text={"Your payruns will appear here"} />
              )}
            </Stack>
          </Grow>
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          <CreatePayrun goBack={handleBack} />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={2}>
          {selectedPayrun && (
            <PayrunView goBack={handleBack} payrun={selectedPayrun} />
          )}
        </CustomTabPanel>
      </Stack>
    );
  }
}

const CreatePayrun = ({ goBack }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(true);
  const { current_user } = useSelector((state) => state.commons);
  const [addPayrun, req] = useAddPayrunMutation();
  const [date_from, setFromDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [date_to, setToDate] = useState(
    dayjs().add(1, "day").format("YYYY-MM-DD")
  );
  const initial_values = {
    payrun_title: "",
    description: "",
  };

  const validationSchema = Yup.object({
    payrun_title: Yup.string().required("required"),
    description: Yup.string(),
  });

  const onSubmit = (values, helpers) => {
    const payrun = { ...values, date_from, date_to, user: current_user.id };
    addPayrun(payrun)
      .unwrap()
      .then(
        () =>
          dispatch(
            updateMessage({
              severity: "success",
              message: "Payroll creation success",
            })
          ),
        () =>
          dispatch(
            updateMessage({
              severity: "error",
              message: "Payroll creation failed",
            })
          )
      );
  };
  return (
    <Formik
      initialValues={initial_values}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      <Form>
        <Slide direction="left" in={open} exit={true}>
          <Stack rowGap={1}>
            <Field name="payrun_title">
              {({ field, meta }) => (
                <TextField
                  variant="outlined"
                  label="Title"
                  {...field}
                  error={meta.touched && meta.error}
                  helperText={meta.touched && meta.error}
                />
              )}
            </Field>
            <Field name="description">
              {({ field, meta }) => (
                <TextField
                  variant="outlined"
                  label="Description"
                  {...field}
                  error={meta.touched && meta.error}
                  helperText={meta.touched && meta.error}
                />
              )}
            </Field>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <Grid container spacing={1}>
                <Grid item xs={6}>
                  <DatePicker
                    format="DD MMM YYYY"
                    label="From"
                    value={dayjs(date_from, "YYYY-MM-DD")}
                    onChange={(val) => {
                      setFromDate(val.format("YYYY-MM-DD"));
                    }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <DatePicker
                    format="DD MMM YYYY"
                    onChange={(val) => {
                      setToDate(val.format("YYYY-MM-DD"));
                    }}
                    label="To"
                    value={dayjs(date_to, "YYYY-MM-DD")}
                  />
                </Grid>
              </Grid>
            </LocalizationProvider>

            <Box display={"flex"} justifyContent={"space-between"} mx={1}>
              <Button
                color="error"
                variant="contained"
                onClick={() => {
                  setOpen(false);
                  goBack();
                }}
              >
                Cancel
              </Button>
              <LoadingButton
                type="submit"
                variant="contained"
                loading={req.isLoading}
              >
                Submit
              </LoadingButton>
            </Box>
          </Stack>
        </Slide>
      </Form>
    </Formik>
  );
};

function PayrunView({ payrun, goBack }) {
  const data = payrun.payrun_details;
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
      field: "department",
      headerName: "Department",
      flex: 1,
      valueFormatter: (value, row) => value?.department_title,
    },
    {
      field: "designation",
      headerName: "Designation",
      flex: 1,
      valueFormatter: (value, row) => value?.designation_title,
    },
    {
      field: "basic_salary",
      headerName: "Basic",
      flex: 1,
    },
    {
      field: "allowances",
      headerName: "Allowances",
      flex: 1,
    },
    {
      field: "gross",
      headerName: "Gross",
      flex: 1,
      valueGetter: (value, row) =>
        parseInt(row.basic_salary) + parseInt(row.allowances),
    },
    {
      field: "total_taxes",
      headerName: "Tax",
      flex: 1,
    },
    {
      field: "total_statutory",
      headerName: "Statutory",
      flex: 1,
    },
    {
      field: "deductions",
      headerName: "Other",
      flex: 1,
    },
    {
      field: "total_loans",
      headerName: "Loans",
      flex: 1,
    },
    {
      field: "total_bills",
      headerName: "Bills",
      flex: 1,
    },
    {
      field: "net_salary",
      headerName: "Net",
      flex: 1,
      valueGetter: (value, row) =>
        Math.round(
          Number(row.basic_salary) +
            Number(row.allowances) -
            Number(row.total_taxes) -
            Number(row.total_statutory) -
            Number(row.deductions) -
            Number(row.total_loans) -
            Number(row.total_bills)
        ),
    },
  ];

  return (
    <Stack>
      <Box display={"flex"} columnGap={2}>
        <IconButton size="small" onClick={() => goBack()}>
          <ArrowBack />
        </IconButton>
      </Box>
      {data && Boolean(data?.length) ? (
        <DataGrid
          disableColumnFilter
          disableColumnSorting
          disableColumnMenu
          hideFooter
          rows={data}
          columns={cols}
          onRowClick={({ row }) => {}}
          slotProps={{
            loadingOverlay: {
              variant: "skeleton",
              noRowsVariant: "skeleton",
            },
          }}
        />
      ) : (
        <StyledMessageBox text={"No data for this payrun"} />
      )}
    </Stack>
  );
}
