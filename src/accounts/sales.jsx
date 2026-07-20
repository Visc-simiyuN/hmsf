import {
  Add,
  AddCircle,
  ArrowBack,
  ArrowDropDown,
  ArrowDropUp,
  ArrowRightOutlined,
  Cancel,
  CloudDownload,
  CloudUpload,
  DeleteOutline,
  Edit,
  MoreHoriz,
  MoreVert,
  Print,
  Receipt,
  ReceiptLongOutlined,
  RemoveCircle,
  Search,
  Share,
} from "@mui/icons-material";
import {
  Alert,
  Autocomplete,
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Checkbox,
  Chip,
  ClickAwayListener,
  Divider,
  FormControl,
  FormControlLabel,
  Grid,
  Grow,
  IconButton,
  Input,
  InputAdornment,
  InputLabel,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  MenuItem,
  Paper,
  Popover,
  Select,
  Slide,
  Stack,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableFooter,
  TableHead,
  TablePagination,
  TableRow,
  Tabs,
  TextareaAutosize,
  TextField,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import { useContext, useEffect, useState } from "react";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { Formik, Form, Field, FieldArray } from "formik";
import { DataGrid } from "@mui/x-data-grid";
import { StyledBox, StyledDrawer } from "./components";
import { format, setDate } from "date-fns";
import CommonHeaders from "./headers";
import dayjs from "dayjs";
import { openSecondaryDrawer, updateMessage } from "../redux/commons";
import { useDispatch, useSelector } from "react-redux";
import {
  addQuote,
  addSale,
  addTransaction,
  updateCurrentInvoice,
  updatePurchaseDrawer,
  updateSaleTabNumber,
} from "../redux/accounts";
import { VisuallyHiddenInput } from "../globalComponents/fileupload";
import { RightDrawer } from "../globalComponents/rightdrawer";
import { a11yProps, CustomTabPanel } from "../globalComponents/tabset";
import { StyledModal } from "../hotel/components";
import Orders from "../hotel/Administrator/orders";
import Foodlist from "../hotel/foodlist";
import Cartview from "../hotel/cart";
import {
  useAddCustomerMutation,
  useAddInvoiceMutation,
  useGetAccountsQuery,
  useGetCustomersQuery,
  useGetIncomeTransactionDescriptionQuery,
  useGetInvoicesQuery,
  useGetItemsQuery,
  useGetProductsQuery,
  useGetTransactionsQuery,
  useGetPeopleQuery,
  useGetQuotesQuery,
  useGetSalesOrdersQuery,
  useGetSalesQuery,
  useGetVendorsQuery,
  useGetPaymentModesQuery,
  useGetSalesOrderPaymentsQuery,
  useAddTransactionMutation,
  useGetSalesOrderItemsQuery,
  useGetOtherIncomeQuery,
  useAddQuoteMutation,
} from "../redux/api/datafetch";
import SalesOrders from "./orders";
import { LoadingButton } from "@mui/lab";
import { useNavigate } from "react-router";
import * as Yup from "yup";
import { grey } from "@mui/material/colors";

export default function Sales(props) {
  const dispatch = useDispatch();
  const value = useSelector((state) => state.accounts.sale_tab_number);
  return (
    <Stack p={0.5} width={"100%"} rowGap={1}>
      <RightDrawer />
      <Tabs
        value={value}
        onChange={(event, newValue) => {
          dispatch(updateSaleTabNumber(newValue));
        }}
      >
        <Tab label="Sales" {...a11yProps(0)} />
        <Tab label="Quotes" {...a11yProps(1)} />
        <Tab label="Orders" {...a11yProps(2)} />
        <Tab label="Invoice" {...a11yProps(3)} />
        <Tab label="Other Income" {...a11yProps(4)} />
        <Tab label="Payments received" {...a11yProps(5)} />
      </Tabs>
      <Divider />
      <CustomTabPanel value={value} index={0}>
        <MainSales />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Quotes />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <SalesOrders />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        <Invoice />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={4}>
        <OtherIncome />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={5}>
        <ReceivedPayments />
      </CustomTabPanel>
    </Stack>
  );
}

const ReceivedPayments = () => {
  const [value, setValue] = useState(0);
  const [row, setRow] = useState(null);
  const { rtk_params } = useSelector((state) => state.commons);
  const { isLoading, data, isError } = useGetTransactionsQuery(undefined, {
    rtk_params,
  });
  const dispatch = useDispatch();
  const cols = [
    {
      field: "date",
      headerName: "Date",
      flex: 0.75,
      valueFormatter: (value) =>
        dayjs(value, "YYYY-MM-DD").format("DD MMM YYYY"),
    },
    {
      field: "time",
      headerName: "Time",
      flex: 0.5,
      valueFormatter: (value) => dayjs(value, "HH:mm:ss").format("HH:mm:ss"),
    },
    {
      field: "payment_ref",
      headerName: "Ref",
      flex: 0.5,
      valueFormatter: (value) => value.toUpperCase(),
    },
    {
      field: "sale",
      headerName: "Sale #",
      flex: 0.5,
      valueGetter: (value) => value.sale_ref.toUpperCase(),
    },
    {
      field: "invoice",
      headerName: "Invoice #",
      valueFormatter: (value) => value?.invoice_ref.toUpperCase(),
      flex: 0.5,
    },
    {
      field: "user",
      headerName: "User",
      valueFormatter: (value) =>
        value ? `${value?.first_name} ${value?.last_name}` : "",
      flex: 1,
    },
    {
      field: "payment_mode",
      headerName: "Mode",
      flex: 0.5,
      valueFormatter: (value) => value.payment_mode,
    },
    { field: "amount", headerName: "Amount", flex: 0.5 },
  ];

  const handleRowClick = (row) => {
    // dispatch(updatePurchaseDrawer("sale"));
    // dispatch(openSecondaryDrawer(true));
    setRow(row);
    setValue(1);
  };

  const goBack = () => setValue(0);
  return (
    <Grow in={true}>
      <Stack rowGap={1}>
        <CustomTabPanel value={value} index={0}>
          <Stack width={"100%"} rowGap={1}>
            <Box
              display={"flex"}
              justifyContent={"space-between"}
              alignItems={"center"}
            >
              <Box display={"flex"} alignItems={"center"} columnGap={2}>
                <Formik>
                  <Form>
                    <Field component={TextField} label="Search" />
                  </Form>
                </Formik>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker label="Search by date" format="DD MMM YYYY" />
                </LocalizationProvider>
              </Box>
            </Box>
            <Divider />
            <DataGrid
              columns={cols}
              rows={data}
              loading={isLoading}
              hideFooterPagination
              hideFooterSelectedRowCount
              onRowClick={({ row }) => {
                handleRowClick(row);
              }}
              slotProps={{
                loadingOverlay: {
                  variant: "skeleton",
                  noRowsVariant: "skeleton",
                },
              }}
            />
          </Stack>
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          <PaymentReceivedView back={goBack} payment={row} />
        </CustomTabPanel>
      </Stack>
    </Grow>
  );
};

const Invoice = () => {
  const [value, setValue] = useState(0);
  const [val, setVal] = useState(0);
  const { isLoading, data, isError } = useGetInvoicesQuery(undefined, {
    refetchOnMountOrArgChange: true,
    pollingInterval: 20000,
    skipPollingIfUnfocused: true,
  });
  const dispatch = useDispatch();

  const cols = [
    {
      field: "date",
      headerName: "Date",
      flex: 1,
      valueGetter: (value) => dayjs(value, "YYYY-MM-DD").format("DD MMM YYYY"),
    },
    {
      field: "invoice_ref",
      headerName: "Invoice Ref",
      flex: 1,
      valueFormatter: (value) => value?.toUpperCase(),
    },
    {
      field: "user",
      headerName: "Customer",
      valueGetter: (value, row) => {
        return `${value.first_name}  ${value.last_name}`;
      },
      flex: 2,
    },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
    },
    {
      field: "order",
      headerName: "Order Ref",
      valueGetter: (value) => value?.order_ref.toUpperCase(),

      flex: 1,
    },
    {
      field: "due_date",
      headerName: "Due",
      flex: 1,
      valueGetter: (value) => {
        return Boolean(value)
          ? dayjs(value, "YYYY-MM-DD").format("DD MMM YYYY")
          : "On receipt";
      },
    },
    {
      field: "overdue",
      headerName: "Overdue",
      flex: 1,
      valueGetter: (value, row) =>
        dayjs().isAfter(dayjs(row?.due_date, "YYYY-MM-DD"))
          ? "Overdue"
          : "Safe",
    },
  ];

  const handleNewInvoice = () => {
    // dispatch(updatePurchaseDrawer("invoice"));
    // dispatch(openSecondaryDrawer(true));
    setVal(1);
  };

  const goBack = () => setVal(0);

  return (
    <Stack rowGap={1}>
      <CustomTabPanel value={val} index={0}>
        <Stack rowGap={1}>
          <Box
            display={"flex"}
            justifyContent={"space-between"}
            alignItems={"center"}
          >
            <Box display={"flex"} alignItems={"center"} columnGap={2}>
              <Formik initialValues={{ search: "" }}>
                <Form>
                  <Field
                    component={TextField}
                    name="search"
                    label="Search Invoice"
                  />
                </Form>
              </Formik>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker label="Search by date" format="DD MMM YYYY" />
              </LocalizationProvider>
            </Box>
            <Button
              variant="contained"
              onClick={handleNewInvoice}
              startIcon={<Add />}
            >
              invoice
            </Button>
          </Box>
          <Box display={"flex"} alignItems={"center"} columnGap={2}>
            <Tabs
              value={value}
              onChange={(event, newValue) => {
                setValue(newValue);
              }}
            >
              <Tab label="All" {...a11yProps(0)} />
              <Tab label="Draft" {...a11yProps(1)} />
              <Tab label="Awaiting approval" {...a11yProps(2)} />
              <Tab label="Paid" {...a11yProps(3)} />
              <Tab label="Recurring" {...a11yProps(4)} />
            </Tabs>
          </Box>
          <Divider />
          <DataGrid
            columns={cols}
            rows={data}
            loading={isLoading}
            slotProps={{
              loadingOverlay: {
                variant: "skeleton",
                noRowsVariant: "skeleton",
              },
            }}
            onRowClick={({ row }) => {
              dispatch(updateCurrentInvoice(row));
              dispatch(updatePurchaseDrawer("invoice_view"));
              dispatch(openSecondaryDrawer(true));
            }}
          />
        </Stack>
      </CustomTabPanel>
      <CustomTabPanel value={val} index={1}>
        <NewInvoice back={goBack} />
      </CustomTabPanel>
    </Stack>
  );
};

export const NewInvoice = ({ back }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isRecurrent, setIsreccurent] = useState(false);
  const [openCustomer, setOpenCustomer] = useState(false);
  const [onReceipt, setOnreceipt] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [order, setOrder] = useState(null);
  const [date, setDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [issue_date, setIssueDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [addInvoice, res] = useAddInvoiceMutation();

  const { isSuccess, isLoading, isError, data, error } = useGetSalesOrdersQuery(
    undefined,
    {
      refetchOnFocus: true,
      skipPollingIfUnfocused: true,
      pollingInterval: 60000,
    }
  );
  const clean_data = isSuccess
    ? data.filter((order) => order.payment_status !== "Complete")
    : [];

  const customer_req = useGetCustomersQuery(undefined, {
    refetchOnFocus: true,
    skipPollingIfUnfocused: true,
    pollingInterval: 60000,
  });

  const handleSave = () => {
    const invoice = {
      user: selectedCustomer.id,
      order: order.id,
      due_date: date,
      recurring: isRecurrent,
      due_on_receipt: onReceipt,
    };

    addInvoice(invoice)
      .unwrap()
      .then(
        () => {
          dispatch(
            updateMessage({
              severity: "success",
              message: "Invoice created successfully!",
            })
          );
        },
        () => {
          dispatch(
            updateMessage({
              severity: "error",
              message: "Invoice creation failed!",
            })
          );
        }
      )
      .catch((error) => {
        () => {
          dispatch(
            updateMessage({
              severity: "error",
              message: "Invoice creation failed!",
            })
          );
          console.log("Network error");
        };
      });
  };

  const handleCreateOrder = () => {
    dispatch(openSecondaryDrawer(false));
    navigate("/hotel/home");
  };

  return (
    <Grow in={true}>
      <Stack px={2}>
        <Stack rowGap={1}>
          <Box
            display={"flex"}
            justifyContent={"start"}
            alignItems={"center"}
            columnGap={2}
          >
            <IconButton onClick={() => back()}>
              <ArrowBack />
            </IconButton>
            <Typography color={"primary"} fontWeight={"bold"}>
              Create Invoice
            </Typography>
          </Box>
          <Divider />
          <Box display={"flex"} columnGap={2} alignItems={"center"}>
            <Autocomplete
              fullWidth
              disabled={customer_req.isLoading}
              disablePortal
              value={selectedCustomer}
              options={customer_req.isSuccess ? customer_req.currentData : []}
              onChange={(evnt, value) => {
                setSelectedCustomer(value);
              }}
              getOptionLabel={(customer) => {
                return `${customer.first_name} ${customer.last_name}`;
              }}
              getOptionKey={(option) => option.id}
              renderInput={(params) => (
                <TextField
                  {...params}
                  fullWidth
                  placeholder="Select customer"
                  label="Customer"
                />
              )}
            />
            <Tooltip title="new customer">
              <IconButton size="small" onClick={() => setOpenCustomer(true)}>
                <AddCircle color="primary" />
              </IconButton>
            </Tooltip>
          </Box>

          <Box display={"flex"} columnGap={2} alignItems={"center"}>
            <Autocomplete
              fullWidth
              disablePortal
              value={order}
              disabled={isLoading}
              options={isSuccess ? clean_data : []}
              onChange={(evnt, value) => {
                setOrder(value);
              }}
              getOptionLabel={(order) => {
                return order?.order_ref?.toUpperCase();
              }}
              renderInput={(params) => (
                <TextField {...params} fullWidth label="Select order" />
              )}
            />
            <Tooltip title="new order">
              <IconButton size="small" onClick={handleCreateOrder}>
                <AddCircle color="primary" />
              </IconButton>
            </Tooltip>
          </Box>
          <Box display={"flex"} columnGap={2} alignItems={"center"}>
            <FormControlLabel
              label="Due on receipt"
              control={
                <Checkbox
                  size="small"
                  checked={onReceipt}
                  onClick={() => {
                    setOnreceipt(!onReceipt);
                  }}
                />
              }
            />
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                disablePast
                label="Issue  date"
                format="DD MMM YYYY"
                value={dayjs(issue_date, "YYYY-MM-DD")}
                onChange={(value) => setIssueDate(value.format("YYYY-MM-DD"))}
              />
              <DatePicker
                disabled={onReceipt}
                disablePast
                label="Due date"
                format="DD MMM YYYY"
                value={dayjs(date, "YYYY-MM-DD")}
                onChange={(value) => setDate(value.format("YYYY-MM-DD"))}
              />
            </LocalizationProvider>
          </Box>
          <FormControlLabel
            label="Recurring"
            control={
              <Checkbox
                size="small"
                checked={isRecurrent}
                onClick={() => setIsreccurent(!isRecurrent)}
              />
            }
          />

          <TextField
            style={{ height: "fit-content" }}
            multiline
            rows={1}
            label="Email message"
          />

          <Divider />
          <Grid container spacing={2}>
            <Grid
              item
              xs={6}
              display={"flex"}
              justifyContent={"start"}
              alignItems={"center"}
            >
              <Button variant="contained" color="primary">
                Draft
              </Button>
            </Grid>
            <Grid
              item
              xs={6}
              display={"flex"}
              justifyContent={"end"}
              alignItems={"center"}
              columnGap={2}
            >
              <LoadingButton
                loading={res.isLoading}
                variant="contained"
                onClick={handleSave}
              >
                Draft
              </LoadingButton>
              <LoadingButton
                loading={res.isLoading}
                variant="contained"
                onClick={handleSave}
              >
                Save and email
              </LoadingButton>
            </Grid>
          </Grid>
          <Box display={"flex"} justifyContent={"space-between"}></Box>
        </Stack>
      </Stack>
    </Grow>
  );
};

export const NewCustomer = () => {
  const [addCustomer, add_customer_request] = useAddCustomerMutation();

  const initialValues = {
    username: "",
    first_name: "",
    last_name: "",
    email: "",
    primary_phone: "",
    id_number: "",
  };
  const onSubmit = (values, helpers) => {
    addCustomer(values)
      .unwrap()
      .then(
        (res) => alert("Customer accounted creation success"),
        () => alert("Username already exists")
      )
      .catch((error) => alert("network error"));
  };
  const validationSchema = Yup.object({
    username: Yup.string().required("* required"),
    first_name: Yup.string().required("* required"),
    last_name: Yup.string().required("* required"),
    email: Yup.string().email("Invalid email"),
    primary_phone: Yup.string()
      .required("* required")
      .min(10, "Too short")
      .max(13, "Too long"),
    id_number: Yup.string()
      .required("* required")
      .max(8, "Invalid ID")
      .min(6, "Invalid ID"),
  });

  return (
    <Stack rowGap={1} p={2} minWidth={"50%"}>
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Typography color={"primary"} mx={"auto"}>
          New Customer
        </Typography>
      </Box>
      <Divider />

      <Formik
        initialValues={initialValues}
        onSubmit={onSubmit}
        validationSchema={validationSchema}
      >
        <Form>
          <Stack rowGap={2}>
            <Box display="flex">
              <Typography color={"primary"}>Personal info</Typography>
            </Box>
            <Field name="username">
              {({ field, meta }) => (
                <TextField
                  fullWidth
                  required
                  variant="outlined"
                  label="Username"
                  {...field}
                  helperText={meta.touchced && meta.error}
                />
              )}
            </Field>

            <Grid
              container
              spacing={1}
              columns={{ xs: 6, sm: 6, md: 9, lg: 9, xl: 9 }}
            >
              <Grid item xs={3}>
                <Field name="first_name">
                  {({ field, meta, form }) => {
                    return (
                      <TextField
                        fullWidth
                        required
                        variant="outlined"
                        label="First name"
                        {...field}
                        helperText={meta.touchced && meta.error}
                      />
                    );
                  }}
                </Field>
              </Grid>
              <Grid item xs={3}>
                <Field name="middle_name">
                  {({ field, meta }) => (
                    <TextField
                      fullWidth
                      variant="outlined"
                      label="Middle name"
                      {...field}
                      helperText={meta.touchced && meta.error}
                    />
                  )}
                </Field>
              </Grid>
              <Grid item xs={3}>
                <Field name="last_name">
                  {({ field, meta }) => (
                    <TextField
                      fullWidth
                      required
                      variant="outlined"
                      label="Last name"
                      {...field}
                      helperText={meta.touchced && meta.error}
                    />
                  )}
                </Field>
              </Grid>
            </Grid>
            <Box
              display={"flex"}
              rowGap={1}
              columnGap={2}
              flexDirection={"column"}
            >
              <Field name="primary_phone">
                {({ field, meta }) => (
                  <TextField
                    fullWidth
                    required
                    variant="outlined"
                    label="Primary phone"
                    {...field}
                    helperText={meta.touchced && meta.error}
                  />
                )}
              </Field>
              <Field name="email">
                {({ field, meta }) => (
                  <TextField
                    fullWidth
                    required
                    variant="outlined"
                    label="Email"
                    {...field}
                    helperText={meta.touchced && meta.error}
                  />
                )}
              </Field>
              <Field name="id_number">
                {({ field, meta }) => (
                  <TextField
                    fullWidth
                    required
                    variant="outlined"
                    label="ID number"
                    {...field}
                    helperText={meta.touchced && meta.error}
                  />
                )}
              </Field>
            </Box>
            <Divider />
            <Box display="flex">
              <Typography color={"primary"}>Company</Typography>
            </Box>
            <Stack display={"flex"}>
              <Grid
                container
                spacing={1}
                columns={{ xs: 8, sm: 8, md: 8, lg: 12, xl: 12 }}
              >
                <Grid item xs={4}>
                  <Field name="position_in_company">
                    {({ field, meta }) => (
                      <TextField
                        fullWidth
                        variant="outlined"
                        label="Position in company"
                        // {...field}
                        // helperText={meta.touchced && meta.error}
                      />
                    )}
                  </Field>
                </Grid>
                <Grid item xs={4}>
                  <Field name="company_name">
                    {({ field, meta }) => (
                      <TextField
                        fullWidth
                        variant="outlined"
                        label="Company name"
                        // {...field}
                        // helperText={meta.touchced && meta.error}
                      />
                    )}
                  </Field>
                </Grid>
                <Grid item xs={4}>
                  <Field name="company_contact">
                    {({ field, meta }) => (
                      <TextField
                        fullWidth
                        variant="outlined"
                        label="Company contact"
                        // {...field}
                        // helperText={meta.touchced && meta.error}
                      />
                    )}
                  </Field>
                </Grid>
                <Grid item xs={4}>
                  <Field name="company_email">
                    {({ field, meta }) => (
                      <TextField
                        fullWidth
                        variant="outlined"
                        label="Company email"
                        // {...field}
                        // helperText={meta.touchced && meta.error}
                      />
                    )}
                  </Field>
                </Grid>
                <Grid item xs={4}>
                  <Field name="company_location">
                    {({ field, meta }) => (
                      <TextField
                        fullWidth
                        variant="outlined"
                        label="Company location"
                        // {...field}
                        // helperText={meta.touchced && meta.error}
                      />
                    )}
                  </Field>
                </Grid>
              </Grid>
            </Stack>
            <Box display={"flex"} columnGap={2}>
              <TextareaAutosize
                minRows={5}
                style={{ width: "100%", font: "inherit" }}
              />
            </Box>
            <LoadingButton
              loading={add_customer_request.isLoading}
              variant="contained"
              type="submit"
            >
              Submit
            </LoadingButton>
          </Stack>
        </Form>
      </Formik>
    </Stack>
  );
};

const MainSales = () => {
  const { isLoading, data, isError } = useGetSalesQuery(undefined, {
    refetchOnFocus: true,
    refetchOnReconnect: true,
    refetchOnMountOrArgChange: true,
    pollingInterval: 30000,
    skipPollingIfUnfocused: true,
  });
  const dispatch = useDispatch();

  const cols = [
    {
      field: "date",
      headerName: "Date",
      flex: 1,
      valueGetter: (value) => dayjs(value, "YYYY-MM-DD").format("DD MMM YYYY"),
    },
    {
      field: "sale_ref",
      headerName: "Ref",
      flex: 1,
      valueFormatter: (value) => value.toUpperCase(),
    },
    {
      field: "order",
      headerName: "Order",
      flex: 1,
      valueFormatter: (value) => value?.order_ref.toUpperCase(),
    },
    {
      field: "invoice",
      headerName: "Invoice",
      valueFormatter: (value) => value?.invoice_ref.toUpperCase(),
      flex: 1,
    },
    {
      field: "description",
      headerName: "Description",
      flex: 1,
      valueGetter: (value) => value?.transaction_description,
    },
    {
      field: "account",
      headerName: "Account",
      flex: 1,
      valueGetter: (value) => value?.account_name,
    },
    {
      field: "user",
      headerName: "User",
      valueGetter: (value, row) => {
        return (value === null) | (value === undefined)
          ? ""
          : `${value.first_name} ${value.last_name}`;
      },
      flex: 2,
    },
    { field: "amount", headerName: "Amount", flex: 1 },
  ];

  const handleNewSale = () => {
    dispatch(updatePurchaseDrawer("sale"));
    dispatch(openSecondaryDrawer(true));
  };

  return (
    <Stack rowGap={1}>
      <RightDrawer />
      <Stack width={"100%"} rowGap={1}>
        <Box
          display={"flex"}
          justifyContent={"space-between"}
          alignItems={"center"}
        >
          <Box display={"flex"} alignItems={"center"} columnGap={2}>
            <Formik>
              <Form>
                <Field component={TextField} label="Search" />
              </Form>
            </Formik>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker label="Search by date" format="DD MMM YYYY" />
            </LocalizationProvider>
          </Box>
          <Button
            variant="contained"
            onClick={handleNewSale}
            startIcon={<Add />}
            disabled={true}
          >
            new sale
          </Button>
        </Box>
        <Divider />
        <DataGrid
          columns={cols}
          rows={data}
          loading={isLoading}
          slotProps={{
            loadingOverlay: {
              variant: "skeleton",
              noRowsVariant: "skeleton",
            },
          }}
        />
      </Stack>
    </Stack>
  );
};
const Quotes = () => {
  const [open, setOpen] = useState(false);
  const { isSuccess, isLoading, data, isError } = useGetQuotesQuery();
  const dispatch = useDispatch();
  const [value, setValue] = useState(0);
  const cols = [
    {
      field: "date",
      headerName: "Date",
      flex: 1,
      valueFormatter: (value) =>
        dayjs(value, "YYYY-MM-DD").format("DD MMM YYYY"),
    },
    { field: "quote_ref", headerName: "Quote Ref", flex: 1 },
    {
      field: "user",
      headerName: "Customer",
      valueGetter: (value) => {
        return `${value.first_name}  ${value.last_name}`;
      },
      flex: 2,
    },
    { field: "amount", headerName: "Amount", flex: 1 },
  ];

  const handleNewQuote = () => {
    // dispatch(updatePurchaseDrawer("quote"));
    // dispatch(openSecondaryDrawer(true));
    setValue(1);
  };

  const goBack = () => setValue(0);
  return (
    <Grow in={true}>
      <Stack rowGap={1}>
        <RightDrawer />
        <CustomTabPanel value={value} index={0}>
          <Stack rowGap={1}>
            <Box display={"flex"} alignItems={"center"} columnGap={2}>
              <Formik initialValues={{ search: "" }}>
                <Form>
                  <Field
                    component={TextField}
                    name="search"
                    label="Search Invoice"
                  />
                </Form>
              </Formik>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker label="Search by date" format="DD MMM YYYY" />
              </LocalizationProvider>
              <Box ml="auto">
                <Button
                  variant="contained"
                  onClick={handleNewQuote}
                  startIcon={<Add />}
                >
                  new quote
                </Button>
              </Box>
            </Box>
            <Divider />
            {isSuccess && data.length ? (
              <DataGrid
                columns={cols}
                rows={data}
                loading={isLoading}
                onRowClick={({ row }) => {
                  setDrawerContent(<QuoteView quote={row} />);
                  setOpen(true);
                }}
                slotProps={{
                  loadingOverlay: {
                    variant: "skeleton",
                    noRowsVariant: "skeleton",
                  },
                }}
              />
            ) : (
              <Stack rowGap={2}>
                <Formik initialValues={{ search: "" }}>
                  <Form>
                    <Field
                      name="search"
                      placeholder="Enter amount or quote number"
                      component={TextField}
                    />
                  </Form>
                </Formik>
              </Stack>
            )}
          </Stack>
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          <NewQuote back={goBack} />
        </CustomTabPanel>
      </Stack>
    </Grow>
  );
};

export const NewSale = (props) => {
  const navigate = useNavigate();
  const { isLoading, isSuccess, data } = useGetAccountsQuery();
  const employees = useGetPeopleQuery();
  const vendors = useGetVendorsQuery();
  const invoices = useGetInvoicesQuery();
  const income_types = useGetIncomeTransactionDescriptionQuery();
  const { sales } = useSelector((state) => state.accounts);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [openCustomer, setOpenCustomer] = useState(false);
  const [openInvoice, setOpenInvoice] = useState(false);
  const [account, setAccount] = useState(isSuccess ? data[0] : "");
  const [incomeType, setIncomeType] = useState(
    income_types.isSuccess ? income_types.data[0] : null
  );
  const [amount, setAmount] = useState();
  const dispatch = useDispatch();
  const users =
    employees.isSuccess && vendors.isSuccess
      ? [...employees.data, ...vendors.data]
      : [];

  const order_request = useGetSalesOrdersQuery(undefined, {
    refetchOnFocus: true,
    skipPollingIfUnfocused: true,
    pollingInterval: 60000,
  });

  const clean_data = order_request.isSuccess
    ? order_request.data.filter((order) => order.payment_status !== "Complete")
    : [];
  const receivePay = () => {
    const sale = {
      id: sales.length,
      sales_date: format(new Date(), "dd MMM yyyy"),
      income_type: incomeType,
      payment_ref: "XP-100",
      invoice: selectedInvoice,
      user: selectedUser,
      amount_deposit: amount,
      account,
      balance: Number(account.account_balance) - Number(amount),
    };
    dispatch(addSale(sale));
    dispatch(addTransaction(sale));
    // creditAccount(account, sale.balance);
  };

  const handleCreateOrder = () => {
    dispatch(openSecondaryDrawer(false));
    navigate("/hotel/home");
  };
  const handleSelectOrder = () => {
    dispatch(updateSaleTabNumber(6));
  };

  const [selectedOrder, setSelectedOrder] = useState(null);
  return (
    <Card>
      <CardContent>
        <Stack rowGap={1} position={"relative"} zIndex={1000}>
          <Box display={"flex"} justifyContent={"center"}>
            <Typography mx={"auto"} color={"primary"}>
              New Sale
            </Typography>
          </Box>
          <Divider />
          <Box
            display={"flex"}
            columnGap={2}
            alignItems={"center"}
            justifyContent={"space-between"}
          >
            <FormControl>
              <InputLabel>Account</InputLabel>

              <Select
                label="Account"
                size="small"
                style={{ width: "10em" }}
                value={account}
                disabled={isLoading}
                onChange={(e) => setAccount(e.target.value)}
              >
                {isSuccess &&
                  data.map((account) => {
                    return (
                      <MenuItem key={account.id} value={account}>
                        {account.account_name}
                      </MenuItem>
                    );
                  })}
              </Select>
            </FormControl>
            <Tooltip title="new account">
              <IconButton onClick={() => {}}>
                <AddCircle color="primary" />
              </IconButton>
            </Tooltip>
          </Box>
          <Box
            display={"flex"}
            columnGap={2}
            alignItems={"center"}
            width={"100%"}
          >
            <Autocomplete
              fullWidth
              disablePortal
              disabled={employees.isLoading && vendors.isLoading}
              value={selectedUser ? selectedUser : null}
              options={users}
              onChange={(evnt, value) => {
                setSelectedUser(value);
              }}
              getOptionLabel={(user) => {
                return `${user.first_name} ${user.last_name}`;
              }}
              getOptionKey={(option) => option.id}
              renderInput={(params) => (
                <TextField {...params} fullWidth label="Customer" />
              )}
            />
            <Tooltip title="new customer">
              <IconButton
                onClick={() => {
                  setOpenCustomer(true);
                }}
              >
                <AddCircle color="primary" />
              </IconButton>
            </Tooltip>
          </Box>

          <Box display={"flex"} columnGap={2} alignItems={"center"}>
            <Autocomplete
              fullWidth
              disablePortal
              disabled={
                invoices.isLoading || invoices.isError || Boolean(selectedOrder)
              }
              value={selectedInvoice}
              options={invoices.isSuccess ? invoices.data : []}
              onChange={(evnt, value) => {
                setSelectedInvoice(value);
              }}
              getOptionLabel={(invoice) => invoice.invoice_ref}
              renderInput={(params) => (
                <TextField
                  {...params}
                  fullWidth
                  helperText="Select Invoice (optional)"
                  label="Invoice"
                />
              )}
            />
          </Box>
          <Box display={"flex"} columnGap={2} alignItems={"center"}>
            <Autocomplete
              fullWidth
              disablePortal
              value={selectedOrder}
              disabled={
                order_request.isLoading ||
                order_request.isError ||
                Boolean(selectedInvoice)
              }
              options={order_request.isSuccess ? clean_data : []}
              onChange={(evnt, value) => {
                setSelectedOrder(value);
              }}
              getOptionLabel={(order) => {
                return order.order_ref.toUpperCase();
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  fullWidth
                  label="Select order"
                  helperText="Select Order (optional)"
                />
              )}
            />
            <Tooltip title="new order">
              <IconButton onClick={handleCreateOrder}>
                <AddCircle color="primary" />
              </IconButton>
            </Tooltip>
          </Box>
          <Box display={"flex"} columnGap={2} alignItems={"center"}>
            <Autocomplete
              fullWidth
              disabled={income_types.isLoading}
              value={incomeType}
              options={income_types.isSuccess ? income_types.data : []}
              getOptionKey={(option) => option.id}
              getOptionLabel={(option) => option.income_type}
              onChange={(evnt, value) => {
                setIncomeType(value);
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  fullWidth
                  placeholder="Select income type"
                  label="Income Type"
                />
              )}
            />
            <Tooltip title="new income type">
              <IconButton>
                <AddCircle />
              </IconButton>
            </Tooltip>
          </Box>
          <Typography variant="body2">Upload a file (Optional)</Typography>
          <Button
            variant="contained"
            component="label"
            endIcon={<CloudUpload />}
          >
            <VisuallyHiddenInput type="file" />
          </Button>

          {/* <ItemsTable items={items} /> */}

          <TextField
            placeholder="Net amount"
            label="Amount"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
            }}
          />
          <TextField multiline minRows={1} maxRows={1} label="comments" />

          <Divider />
          <Box display={"flex"} justifyContent={"space-between"}>
            <Button variant="contained" onClick={receivePay}>
              Receive Payment{" "}
            </Button>
            <Button variant="contained" color="error">
              Cancel
            </Button>
          </Box>
        </Stack>
      </CardContent>
      <StyledModal
        open={openCustomer}
        onClose={() => setOpenCustomer(false)}
        fullWidth
        maxWidth="md"
      >
        <Box
          borderRadius={5}
          height={"70vh"}
          width={"70%"}
          bgcolor={"aliceblue"}
          p={5}
          rowGap={2}
          display={"flex"}
          flexDirection={"column"}
        >
          <Typography>New Customer</Typography>
          <Divider />
          <NewCustomer values={{ setOpenCustomer }} />
        </Box>
      </StyledModal>
    </Card>
  );
};
const NewIncome = (props) => {
  const { rtk_params } = useSelector((state) => state.commons);
  const navigate = useNavigate();
  const { isLoading, isSuccess, data } = useGetAccountsQuery();
  const employees = useGetPeopleQuery(undefined, rtk_params);
  const vendors = useGetVendorsQuery(undefined, rtk_params);
  const customers = useGetCustomersQuery(undefined, rtk_params);
  const invoices = useGetInvoicesQuery();
  const income_types = useGetIncomeTransactionDescriptionQuery();
  const { sales } = useSelector((state) => state.accounts);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [openCustomer, setOpenCustomer] = useState(false);
  const [openInvoice, setOpenInvoice] = useState(false);
  const [account, setAccount] = useState(isSuccess ? data[0] : "");
  const [incomeType, setIncomeType] = useState(
    income_types.isSuccess ? income_types.data[0] : null
  );
  const [amount, setAmount] = useState();
  const dispatch = useDispatch();
  const users =
    employees.isSuccess && vendors.isSuccess && customers.isSuccess
      ? [...employees.data, ...vendors.data, ...customers.data]
      : [];

  const order_request = useGetSalesOrdersQuery(undefined, {
    refetchOnFocus: true,
    skipPollingIfUnfocused: true,
    pollingInterval: 60000,
  });

  const clean_data = order_request.isSuccess
    ? order_request.data.filter((order) => order.payment_status !== "Complete")
    : [];
  const receivePay = () => {
    const sale = {
      id: sales.length,
      sales_date: format(new Date(), "dd MMM yyyy"),
      income_type: incomeType,
      payment_ref: "XP-100",
      invoice: selectedInvoice,
      user: selectedUser,
      amount_deposit: amount,
      account,
      balance: Number(account.account_balance) - Number(amount),
    };
    dispatch(addSale(sale));
    dispatch(addTransaction(sale));
    // creditAccount(account, sale.balance);
  };

  const handleCreateOrder = () => {
    dispatch(openSecondaryDrawer(false));
    navigate("/hotel/home");
  };
  const handleSelectOrder = () => {
    dispatch(updateSaleTabNumber(6));
  };

  const [selectedOrder, setSelectedOrder] = useState(null);
  return (
    <Stack>
      <CardContent>
        <Stack rowGap={1}>
          <Divider />
          <Box display={"flex"} columnGap={2} alignItems={"center"}>
            <Autocomplete
              fullWidth
              disabled={income_types.isLoading}
              value={incomeType}
              options={income_types.isSuccess ? income_types.data : []}
              getOptionKey={(option) => option.id}
              getOptionLabel={(option) => option.transaction_description}
              onChange={(evnt, value) => {
                setIncomeType(value);
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  fullWidth
                  placeholder="Select income type"
                  label="Income Type"
                />
              )}
            />
            <Tooltip title="new income type">
              <IconButton>
                <AddCircle />
              </IconButton>
            </Tooltip>
          </Box>
          <Box
            display={"flex"}
            columnGap={2}
            alignItems={"center"}
            justifyContent={"space-between"}
          >
            {incomeType?.transaction_description.toLowerCase() ==
              "from another account" && (
              <FormControl>
                <InputLabel>Source Account</InputLabel>
                <Select
                  label="Source Account"
                  size="small"
                  style={{ width: "10em" }}
                  value={account}
                  disabled={isLoading}
                  onChange={(e) => setAccount(e.target.value)}
                >
                  {isSuccess &&
                    data.map((account) => {
                      return (
                        <MenuItem key={account.id} value={account}>
                          {account.account_name}
                        </MenuItem>
                      );
                    })}
                </Select>
              </FormControl>
            )}
            <FormControl>
              <InputLabel>Destination Account</InputLabel>

              <Select
                label="Destination Account"
                size="small"
                style={{ width: "10em" }}
                value={account}
                disabled={isLoading}
                onChange={(e) => setAccount(e.target.value)}
              >
                {isSuccess &&
                  data.map((account) => {
                    return (
                      <MenuItem key={account.id} value={account}>
                        {account.account_name}
                      </MenuItem>
                    );
                  })}
              </Select>
            </FormControl>
          </Box>

          <Box
            display={"flex"}
            columnGap={2}
            alignItems={"center"}
            width={"100%"}
          >
            <Autocomplete
              fullWidth
              disablePortal
              disabled={employees.isLoading && vendors.isLoading}
              value={selectedUser ? selectedUser : null}
              options={users}
              onChange={(evnt, value) => {
                setSelectedUser(value);
              }}
              getOptionLabel={(user) => {
                return `${user.first_name} ${user.last_name}`;
              }}
              getOptionKey={(option) => option.id}
              renderInput={(params) => (
                <TextField {...params} fullWidth label="User" />
              )}
            />
          </Box>

          <Box display={"flex"} columnGap={2} alignItems={"center"}>
            <Autocomplete
              fullWidth
              disablePortal
              disabled={
                invoices.isLoading || invoices.isError || Boolean(selectedOrder)
              }
              value={selectedInvoice}
              options={invoices.isSuccess ? invoices.data : []}
              onChange={(evnt, value) => {
                setSelectedInvoice(value);
              }}
              getOptionLabel={(invoice) => invoice.invoice_ref.toUpperCase()}
              renderInput={(params) => (
                <TextField
                  {...params}
                  fullWidth
                  helperText="Select Invoice (optional)"
                  label="Invoice"
                />
              )}
            />
          </Box>
          <Box display={"flex"} columnGap={2} alignItems={"center"}>
            <Autocomplete
              fullWidth
              disablePortal
              value={selectedOrder}
              disabled={
                order_request.isLoading ||
                order_request.isError ||
                Boolean(selectedInvoice)
              }
              options={order_request.isSuccess ? clean_data : []}
              onChange={(evnt, value) => {
                setSelectedOrder(value);
              }}
              getOptionLabel={(order) => {
                return order.order_ref.toUpperCase();
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  fullWidth
                  label="Select order"
                  helperText="Select Order (optional)"
                />
              )}
            />
          </Box>

          <Box display="flex">
            <Button variant="text" component="label" endIcon={<CloudUpload />}>
              Add a file (optional)
              <VisuallyHiddenInput type="file" />
            </Button>
          </Box>
          <TextField
            placeholder="Net amount"
            label="Amount"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
            }}
          />
          <TextField multiline minRows={1} maxRows={1} label="comments" />

          <Divider />
          <Box display={"flex"} justifyContent={"flex-end"} columnGap={2}>
            <Button variant="contained" onClick={receivePay}>
              Draft
            </Button>
            <Button variant="contained" onClick={receivePay} color="success">
              Approve and save
            </Button>
          </Box>
        </Stack>
      </CardContent>
      <StyledModal
        open={openCustomer}
        onClose={() => setOpenCustomer(false)}
        fullWidth
        maxWidth="md"
      >
        <Box
          borderRadius={5}
          height={"70vh"}
          width={"70%"}
          bgcolor={"aliceblue"}
          p={5}
          rowGap={2}
          display={"flex"}
          flexDirection={"column"}
        >
          <Typography>New Customer</Typography>
          <Divider />
          <NewCustomer values={{ setOpenCustomer }} />
        </Box>
      </StyledModal>
    </Stack>
  );
};

const PaymentReceivedView = ({ back, payment }) => {
  const navigate = useNavigate();
  const { isLoading, isSuccess, data } = useGetAccountsQuery();
  const employees = useGetPeopleQuery();
  const vendors = useGetVendorsQuery();
  const invoices = useGetInvoicesQuery();
  const income_types = useGetIncomeTransactionDescriptionQuery();
  const { sales } = useSelector((state) => state.accounts);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [openCustomer, setOpenCustomer] = useState(false);
  const [openInvoice, setOpenInvoice] = useState(false);
  const [account, setAccount] = useState(isSuccess ? data[0] : "");
  const [incomeType, setIncomeType] = useState(
    income_types.isSuccess ? income_types.data[0] : null
  );
  const [amount, setAmount] = useState();
  const dispatch = useDispatch();
  const users =
    employees.isSuccess && vendors.isSuccess
      ? [...employees.data, ...vendors.data]
      : [];

  const order_request = useGetSalesOrdersQuery(undefined, {
    refetchOnFocus: true,
    skipPollingIfUnfocused: true,
    pollingInterval: 60000,
  });

  const clean_data = order_request.isSuccess
    ? order_request.data.filter((order) => order.payment_status !== "Complete")
    : [];
  const receivePay = () => {
    const sale = {
      id: sales.length,
      sales_date: format(new Date(), "dd MMM yyyy"),
      income_type: incomeType,
      payment_ref: "XP-100",
      invoice: selectedInvoice,
      user: selectedUser,
      amount_deposit: amount,
      account,
      balance: Number(account.account_balance) - Number(amount),
    };
    dispatch(addSale(sale));
    dispatch(addTransaction(sale));
    // creditAccount(account, sale.balance);
  };

  const handleCreateOrder = () => {
    dispatch(openSecondaryDrawer(false));
    navigate("/hotel/home");
  };
  const handleSelectOrder = () => {
    dispatch(updateSaleTabNumber(6));
  };

  const [selectedOrder, setSelectedOrder] = useState(null);

  //
  //   {
  //     field: "invoice",
  //     headerName: "Invoice #",
  //     valueFormatter: (value) => value?.invoice_ref.toUpperCase(),
  //     flex: 0.5,
  //   },
  //   {
  //     field: "user",
  //     headerName: "User",
  //     valueFormatter: (value) =>
  //       value ?  : "",
  //     flex: 1,
  //   },
  //   {
  //     field: "payment_mode",
  //     headerName: "Mode",
  //     flex: 0.5,
  //     valueFormatter: (value) => value.payment_mode,
  //   },
  //   { field: "amount", headerName: "Amount", flex: 0.5 },
  return (
    <Card>
      <CardContent>
        <Stack rowGap={1}>
          <Box
            display={"flex"}
            justifyContent={"start"}
            columnGap={2}
            alignItems={"center"}
          >
            <IconButton onClick={() => back()}>
              <ArrowBack />
            </IconButton>
            <Typography color={"primary"}>
              Payment {payment?.payment_ref?.toUpperCase()} Details
            </Typography>
          </Box>
          <Divider />
          <Grid container spacing={1}>
            <Grid
              item
              xs={6}
              display={"flex"}
              flexDirection={"column"}
              rowGap={0.5}
            >
              <Typography variant="body2">
                Date : {dayjs(payment.date, "YYYY-MM-DD").format("DD MMM YYYY")}
              </Typography>
              <Typography variant="body2">
                Time : {dayjs(payment.time, "HH:mm:ss").format("HH:mm:ss")}
              </Typography>
            </Grid>
            <Grid
              item
              xs={6}
              display={"flex"}
              flexDirection={"column"}
              rowGap={0.5}
              alignItems={"end"}
            >
              <Stack>
                <Typography variant="body2">
                  Sale : {payment?.sale?.sale_ref.toUpperCase()}
                </Typography>
                <Typography variant="body2">
                  Invoice : {payment?.invoice?.invoice_ref.toUpperCase()}
                </Typography>
                <Typography variant="body2">
                  Order : {payment?.order?.order_ref?.toUpperCase()}
                </Typography>
                <Typography variant="body2">
                  Mode : {payment?.payment_mode?.payment_mode}
                </Typography>
              </Stack>
            </Grid>
          </Grid>
          <Typography variant="body1" fontWeight={"bold"} color={"primary"}>
            Paid By : {`${payment.user?.first_name} ${payment.user?.last_name}`}
          </Typography>

          <Divider />
          <Typography variant="body1" fontWeight={"bold"} color={"primary"}>
            Amount : Ksh. {payment?.amount}
          </Typography>
          <Box display={"flex"} justifyContent={"space-between"}>
            <Button variant="contained" disabled={true}>
              Cancel Payment
            </Button>
            <Button variant="contained" onClick={receivePay}>
              Print receipt
            </Button>
          </Box>
        </Stack>
      </CardContent>
      <StyledModal
        open={openCustomer}
        onClose={() => setOpenCustomer(false)}
        fullWidth
        maxWidth="md"
      >
        <Box
          borderRadius={5}
          height={"70vh"}
          width={"70%"}
          bgcolor={"aliceblue"}
          p={5}
          rowGap={2}
          display={"flex"}
          flexDirection={"column"}
        >
          <Typography>New Customer</Typography>
          <Divider />
          <NewCustomer values={{ setOpenCustomer }} />
        </Box>
      </StyledModal>
    </Card>
  );
};

export const NewQuote = ({ back }) => {
  const [isRecurrent, setIsrecurrent] = useState(false);
  const [onReceipt, setOnReceipt] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [expiryDate, setExpiryDate] = useState(dayjs().format("DD MMM YYYY"));
  const [issue_date, setIssuedate] = useState(dayjs().format("DD MMM YYYY"));
  const dispatch = useDispatch();
  const customers = useGetCustomersQuery();
  const [selectedUser, setSelectedUser] = useState(null);

  const items_req = useGetItemsQuery(undefined, { refetchOnFocus: true });
  const products_req = useGetProductsQuery(undefined, { refetchOnFocus: true });
  const [addQuote, add_quote_req] = useAddQuoteMutation();
  const handleCancel = () => {};

  const is_percent = (val) => val.split("").pop() == "%";

  const remove_percent_sign = (val) => {
    const val1 = val.split("");
    val1.pop();
    return parseInt(val1.join(""));
  };

  const removeDiscount = (discount, amount, quantity) => {
    const is_percval = is_percent(discount);
    if (!is_percval) {
      return amount - Number(discount) * quantity;
    } else {
      let discnt = remove_percent_sign(discount);
      return (amount * (100 - discnt)) / 100;
    }
  };
  const changedQuantity = (stale_values, quantity) => {
    const { product, discount, amount } = stale_values;
    const total =
      product.batch_stocks.find((batch) => batch.active).maximum_selling_price *
      quantity;

    const final_amount = removeDiscount(discount, total, quantity);

    const update_item = {
      product,
      quantity,
      discount,
      amount: final_amount,
    };
    return update_item;
  };

  const onSubmit = (values) => {
    const valued_products = values.products.filter((item) => item.amount != 0);
    const clean_products = valued_products.map((item) => {
      return {
        quantity: item.quantity,
        discount: item.discount,
        product: item.product.id,
      };
    });
    const newQuote = {
      expiry_date: dayjs(expiryDate, "DD MMM YYYY").format("YYYY-MM-DD"),
      issue_date: dayjs(issue_date, "DD MMM YYYY").format("YYYY-MM-DD"),
      user: selectedUser.id,
      comment: values.comment,
      products: clean_products,
      expiry_on_receipt: onReceipt,
      recurrent: isRecurrent,
    };
    addQuote(newQuote)
      .unwrap()
      .then(
        () =>
          dispatch(
            updateMessage({
              severity: "success",
              message: "Quote added successfully",
            })
          ),
        () =>
          dispatch(
            updateMessage({
              severity: "error",
              message: "Quote creation failed!",
            })
          )
      )
      .catch(() =>
        dispatch(
          updateMessage({
            severity: "error",
            message: "Quote creation failed!",
          })
        )
      );
  };
  return (
    <Grow in={true}>
      <Stack p={2}>
        <Stack rowGap={1}>
          <Box
            display={"flex"}
            justifyContent={"start"}
            columnGap={1}
            alignItems={"center"}
          >
            <IconButton onClick={() => back()}>
              <ArrowBack />
            </IconButton>
            <Typography color={"primary"} fontWeight={"bold"}>
              New Quote
            </Typography>
          </Box>
          <Divider />
          <Box display={"flex"} columnGap={2} alignItems={"center"}>
            <Autocomplete
              fullWidth
              disablePortal
              disabled={customers.isLoading}
              value={selectedUser ? selectedUser : null}
              options={customers.isSuccess ? customers.data : []}
              onChange={(evnt, value) => {
                setSelectedUser(value);
              }}
              getOptionLabel={(user) => {
                return `${user.first_name} ${user.last_name}`;
              }}
              getOptionKey={(option) => option.id}
              renderInput={(params) => (
                <TextField
                  {...params}
                  fullWidth
                  placeholder="Select user"
                  label="Contact"
                />
              )}
            />

            <Tooltip title="new customer">
              <IconButton
                onClick={(e) => {
                  setAnchorEl(e.target);
                }}
              >
                <AddCircle color="primary" />
              </IconButton>
            </Tooltip>
          </Box>
          <Box display={"flex"} columnGap={2} alignItems={"center"}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                onChange={(val, ctxt) =>
                  setIssuedate(dayjs(val).format("DD MMM YYYY"))
                }
                value={dayjs(issue_date, "DD MMM YYYY")}
                disabled={onReceipt}
                label="Issue date"
                format="DD MMM YYYY"
              />
              <DatePicker
                onChange={(val, ctxt) =>
                  setExpiryDate(dayjs(val).format("DD MMM YYYY"))
                }
                disabled={onReceipt}
                value={dayjs(expiryDate, "DD MMM YYYY")}
                label="Expiry date"
                format="DD MMM YYYY"
              />
            </LocalizationProvider>
          </Box>
          <Box display={"flex"} columnGap={2} alignItems={"center"}></Box>

          <Divider />
          <Formik
            initialValues={{
              comment: "",
              products: [
                { product: "", quantity: 0, discount: "0", amount: 0 },
              ],
            }}
            onSubmit={onSubmit}
          >
            <Form>
              <Stack rowGap={1}>
                <Grid container spacing={2}>
                  <Grid
                    item
                    xs={12}
                    display={"flex"}
                    flexDirection={"column"}
                    rowGap={1}
                  >
                    <Typography color={"primary"}>Products</Typography>
                    <Divider />
                    <FieldArray name="products">
                      {(props) => {
                        const { push, remove, form } = props;
                        const { products } = form.values;
                        return (
                          <Stack rowGap={1}>
                            {products.map((item, index) => (
                              <Grid
                                container
                                spacing={0.5}
                                key={`product${index}`}
                              >
                                <Grid item xs={3}>
                                  <Field name={`products[${index}].product`}>
                                    {({ field, form }) => (
                                      <Autocomplete
                                        fullWidth
                                        disablePortal
                                        onChange={(e, v) => {
                                          let updated_vals = {
                                            ...props.form.values.products[
                                              index
                                            ],
                                            product: v,
                                          };
                                          props.replace(index, updated_vals);
                                        }}
                                        disabled={products_req.isLoading}
                                        options={
                                          products_req.isSuccess
                                            ? products_req.data
                                            : []
                                        }
                                        getOptionKey={(option) => option.id}
                                        getOptionLabel={(product) =>
                                          product !== ""
                                            ? product.product_name
                                            : "Add product"
                                        }
                                        renderInput={(params) => (
                                          <TextField
                                            {...params}
                                            fullWidth
                                            label="Product"
                                          />
                                        )}
                                      />
                                    )}
                                  </Field>
                                </Grid>
                                <Grid item xs={2}>
                                  <Field name={`products[${index}].product`}>
                                    {({ field }) => {
                                      return (
                                        <TextField
                                          contentEditable={false}
                                          value={
                                            field.value != ""
                                              ? `@${
                                                  field.value.batch_stocks.find(
                                                    (batch) => batch.active
                                                  ).maximum_selling_price
                                                }`
                                              : ""
                                          }
                                        />
                                      );
                                    }}
                                  </Field>
                                </Grid>
                                <Grid item xs={1.5}>
                                  <Field name={`products[${index}].quantity`}>
                                    {({ field, form }) => {
                                      const current_list_item =
                                        form.values.products[index];
                                      return (
                                        <TextField
                                          label={"Quantity"}
                                          onChange={(e) => {
                                            let q = Number(
                                              e.target.value.trim()
                                            );
                                            const updated_obj = changedQuantity(
                                              current_list_item,
                                              q
                                            );
                                            props.replace(index, updated_obj);
                                          }}
                                        />
                                      );
                                    }}
                                  </Field>
                                </Grid>
                                <Grid item xs={2}>
                                  <Field name={`products[${index}].discount`}>
                                    {({ field, form }) => {
                                      const current_list_item =
                                        form.values.products[index];
                                      const active_batch =
                                        current_list_item.product.batch_stocks?.find(
                                          (batch) => batch.active
                                        );
                                      const max_discount =
                                        active_batch?.maximum_selling_price -
                                        active_batch?.minimum_selling_price;
                                      const max_disc_perc =
                                        (max_discount /
                                          active_batch?.maximum_selling_price) *
                                        100;
                                      return (
                                        <TextField
                                          label={"Discount"}
                                          error={
                                            is_percent(
                                              current_list_item.discount
                                            )
                                              ? remove_percent_sign(
                                                  current_list_item.discount
                                                ) > max_disc_perc
                                              : current_list_item.discount >
                                                max_discount
                                          }
                                          onChange={(e) => {
                                            let d = e.target.value.trim();
                                            let discounted_amount =
                                              removeDiscount(
                                                d,
                                                active_batch.maximum_selling_price *
                                                  current_list_item.quantity,
                                                current_list_item.quantity
                                              );
                                            let updated_vals = {
                                              ...props.form.values.products[
                                                index
                                              ],
                                              discount: e.target.value,
                                              amount: discounted_amount,
                                            };
                                            props.replace(index, updated_vals);
                                          }}
                                        />
                                      );
                                    }}
                                  </Field>
                                </Grid>
                                <Grid item xs={2}>
                                  <Field name={`products[${index}]`}>
                                    {({ field, form }) => {
                                      const { value } = field;

                                      return (
                                        <TextField
                                          label={"Amount"}
                                          value={field.value.amount}
                                        />
                                      );
                                    }}
                                  </Field>
                                </Grid>

                                {index + 1 == form.values.products.length && (
                                  <Grid
                                    item
                                    xs={1.5}
                                    display="flex"
                                    flexDirection={"row"}
                                    alignItems={"center"}
                                  >
                                    {index > 0 && (
                                      <IconButton
                                        size="small"
                                        onClick={() => remove(index)}
                                      >
                                        <RemoveCircle />
                                      </IconButton>
                                    )}

                                    <IconButton
                                      size="small"
                                      onClick={() =>
                                        push({
                                          product: "",
                                          quantity: 0,
                                          discount: "0",
                                          amount: 0,
                                        })
                                      }
                                    >
                                      <AddCircle />
                                    </IconButton>
                                  </Grid>
                                )}
                              </Grid>
                            ))}
                          </Stack>
                        );
                      }}
                    </FieldArray>
                  </Grid>
                  <Grid item xs={12}>
                    <Grid container>
                      <Grid item xs={6}></Grid>
                      <Grid item xs={2}>
                        <Typography fontWeight={"bold"}>Total</Typography>
                      </Grid>
                      <Grid
                        item
                        xs={2}
                        display={"flex"}
                        justifyContent={"center"}
                      >
                        <Field name={`products`}>
                          {({ field, form }) => {
                            let total = 0;
                            field.value.forEach((ele) => {
                              total += ele.amount;
                            });
                            return (
                              <Typography fontWeight={"bold"}>
                                {total}
                              </Typography>
                            );
                          }}
                        </Field>
                      </Grid>
                    </Grid>
                  </Grid>
                  {/* <Grid
                    item
                    xs={12}
                    display={"flex"}
                    flexDirection={"column"}
                    rowGap={1}
                  >
                    <Typography color={"primary"}>Items</Typography>
                    <Divider />
                    <FieldArray name="items">
                      {({ push, insert, remove, form }) => {
                        const { items } = form.values;
                        return (
                          <Stack rowGap={1}>
                            {items.map((item, index) => (
                              <Grid container spacing={0.5}>
                                <Grid item xs={6}>
                                  <Field name={`items[${index}].item`}>
                                    {({ field, form }) => (
                                      <Autocomplete
                                        fullWidth
                                        disablePortal
                                        filterSelectedOptions
                                        value={field.value}
                                        onChange={(e, val) => {}}
                                        disabled={items_req.isLoading}
                                        options={
                                          items_req.isSuccess
                                            ? items_req.data
                                            : []
                                        }
                                        getOptionKey={(option) => option.id}
                                        getOptionLabel={(item) =>
                                          item !== ""
                                            ? item.item_name
                                            : "Add item"
                                        }
                                        renderInput={(params) => (
                                          <TextField
                                            {...params}
                                            fullWidth
                                            label="Product"
                                          />
                                        )}
                                      />
                                    )}
                                  </Field>
                                </Grid>
                                <Grid item xs={3}>
                                  <Field
                                    name={`items[${index}].quantity`}
                                    component={TextField}
                                    label={"Quantity"}
                                  />
                                </Grid>
                                {index + 1 == form.values.items.length && (
                                  <Grid
                                    item
                                    xs={3}
                                    display="flex"
                                    flexDirection={"row"}
                                    alignItems={"center"}
                                  >
                                    {index > 0 && (
                                      <IconButton
                                        size="small"
                                        onClick={() => remove(index)}
                                      >
                                        <RemoveCircle />
                                      </IconButton>
                                    )}

                                    <IconButton
                                      size="small"
                                      onClick={() =>
                                        push({ product: "", quantity: 0 })
                                      }
                                    >
                                      <AddCircle />
                                    </IconButton>
                                  </Grid>
                                )}
                              </Grid>
                            ))}
                          </Stack>
                        );
                      }}
                    </FieldArray>
                  </Grid> */}
                </Grid>
                <Field
                  fullWidth
                  component={TextField}
                  label="Comment"
                  name="comment"
                />
                <Box
                  display={"flex"}
                  alignItems={"center"}
                  columnGap={2}
                  justifyContent={"flex-end"}
                  px={2}
                >
                  <LoadingButton variant="contained" color="primary">
                    Draft
                  </LoadingButton>
                  <LoadingButton
                    loading={add_quote_req.isLoading}
                    variant="contained"
                    type="submit"
                  >
                    Save and Share
                  </LoadingButton>
                </Box>
              </Stack>
            </Form>
          </Formik>
        </Stack>

        <Popover
          open={Boolean(anchorEl)}
          anchorEl={anchorEl}
          onClose={() => setAnchorEl(null)}
          anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
          slotProps={{
            paper: {
              style: {
                padding: 2,
              },
            },
          }}
        >
          <Card>
            <CardHeader subheader="New Customer" />
            <Divider variant="middle" />
            <CardContent>
              <NewCustomer />
            </CardContent>
          </Card>
        </Popover>
      </Stack>
    </Grow>
  );
};

const QuoteView = (props) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const { setSelectedQuote, setCurrentCustomer } = [{}, {}];
  const { customer, quote_date, due_date, items, ref_number } = props.quote;
  return (
    <Stack rowGap={1} p={2}>
      <Box
        display={"flex"}
        justifyContent={"space-evenly"}
        alignItems={"center"}
        p={2}
        borderRadius={3}
        bgcolor={"aliceblue"}
      >
        <Typography>Order {ref_number}</Typography>
        <Button
          variant="contained"
          startIcon={<Receipt fontSize="small" />}
          onClick={(e) => {
            setSelectedQuote(props.quote);
            setCurrentCustomer(props.quote.customer);
            setAnchorEl(e.target);
          }}
        >
          Quote Invoicing
        </Button>
        <Box display={"flex"} justifyContent={"end"} alignItems={"center"}>
          <Tooltip title="print">
            <IconButton size="small">
              <Print fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="edit">
            <IconButton size="small">
              <Edit fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="download">
            <IconButton size="small">
              <CloudDownload fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="delete">
            <IconButton size="small">
              <DeleteOutline fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="more">
            <IconButton size="small">
              <MoreHoriz fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>
      <Divider />
      <Card>
        <CardContent>
          <Stack rowGap={1}>
            <CommonHeaders title={"Sales Quote"} />
            <Divider />
            <Box display={"flex"} justifyContent={"space-between"}>
              <Typography variant="body2">Ref Number : {ref_number}</Typography>
              <Stack display={"flex"} rowGap={1} alignItems={"start"}>
                <Typography variant="body2">
                  Date created : {quote_date}
                </Typography>
                <Typography variant="body2">Due date : {due_date}</Typography>
              </Stack>
            </Box>
            <ListItemText
              primary={`${customer.first_name}  ${customer.middle_name} ${customer.last_name}`}
              secondary="vendor"
            />
            <Divider />
            <ItemsTable items={items} />
          </Stack>
        </CardContent>
      </Card>
      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      >
        <NewInvoice />
      </Popover>
    </Stack>
  );
};

export const InvoiceView = () => {
  const { current_invoice } = useSelector((state) => state.accounts);
  const { user, date, due_date, invoice_ref, status, order } = current_invoice;
  const [open, setOpen] = useState(false);
  return (
    <Stack rowGap={1} p={2}>
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Typography>Invoice {invoice_ref?.toUpperCase()}</Typography>
        <Box display={"flex"} justifyContent={"end"} alignItems={"center"}>
          <Tooltip title="edit">
            <IconButton
              size="small"
              color="primary"
              disabled={status === "Complete"}
            >
              <Edit fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="print">
            <IconButton size="small">
              <Print fontSize="small" color="primary" />
            </IconButton>
          </Tooltip>
          <Tooltip title="share">
            <IconButton size="small">
              <Share fontSize="small" color="primary" />
            </IconButton>
          </Tooltip>
          <Tooltip title="download">
            <IconButton size="small">
              <CloudDownload fontSize="small" color="primary" />
            </IconButton>
          </Tooltip>
          <Tooltip
            title="delete"
            color="primary"
            disabled={status === "Complete"}
          >
            <IconButton size="small">
              <DeleteOutline fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="more">
            <IconButton size="small">
              <MoreHoriz fontSize="small" color="primary" />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      <Divider />
      <Card>
        <CardContent>
          <Stack rowGap={1}>
            <CommonHeaders />
            <Divider />
            <Grid container spacing={1}>
              <Grid item xs={6} display={"flex"}>
                <Stack rowGap={0.5}>
                  <Typography variant="body2">
                    Ref Number : {invoice_ref?.toUpperCase()}
                  </Typography>
                  <Chip
                    label={status}
                    size="small"
                    color={status === "Pending" ? "error" : "success"}
                  />
                </Stack>
              </Grid>
              <Grid item xs={6} display={"flex"} justifyContent={"end"}>
                <Stack rowGap={0.5} alignItems={"end"}>
                  <Typography variant="body2">Date created : {date}</Typography>
                  <Typography variant="body2">Issue Date : {date}</Typography>
                  <Typography variant="body2">
                    Due date :{" "}
                    {Boolean(due_date)
                      ? dayjs(due_date, "YYYY-MM-DD").format("DD MMM YYYY")
                      : "On receipt"}
                  </Typography>
                </Stack>
              </Grid>
            </Grid>

            <Divider />
            <Grid container spacing={2}>
              <Grid item xs={6}>
                {user && (
                  <ListItemText
                    primary={`${user.first_name}  ${user.last_name}`}
                    secondary="customer"
                  />
                )}
              </Grid>
              <Grid item xs={6} display={"flex"} alignItems={"start"}>
                <Typography variant="body2" ml={"auto"}>
                  ORDER : {order?.order_ref.toUpperCase()}
                </Typography>
              </Grid>
            </Grid>
          </Stack>
          <ListItemButton
            onClick={(e) => {
              setOpen(!open);
            }}
          >
            <ListItemText primary="Payments" />
            <ListItemIcon>
              {open ? <ArrowDropUp /> : <ArrowDropDown />}
            </ListItemIcon>
          </ListItemButton>
          <Grow in={open}>
            <Box>
              <OrderPayMent order={order} />
            </Box>
          </Grow>
        </CardContent>
      </Card>
    </Stack>
  );
};

function OrderPayMent({ order }) {
  const theme = useTheme();
  const { current_user, rtk_params } = useSelector((state) => state.commons);
  const [openPayments, setOpenPayments] = useState(false);
  const [cheque, setCheque] = useState(null);
  const [successMobilePayment, setSuccessMobilePayment] = useState(false);
  const { isLoading, isSuccess, data, isError, error } =
    useGetPaymentModesQuery();
  const [selectedMode, setSelectedMode] = useState(
    isSuccess && data.length ? data[0] : ""
  );

  //get invoices
  const payments_res = useGetSalesOrderPaymentsQuery(order.id, rtk_params);

  const order_items_res = useGetSalesOrderItemsQuery(order.id, rtk_params);

  const [addPayment, pay_response] = useAddTransactionMutation();

  const cols = [
    {
      field: "chair",
      headerName: "Chair",
      flex: 1,
      valueGetter: (value, row) => value.chair,
    },
    {
      field: "store_product",
      headerName: "Product",
      flex: 2,
      renderCell: ({ value }) => (
        <Box
          display={"flex"}
          columnGap={1}
          justifyContent={"start"}
          alignItems={"center"}
          height={"100%"}
        >
          <Avatar
            style={{ height: 25, width: 25 }}
            src={value.product.product_image}
          />
          {value.product.product_name}
        </Box>
      ),
    },

    { field: "quantity", headerName: "Quantity", flex: 1 },
    {
      field: "amount",
      headerName: "Amount",
      flex: 1,
      valueGetter: (value, row) =>
        row.store_product.product.product_price * row.quantity,
    },
  ];

  const get_total = () => {
    if (order_items_res.isSuccess) {
      let total = 0;
      if (!Boolean(order_items_res.data?.length)) {
        return 0;
      } else {
        order_items_res.data.forEach((element) => {
          total += element.maximum_selling_price * element.quantity;
        });
      }
      return total;
    } else {
      return 0;
    }
  };

  const get_total_payments = () => {
    let total = 0;
    if (payments_res.isSuccess && Boolean(payments_res.data.length)) {
      payments_res.data.forEach((element) => (total += element.amount));
    }
    return total;
  };

  const adv_init = payments_res.isSuccess
    ? { amount: get_total() - get_total_payments() }
    : null;

  const initialValues = adv_init || { amount: 0 };
  const validationSchema = Yup.object({
    amount: Yup.number().moreThan(1, "Invalid amount"),
  });
  const onSubmit = (values, helper) => {
    if (values.amount > get_total() - get_total_payments()) {
      helper.setFieldError("amount", "No payments above balance!");
    } else {
      const payment = {
        ...values,
        order: order.id,
        payment_mode: selectedMode.id,
        user: current_user.id,
      };
      addPayment(payment);
    }
  };

  const number_initialValues = { number: "" };
  const number_validationSchema = Yup.object({
    number: Yup.string()
      .required("* Required")
      .min(10, "Number too short")
      .max(13, "number too long"),
  });
  return (
    <Card>
      <CardContent>
        <Stack rowGap={2}>
          <Divider />
          <FormControl>
            <InputLabel>Payment Mode</InputLabel>
            <Select
              label="Payment Mode"
              size="small"
              style={{ width: "10em" }}
              value={selectedMode}
              disabled={isLoading}
              onChange={(e) => setSelectedMode(e.target.value)}
            >
              {isSuccess &&
                data
                  .filter((mode) => mode.type_of_mode == "Income")
                  .map((mode) => {
                    return (
                      <MenuItem key={mode.id} value={mode}>
                        {mode.payment_mode}
                      </MenuItem>
                    );
                  })}
            </Select>
          </FormControl>
          <Grid
            container
            spacing={1}
            columns={{ xs: 8, sm: 8, md: 8, lg: 12, xl: 12 }}
          >
            <Grid item xs={4}>
              <Typography fontWeight={"bold"} color="textSecondary">
                Amount : Ksh. {get_total()}
              </Typography>
            </Grid>
            <Grid item xs={4}>
              <Typography fontWeight={"bold"} color="textSecondary">
                Paid : Ksh. {get_total_payments()}
              </Typography>
            </Grid>
            <Grid item xs={4}>
              <Typography fontWeight={"bold"} color={theme.palette.error.light}>
                Balance : Ksh. {get_total() - get_total_payments()}
              </Typography>
            </Grid>
          </Grid>
          <Formik
            initialValues={initialValues}
            onSubmit={onSubmit}
            validationSchema={validationSchema}
          >
            <Form>
              <Stack rowGap={1}>
                <Field name="amount">
                  {({ field, meta }) => (
                    <TextField
                      {...field}
                      type="number"
                      label="Amount"
                      error={field.value > get_total() - get_total_payments()}
                      helperText={meta.touched && meta.error}
                    />
                  )}
                </Field>

                {selectedMode?.payment_mode == "Mpesa" && (
                  <Grid container spacing={1}>
                    <Grid
                      item
                      xs={6}
                      display={"flex"}
                      justifyContent={"start"}
                      alignItems={"center"}
                    >
                      <Formik
                        initialValues={number_initialValues}
                        validationSchema={number_validationSchema}
                      >
                        <Form>
                          <Stack rowGap={1}>
                            <Field name="number">
                              {(props) => {
                                const { field, meta } = props;
                                return (
                                  <TextField {...field} label="Mobile number" />
                                );
                              }}
                            </Field>
                            <ErrorMessage name="number" />
                          </Stack>
                        </Form>
                      </Formik>
                    </Grid>
                    <Grid
                      item
                      xs={6}
                      display={"flex"}
                      justifyContent={"center"}
                      alignItems={"center"}
                    >
                      <Button variant="contained" onClick={() => {}}>
                        Push
                      </Button>
                    </Grid>
                  </Grid>
                )}
                {selectedMode?.payment_mode == "Cheque" && (
                  <Button variant="contained" onClick={() => {}}>
                    Attach file
                  </Button>
                )}
                <LoadingButton
                  variant="contained"
                  type="submit"
                  loading={pay_response.isLoading}
                  disabled={
                    Boolean(cheque) ||
                    successMobilePayment ||
                    selectedMode?.payment_mode !== "Cash"
                  }
                >
                  Confirm Payment
                </LoadingButton>
              </Stack>
            </Form>
          </Formik>
          <Typography fontWeight={"bold"} color="primary">
            Payments Made
          </Typography>
          <Divider />
          {payments_res.isSuccess && payments_res.data.length ? (
            <List dense>
              {payments_res.data.map((pay) => (
                <ListItemButton key={pay.id}>
                  <ListItemText
                    primary={`Payment ${pay.payment_ref.toUpperCase()}`}
                    secondary={`Ksh. ${pay.amount}`}
                  />
                </ListItemButton>
              ))}
            </List>
          ) : (
            <Typography fontWeight={"bold"} color={"textSecondary"}>
              None
            </Typography>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}

function OtherIncome() {
  const dispatch = useDispatch();
  const [value, setValue] = useState(0);
  const { isLoading, isSuccess, isError, data } = useGetOtherIncomeQuery(
    undefined,
    {
      refetchOnFocus: true,
      refetchOnReconnect: true,
      refetchOnMountOrArgChange: true,
      pollingInterval: 30000,
      skipPollingIfUnfocused: true,
    }
  );
  const cols = [
    {
      field: "date",
      headerName: "Date",
      flex: 1,
      valueGetter: (value) => dayjs(value, "YYYY-MM-DD").format("DD MMM YYYY"),
    },
    {
      field: "time",
      headerName: "Time",
      flex: 1,
      valueFormatter: (value) => dayjs(value, "HH:mm:ss").format("HH:mm:ss"),
    },
    {
      field: "income_ref",
      headerName: "Ref",
      flex: 1,
      valueFormatter: (value) => value?.toUpperCase(),
    },
    {
      field: "user",
      headerName: "User",
      valueFormatter: (value, row) => {
        return `${value.first_name}  ${value.last_name}`;
      },
      flex: 2,
    },
    {
      field: "description",
      headerName: "Description",
      flex: 1,
      valueFormatter: (value) => value?.transaction_description,
    },
    {
      field: "account",
      headerName: "Account",
      valueFormatter: (value) => value?.account_name,
      flex: 1,
    },
    {
      field: "amount",
      headerName: "Amount",
      flex: 1,
    },
  ];

  return (
    <Box>
      <CustomTabPanel value={value} index={0}>
        <Slide in={true} direction="left">
          <Stack rowGap={1}>
            <Box display={"flex"} justifyContent={"flex-end"} px={2}>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => setValue(1)}
              >
                income
              </Button>
            </Box>
            <DataGrid
              columns={cols}
              rows={null}
              loading={isLoading}
              slotProps={{
                loadingOverlay: {
                  variant: "skeleton",
                  noRowsVariant: "skeleton",
                },
              }}
              onRowClick={({ row }) => {
                dispatch(updateCurrentInvoice(row));
                dispatch(updatePurchaseDrawer("invoice_view"));
                dispatch(openSecondaryDrawer(true));
              }}
            />
          </Stack>
        </Slide>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Grow in={true}>
          <Stack rowGap={1}>
            <Box display={"flex"} alignItems={"center"} columnGap={2}>
              <IconButton size="small" onClick={() => setValue(0)}>
                <ArrowBack />
              </IconButton>
              <Box display={"flex"} justifyContent={"center"}>
                <Typography fontWeight={"bold"} color={"primary"}>
                  New Income Record
                </Typography>
              </Box>
            </Box>
            <Divider />

            <NewIncome />
          </Stack>
        </Grow>
      </CustomTabPanel>
    </Box>
  );
}
