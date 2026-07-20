import {
  Add,
  AddCircle,
  ArrowBack,
  AttachFile,
  Cancel,
  CancelOutlined,
  CheckCircle,
  CloseRounded,
  CloudDownload,
  CloudUpload,
  ContentCopy,
  DeleteForever,
  DeleteForeverOutlined,
  DeleteOutline,
  DeleteOutlined,
  Edit,
  MoreHoriz,
  Print,
  Receipt,
  ReceiptLong,
  Remove,
  RemoveCircle,
  Save,
  Search,
} from "@mui/icons-material";
import {
  AccordionSummary,
  Autocomplete,
  Avatar,
  Backdrop,
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardHeader,
  Checkbox,
  Chip,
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
  Popper,
  Radio,
  RadioGroup,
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
  TableRow,
  Tabs,
  TextareaAutosize,
  TextField,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import {
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useRef,
  useState,
} from "react";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { Field, FieldArray, Form, Formik, useFormik } from "formik";
import { DataGrid, useGridApiRef } from "@mui/x-data-grid";
import { format } from "date-fns";
import CommonHeaders from "./headers";
import dayjs from "dayjs";
import { openSecondaryDrawer, updateMessage } from "../redux/commons";
import { useDispatch, useSelector } from "react-redux";
import {
  addBill,
  addExpense,
  addOrder,
  addTransaction,
  addVendor,
  updatePurchaseDrawer,
} from "../redux/accounts";
import { a11yProps, CustomTabPanel } from "../globalComponents/tabset";
import { VisuallyHiddenInput } from "../globalComponents/fileupload";
import { RightDrawer } from "../globalComponents/rightdrawer";
import {
  useAddBillMutation,
  useAddPurchaseOrderMutation,
  useAddTransactionMutation,
  useAddVendorMutation,
  useGetAccountsQuery,
  useGetBillsQuery,
  useGetCustomersQuery,
  useGetExpenseTransactionDescriptionQuery,
  useGetInvoicesQuery,
  useGetItemsQuery,
  useGetPaymentsMadeQuery,
  useGetPeopleQuery,
  useGetProductsQuery,
  useGetPurchaseOrdersQuery,
  useGetPurchasesQuery,
  useGetSalesOrdersQuery,
  useGetStoreProductsQuery,
  useGetVendorsQuery,
  useUpdatePurchaseOrderMutation,
  useAddPurchasOrderReceiptMutation,
} from "../redux/api/datafetch";
import { Vendors } from "../people/people";
import { PurchasesConfigs } from "./configs";
import { green, grey } from "@mui/material/colors";
import * as Yup from "yup";
import { LoadingButton } from "@mui/lab";
import { useNavigate } from "react-router";

export default function Purchases(props) {
  const [value, setValue] = useState(0);
  return (
    <Stack p={0.5} width={"100%"} rowGap={1}>
      <RightDrawer />
      <Tabs
        value={value}
        onChange={(event, newValue) => {
          setValue(newValue);
        }}
      >
        <Tab label="Purchases" {...a11yProps(0)} />
        <Tab label="Purchase Orders" {...a11yProps(1)} />
        <Tab label="Bills" {...a11yProps(2)} />
        <Tab label="Other Expenses" {...a11yProps(3)} />
        <Tab label="Payments Made" {...a11yProps(4)} />
      </Tabs>
      <Divider />
      <CustomTabPanel value={value} index={0}>
        <Expenses />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Orders />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <Bills />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        <OtherExpense />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={4}>
        <PaymentsMade />
      </CustomTabPanel>
    </Stack>
  );
}

function PaymentsMade() {
  const { isLoading, data, isError, isSuccess } = useGetPaymentsMadeQuery(
    undefined,
    {
      refetchOnFocus: true,
      refetchOnReconnect: true,
      refetchOnMountOrArgChange: true,
      pollingInterval: 60000,
      skipPollingIfUnfocused: true,
    }
  );
  const dispatch = useDispatch();

  const cols = [
    {
      field: "date",
      headerName: "Date",
      flex: 0.5,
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
    },
    {
      field: "expense",
      headerName: "Expense #",
      flex: 0.5,
      valueGetter: (value) => value.expense_ref,
    },
    {
      field: "bill",
      headerName: "Bill #",
      valueFormatter: (value) => value.bill_ref,
      flex: 0.5,
    },
    {
      field: "user",
      headerName: "User",
      valueGetter: (value, row) => `${value.first_name} ${value.last_name}`,
      flex: 1,
    },
    {
      field: "account",
      headerName: "Account",
      flex: 0.5,
      valueFormatter: (value) => value.account_name,
    },
    {
      field: "payment_mode",
      headerName: "Mode",
      flex: 0.5,
      valueFormatter: (value) => value.payment_mode,
    },
    { field: "amount", headerName: "Amount", flex: 0.5 },
  ];

  const handleNewPurchase = () => {
    dispatch(updatePurchaseDrawer("purchase"));
    dispatch(openSecondaryDrawer(true));
  };
  return (
    <Stack rowGap={1}>
      {/* <RightDrawer component={<NewSale />} /> */}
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
}

const Bills = () => {
  const [openNewBill, setOpenNewBill] = useState(false);
  const [val, setVal] = useState(0);
  const { data, isLoading, isSuccess } = useGetBillsQuery(undefined, {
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
      field: "time",
      headerName: "Time",
      flex: 1,
      valueGetter: (value) => dayjs(value, "HH-mm-ss").format("HH:mm:ss"),
    },
    {
      field: "bill_ref",
      headerName: "Bill",
      flex: 1,
      valueFormatter: (value) => value?.toUpperCase(),
    },
    {
      field: "purchase_order",
      headerName: "Order",
      valueGetter: (value) => {
        return value ? value.order_ref : "None";
      },
      flex: 1,
    },
    {
      field: "user",
      headerName: "Vendor",
      valueGetter: (value, row) => {
        return `${value.first_name}  ${value.last_name}`;
      },
      flex: 2,
    },
    {
      field: "due_date",
      headerName: "Due Date",
      flex: 1,
      valueGetter: (value) =>
        value ? dayjs(value, "YYYY-MM-DD").format("DD MMM YYYY") : "",
    },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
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
  const handleNewBillClick = () => {
    // dispatch(updatePurchaseDrawer("bill"));
    // dispatch(openSecondaryDrawer(true));
    setVal(1);
  };

  const goBack = () => setVal(0);
  return (
    <Stack>
      <CustomTabPanel value={val} index={0}>
        <Stack rowGap={1}>
          <Box display={"flex"} alignItems={"center"} columnGap={2}>
            <Formik>
              <Form>
                <Field component={TextField} label="Search" />
              </Form>
            </Formik>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker label="Search by date" format="DD MMM YYYY" />
            </LocalizationProvider>

            <Box
              ml={"auto"}
              display={"flex"}
              justifyContent={"end"}
              alignItems={"center"}
            >
              <Button
                variant="contained"
                onClick={handleNewBillClick}
                startIcon={<Add />}
              >
                new bill
              </Button>
            </Box>
          </Box>
          <Divider />
          <DataGrid
            columns={cols}
            rows={data}
            loading={isLoading}
            getRowId={(row) => row.id}
            slotProps={{
              loadingOverlay: {
                variant: "skeleton",
                noRowsVariant: "skeleton",
              },
            }}
            onRowClick={({ row }) => {
              dispatch(updateCurrentBill(row));
              dispatch(updatePurchaseDrawer("bill_view"));
              dispatch(openSecondaryDrawer(true));
            }}
          />
        </Stack>
      </CustomTabPanel>
      <CustomTabPanel value={val} index={1}>
        <NewBill back={goBack} />
      </CustomTabPanel>
    </Stack>
  );
};

export const NewBill = ({ back }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoading, isSuccess, data, isError } = useGetVendorsQuery(
    undefined,
    {
      pollingInterval: 60000,
    }
  );
  const purchase_order = useGetPurchaseOrdersQuery(undefined, {
    refetchOnFocus: true,
    skipPollingIfUnfocused: true,
    pollingInterval: 60000,
  });

  const [items, setItems] = useState([]);
  const [isRecurrent, setIsreccurent] = useState(false);
  const [dueDate, setDuedate] = useState(dayjs().format("YYYY_MM_DD"));
  const [anchorEl, setAnchorEl] = useState(null);
  const [amount, setAmount] = useState();
  const [selectedVendor, setSelectedVendor] = useState(
    isSuccess ? data[0] : null
  );
  const [selectedOrder, setSelectedOrder] = useState(
    purchase_order.isSuccess ? purchase_order.data[0] : null
  );
  const [addInvoice, res] = useAddBillMutation();

  const getItems = () => {
    if (selectedOrder !== null) {
      return selectedOrder.items;
    } else {
      return items;
    }
  };
  const handleSave = () => {
    const bill = {
      user: selectedVendor.id,
      order: selectedOrder.id,
      due_date: dueDate,
      recurring: isRecurrent,
      due_on_receipt: onReceipt,
    };

    addBill(bill)
      .unwrap()
      .then(
        () => {
          dispatch(
            updateMessage({
              severity: "success",
              message: "Bill created successfully",
            })
          );
        },
        (error) => {
          dispatch(
            updateMessage({
              severity: "error",
              message: "Bill creation failed",
            })
          );
        }
      )
      .catch((error) =>
        dispatch(
          updateMessage({
            severity: "error",
            message: "Bill creation failed",
          })
        )
      );
  };

  return (
    <Grow in={true}>
      <Stack rowGap={1} p={2}>
        <Box
          display={"flex"}
          justifyContent={"start"}
          alignItems={"center"}
          columnGap={2}
        >
          <IconButton onClick={() => back()}>
            <ArrowBack />
          </IconButton>
          <Typography color={"primary"}>New Bill</Typography>
        </Box>
        <Divider />
        <Box display={"flex"} columnGap={2} alignItems={"center"}>
          <Autocomplete
            fullWidth
            disablePortal
            disabled={isLoading | isError}
            value={selectedVendor}
            options={isSuccess ? data : []}
            getOptionKey={(option) => option.id}
            onChange={(evnt, value) => {
              setSelectedVendor(value);
            }}
            getOptionLabel={(vendor) =>
              `${vendor?.first_name} ${vendor?.last_name}`
            }
            renderInput={(params) => (
              <TextField
                {...params}
                fullWidth
                placeholder="Select vendor"
                label="Vendor"
              />
            )}
          />
          <Tooltip title="new vendor">
            <IconButton onClick={(e) => setAnchorEl(e.target)}>
              <AddCircle />
            </IconButton>
          </Tooltip>
        </Box>

        <Box display={"flex"} columnGap={2} alignItems={"center"}>
          <Autocomplete
            sx={{ width: "100%" }}
            disablePortal
            value={selectedOrder}
            options={purchase_order.isSuccess ? purchase_order.data : []}
            onChange={(evnt, value) => {
              setSelectedOrder(value);
            }}
            getOptionLabel={(order) => {
              return `${order.order_ref.toUpperCase()}`;
            }}
            getOptionKey={(option) => option.id}
            renderInput={(params) => (
              <TextField
                {...params}
                fullWidth
                placeholder="Type to select order"
                label="Purchase Order"
              />
            )}
          />
        </Box>
        <Box display={"flex"} columnGap={2} alignItems={"center"}>
          <Autocomplete
            sx={{ width: "100%" }}
            disablePortal
            value={selectedOrder}
            options={purchase_order.isSuccess ? purchase_order.data : []}
            onChange={(evnt, value) => {
              setSelectedOrder(value);
            }}
            getOptionLabel={(order) => {
              return `${order.order_ref.toUpperCase()}`;
            }}
            getOptionKey={(option) => option.id}
            renderInput={(params) => (
              <TextField
                {...params}
                fullWidth
                placeholder="Select expense"
                label="Expense"
              />
            )}
          />
        </Box>
        <Box display={"flex"} columnGap={2} alignItems={"center"}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              onChange={(val) => {
                setDuedate(dayjs(val).format("DD MMM YYYY"));
              }}
              disablePast
              label="Due date"
              format="DD MMM YYYY"
            />
          </LocalizationProvider>
        </Box>
        <FormControlLabel
          label="Recurring"
          control={
            <Checkbox
              checked={isRecurrent}
              onClick={() => setIsreccurent(!isRecurrent)}
            />
          }
        />
        <Divider />
        <Button variant="contained" component="label" endIcon={<CloudUpload />}>
          <VisuallyHiddenInput type="file" />
        </Button>
        <TextField minRows={1} maxRows={1} label="comment" />

        <Divider />
        <Box display={"flex"} justifyContent={"space-between"}>
          <Button variant="contained">Draft</Button>
          <Button variant="contained" onClick={handleSave}>
            Save{" "}
          </Button>
          <Button variant="contained" color="error">
            Cancel
          </Button>
        </Box>

        <Popover
          open={Boolean(anchorEl)}
          anchorEl={anchorEl}
          onClose={() => setAnchorEl(null)}
          anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        >
          <NewVendor values={{ setOpenVendor: setAnchorEl }} />
        </Popover>
      </Stack>
    </Grow>
  );
};

const Expenses = () => {
  const dispatch = useDispatch();
  const { isLoading, data, isError } = useGetPurchasesQuery(undefined, {
    refetchOnFocus: true,
    refetchOnReconnect: true,
    refetchOnMountOrArgChange: true,
    pollingInterval: 30000,
    skipPollingIfUnfocused: true,
  });

  const cols = [
    {
      field: "date",
      headerName: "Date",
      flex: 1,
      valueGetter: (value) => dayjs(value, "YYYY-MM-DD").format("DD MMM YYYY"),
    },
    { field: "time", headerName: "Time", flex: 1 },
    {
      field: "purchase_ref",
      headerName: "Expense",
      flex: 1,
      valueFormatter: (value) => value.toUpperCase(),
    },
    {
      field: "purchase_order",
      headerName: "P.O",
      flex: 1,
      valueFormatter: (value) => value?.order_ref.toUpperCase(),
    },
    {
      field: "bill",
      headerName: "Bill",
      flex: 1,
      valueFormatter: (value) => value?.order_ref.toUpperCase(),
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

  const handleNewPurchase = () => {
    dispatch(updatePurchaseDrawer("sale"));
    dispatch(openSecondaryDrawer(true));
  };

  return (
    <Stack>
      <RightDrawer />
      <Stack rowGap={1}>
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
            onClick={handleNewPurchase}
            startIcon={<Add />}
            disabled={true}
          >
            new purchase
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

const Orders = () => {
  const { rtk_params } = useSelector((state) => state.commons);
  const [value, setValue] = useState(0);
  const [current_order, setCurrentOrder] = useState(null);
  const { isLoading, data, isError } = useGetPurchaseOrdersQuery(
    undefined,
    rtk_params
  );
  const dispatch = useDispatch();

  const cols = [
    {
      field: "date",
      headerName: "Date",
      flex: 1,
      valueFormatter: (value) =>
        dayjs(value, "YYYY-MM-DD").format("DD MMM YYYY"),
    },
    {
      field: "time",
      headerName: "Time",
      flex: 1,
      valueFormatter: (value) => dayjs(value, "HH:mm:ss").format("HH:mm:ss"),
    },
    {
      field: "order_ref",
      headerName: "Order Ref",
      flex: 1,
      valueFormatter: (value) => value?.toUpperCase(),
    },
    {
      field: "user",
      headerName: "Vendor",
      valueGetter: (value) => `${value?.first_name} ${value?.last_name}`,
      flex: 1,
    },

    {
      field: "due_date",
      flex: 1,
      headerName: "Due",
      valueGetter: (value, row) => {
        return row?.due_on_receipt
          ? "On Receipt"
          : dayjs(value, "YYYY-MM-DD").format("DD MMM YYYY");
      },
    },
    { field: "status", headerName: "Status" },
  ];
  const handleNewOrderClick = () => {
    setValue(1);
  };
  const goHome = () => setValue(0);
  const goBack = () => setValue(value - 1);
  const goForward = () => setValue(value + 1);

  const handleRowClick = (row) => {
    setCurrentOrder(row);
    setValue(2);
  };
  return (
    <Box>
      <CustomTabPanel value={value} index={0}>
        <Stack rowGap={1}>
          <Box display={"flex"} alignItems={"center"} columnGap={2}>
            <Formik>
              <Form>
                <Field component={TextField} label="Search" />
              </Form>
            </Formik>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker label="Search by date" format="DD MMM YYYY" />
            </LocalizationProvider>

            <Box
              ml={"auto"}
              display={"flex"}
              justifyContent={"end"}
              alignItems={"center"}
            >
              <Button
                variant="contained"
                onClick={handleNewOrderClick}
                startIcon={<Add />}
              >
                purchase order
              </Button>
            </Box>
          </Box>
          <Divider />
          <DataGrid
            columns={cols}
            rows={data}
            loading={isLoading}
            onRowClick={({ row }) => handleRowClick(row)}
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
        <Slide in={true} direction="left">
          <Stack rowGap={1}>
            <Box display={"flex"} alignItems={"center"} columnGap={2}>
              <IconButton size="small" onClick={() => setValue(0)}>
                <ArrowBack />
              </IconButton>
              <Box display={"flex"} justifyContent={"center"}>
                <Typography fontWeight={"bold"} color={"primary"}>
                  Purchase Order
                </Typography>
              </Box>
            </Box>
            <Divider />
            <NewOrder back={goHome} />
          </Stack>
        </Slide>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <PurchaseOrderView
          back={goHome}
          purchase_order={current_order}
          goForward={goForward}
        />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        <OrderReception
          back={goBack}
          home={goHome}
          purchase_order={current_order}
        />
      </CustomTabPanel>
    </Box>
  );
};

export const NewExpense = ({ back }) => {
  const { rtk_params } = useSelector((state) => state.commons);
  const { isLoading, isSuccess, data } = useGetAccountsQuery();
  const bills = useGetBillsQuery(undefined, rtk_params);
  const employees = useGetPeopleQuery(undefined, rtk_params);
  const vendors = useGetVendorsQuery(undefined, rtk_params);
  const customers = useGetCustomersQuery(undefined, rtk_params);
  const expense_types = useGetExpenseTransactionDescriptionQuery(
    undefined,
    rtk_params
  );
  const invoices = useGetInvoicesQuery(undefined, rtk_params);
  const order_request = useGetSalesOrdersQuery(undefined, rtk_params);
  const dispatch = useDispatch();
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedBill, setSelectedBill] = useState(null);
  const [items, setItems] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState(undefined);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [expenseType, setExpenseType] = useState(null);
  const [amount, setAmount] = useState(0);
  const users =
    employees.isSuccess && vendors.isSuccess && customers.isSuccess
      ? [].concat(employees.data).concat(vendors.data).concat(employees.data)
      : [];

  const addProduct = (product) => {
    if (items !== null || items.length > 0) {
      setItems([...items, product]);
    } else {
      setItems([product]);
    }
  };

  const handleSave = () => {
    const expense = {
      id: expenses.length,
      expense_date: dayjs().format("DD MMM YYYY"),
      expense_type: expenseType,
      expense_number: `SH-XP-${Math.floor(Math.random() * 1000)}`,
      bill: selectedBill,
      user: selectedUser,
      amount_withdraw: amount,
      account: selectedAccount,
      balance: Number(selectedAccount.account_balance) - Number(amount),
    };

    // debitAccount(account, expense.balance);
  };

  return (
    <Stack rowGap={1} p={2}>
      <Box
        display={"flex"}
        justifyContent={"start"}
        columnGap={1}
        alignItems={"center"}
      >
        <IconButton size="small" onClick={() => back()}>
          <ArrowBack />
        </IconButton>
        <Typography color={"primary"}>New Expense</Typography>
      </Box>
      <Divider />
      <Box display={"flex"} columnGap={2} alignItems={"center"}>
        <Autocomplete
          fullWidth
          disabled={expense_types.isLoading}
          value={expenseType}
          options={expense_types.isSuccess ? expense_types.data : []}
          getOptionKey={(option) => option.id}
          getOptionLabel={(option) => option.transaction_description}
          onChange={(evnt, value) => {
            setExpenseType(value);
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              fullWidth
              placeholder="Select expense type"
              label="Expense Type"
            />
          )}
        />
      </Box>
      <Grid container spacing={1}>
        <Grid item xs={6}>
          <Autocomplete
            fullWidth
            disabled={isLoading}
            value={selectedAccount}
            options={isSuccess ? data : []}
            getOptionKey={(option) => option.id}
            getOptionLabel={(option) => option.account_name}
            onChange={(e, v) => setSelectedAccount(v)}
            renderInput={(params) => (
              <TextField
                {...params}
                fullWidth
                placeholder="Account"
                label="Source Account"
              />
            )}
          />
        </Grid>

        {expenseType?.transaction_description.toLowerCase() ==
          "to another account" && (
          <Grid item xs={6}>
            <Autocomplete
              fullWidth
              disabled={isLoading}
              value={selectedAccount}
              options={isSuccess ? data : []}
              getOptionKey={(option) => option.id}
              getOptionLabel={(option) => option.account_name}
              onChange={(e, v) => setSelectedAccount(v)}
              renderInput={(params) => (
                <TextField {...params} fullWidth label="Destination Account" />
              )}
            />
          </Grid>
        )}
      </Grid>
      <Box display={"flex"} columnGap={2} alignItems={"center"}>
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
            <TextField
              {...params}
              fullWidth
              placeholder="Select user"
              label="User"
            />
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
          options={order_request.isSuccess ? order_request.data : []}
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
      <Box display={"flex"}>
        <Button
          variant="text"
          startIcon={<AttachFile />}
          component="label"
          endIcon={<CloudUpload />}
        >
          Attach a file
          <VisuallyHiddenInput type="file" />
        </Button>
      </Box>
      <Divider />
      <TextField
        label="Amount"
        value={amount}
        onChange={(e) => {
          setAmount(e.target.value);
        }}
      />
      <TextField multiline minRows={1} maxRows={1} label="comments" />

      <Divider />
      <Box
        display={"flex"}
        alignItems={"center"}
        columnGap={2}
        justifyContent={"flex-end"}
      >
        <Button variant="contained">Draft</Button>
        <LoadingButton variant="contained" onClick={handleSave}>
          Approve and Save
        </LoadingButton>
      </Box>
    </Stack>
  );
};

export const NewOrder = ({ back }) => {
  const { rtk_params } = useSelector((state) => state.commons);
  const [isRecurrent, setIsrecurrent] = useState(false);
  const [onReceipt, setOnReceipt] = useState(false);
  const [deliveryDate, setDeliveryDate] = useState(
    dayjs().format("DD MMM YYYY")
  );
  const [issue_date, setIssuedate] = useState(dayjs().format("DD MMM YYYY"));
  const dispatch = useDispatch();
  const vendors = useGetVendorsQuery(undefined, rtk_params);
  const [selectedUser, setSelectedUser] = useState(null);

  const items_req = useGetItemsQuery(undefined, rtk_params);
  const products_req = useGetProductsQuery(undefined, rtk_params);
  const [addPurchaseOrder, add_purchase_order_req] =
    useAddPurchaseOrderMutation();
  const handleCancel = () => {};

  const changedQuantity = (stale_values, quantity) => {
    const { product, price, amount } = stale_values;
    const total = price * quantity;

    const update_item = {
      product,
      price,
      quantity,
      amount: total,
    };
    return update_item;
  };

  const changedItemQuantity = (stale_values, quantity) => {
    const { item, price, amount } = stale_values;
    const total = price * quantity;

    const update_item = {
      item,
      price,
      quantity,
      amount: total,
    };
    return update_item;
  };

  const onSubmit = (values) => {
    const valued_products = values.products.filter((item) => item.amount != 0);
    const clean_products = valued_products.map((item) => {
      return {
        quantity: item.quantity,
        product: item.product.id,
        price: item.price,
      };
    });

    const valued_items = values.items.filter((item) => item.amount != 0);
    const clean_items = valued_items.map((item) => {
      return {
        quantity: item.quantity,
        item: item.item.id,
        price: item.price,
      };
    });

    const newPurchaseOrder = {
      due_date: dayjs(deliveryDate, "DD MMM YYYY").format("YYYY-MM-DD"),
      issue_date: dayjs(issue_date, "DD MMM YYYY").format("YYYY-MM-DD"),
      user: selectedUser.id,
      comment: values.comment,
      products: clean_products,
      items: clean_items,
      due_on_receipt: onReceipt,
      recurrent: isRecurrent,
    };

    console.log(newPurchaseOrder);

    addPurchaseOrder(newPurchaseOrder)
      .unwrap()
      .then(
        () =>
          dispatch(
            updateMessage({
              severity: "success",
              message: "Order added successfully",
            })
          ),
        () =>
          dispatch(
            updateMessage({
              severity: "error",
              message: "Order creation failed!",
            })
          )
      )
      .catch(() =>
        dispatch(
          updateMessage({
            severity: "error",
            message: "Order creation failed!",
          })
        )
      );
  };
  return (
    <Grow in={true}>
      <Stack p={2}>
        <Stack rowGap={1}>
          <Divider />
          <Box display={"flex"} columnGap={2} alignItems={"center"}>
            <Autocomplete
              fullWidth
              disablePortal
              disabled={vendors.isLoading}
              value={selectedUser ? selectedUser : null}
              options={vendors.isSuccess ? vendors.data : []}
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
                  label="Vendor"
                />
              )}
            />
          </Box>
          <Box display={"flex"} columnGap={2} alignItems={"center"}>
            <FormControlLabel
              label="Due on receipt"
              control={
                <Checkbox
                  size="small"
                  checked={onReceipt}
                  onClick={() => setOnReceipt(!onReceipt)}
                />
              }
            />
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                onChange={(val, ctxt) =>
                  setIssuedate(dayjs(val).format("DD MMM YYYY"))
                }
                value={dayjs(issue_date, "DD MMM YYYY")}
                label="Issue date"
                disablePast
                format="DD MMM YYYY"
              />
              <DatePicker
                onChange={(val, ctxt) =>
                  setDeliveryDate(dayjs(val).format("DD MMM YYYY"))
                }
                disabled={onReceipt}
                value={dayjs(deliveryDate, "DD MMM YYYY")}
                label="Expected delivery date"
                disablePast
                format="DD MMM YYYY"
              />
            </LocalizationProvider>
          </Box>
          <Box display={"flex"} columnGap={2} alignItems={"center"}>
            <FormControlLabel
              label="Reccuring"
              control={
                <Checkbox
                  size="small"
                  checked={isRecurrent}
                  onClick={() => setIsrecurrent(!isRecurrent)}
                />
              }
            />
          </Box>
          <Box display="flex">
            <Button variant="text" component="label" endIcon={<CloudUpload />}>
              Add vendor's quote (optional)
              <VisuallyHiddenInput type="file" />
            </Button>
          </Box>

          <Divider />
          <Formik
            initialValues={{
              comment: "",
              products: [{ product: "", price: 0, quantity: 0, amount: 0 }],
              items: [{ item: "", price: 0, quantity: 0, amount: 0 }],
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
                                <Grid item xs={4}>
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
                                  <Field name={`products[${index}].price`}>
                                    {({ field, form }) => {
                                      const item = form.values.products[index];
                                      return (
                                        <TextField
                                          label={"Price"}
                                          value={field.value}
                                          onChange={(e) => {
                                            props.replace(index, {
                                              ...item,
                                              price: Number(
                                                e.target.value.trim()
                                              ),
                                              amount:
                                                Number(e.target.value.trim()) *
                                                item.quantity,
                                            });
                                          }}
                                        />
                                      );
                                    }}
                                  </Field>
                                </Grid>
                                <Grid item xs={2}>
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
                                    xs={2}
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
                                          price: 0,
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
                        <Typography fontWeight={"bold"} color={"textSecondary"}>
                          Sub total
                        </Typography>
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
                              <Typography
                                fontWeight={"bold"}
                                color={"textSecondary"}
                              >
                                {total}
                              </Typography>
                            );
                          }}
                        </Field>
                      </Grid>
                    </Grid>
                  </Grid>
                  <Grid
                    item
                    xs={12}
                    display={"flex"}
                    flexDirection={"column"}
                    rowGap={1}
                  >
                    <Typography color={"primary"}>Items</Typography>
                    <Divider />
                    <FieldArray name="items">
                      {(props) => {
                        const { push, remove, form } = props;
                        const { items } = form.values;
                        return (
                          <Stack rowGap={1}>
                            {items.map((item, index) => (
                              <Grid
                                container
                                spacing={0.5}
                                key={`item${index}`}
                              >
                                <Grid item xs={4}>
                                  <Field name={`items[${index}].item`}>
                                    {({ field, form }) => (
                                      <Autocomplete
                                        fullWidth
                                        disablePortal
                                        onChange={(e, v) => {
                                          let updated_vals = {
                                            ...form.values.items[index],
                                            item: v,
                                          };
                                          props.replace(index, updated_vals);
                                        }}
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
                                            label="item"
                                          />
                                        )}
                                      />
                                    )}
                                  </Field>
                                </Grid>
                                <Grid item xs={2}>
                                  <Field name={`items[${index}].price`}>
                                    {({ field, form }) => {
                                      const item = form.values.items[index];
                                      return (
                                        <TextField
                                          label={"Price"}
                                          value={field.value}
                                          onChange={(e) => {
                                            props.replace(index, {
                                              ...item,
                                              price: Number(
                                                e.target.value.trim()
                                              ),
                                              amount:
                                                Number(e.target.value.trim()) *
                                                item.quantity,
                                            });
                                          }}
                                        />
                                      );
                                    }}
                                  </Field>
                                </Grid>
                                <Grid item xs={2}>
                                  <Field name={`items[${index}].quantity`}>
                                    {({ field, form }) => {
                                      const current_list_item =
                                        form.values.items[index];
                                      return (
                                        <TextField
                                          label={"Quantity"}
                                          onChange={(e) => {
                                            let q = Number(
                                              e.target.value.trim()
                                            );
                                            const updated_obj =
                                              changedItemQuantity(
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
                                  <Field name={`items[${index}]`}>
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

                                {index + 1 == form.values.items.length && (
                                  <Grid
                                    item
                                    xs={2}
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
                                          item: "",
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
                        <Typography fontWeight={"bold"} color={"textSecondary"}>
                          Sub total
                        </Typography>
                      </Grid>
                      <Grid
                        item
                        xs={2}
                        display={"flex"}
                        justifyContent={"center"}
                      >
                        <Field name={`items`}>
                          {({ field, form }) => {
                            let total = 0;
                            field.value.forEach((ele) => {
                              total += ele.amount;
                            });
                            return (
                              <Typography
                                fontWeight={"bold"}
                                color={"textSecondary"}
                              >
                                {total}
                              </Typography>
                            );
                          }}
                        </Field>
                      </Grid>
                    </Grid>
                  </Grid>
                  <Grid item xs={12}>
                    <Grid container>
                      <Grid item xs={6}></Grid>
                      <Grid item xs={2}>
                        <Typography fontWeight={"bold"} color={"primary"}>
                          Grand total
                        </Typography>
                      </Grid>
                      <Grid
                        item
                        xs={2}
                        display={"flex"}
                        justifyContent={"center"}
                      >
                        <Field name={`items`}>
                          {({ field, form }) => {
                            let total = 0;
                            field.value.forEach((ele) => {
                              total += ele.amount;
                            });
                            form.values.products.forEach(
                              (elmt) => (total += elmt.amount)
                            );
                            return (
                              <Typography fontWeight={"bold"} color={"primary"}>
                                {total}
                              </Typography>
                            );
                          }}
                        </Field>
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
                <Field name="comment">
                  {({ field }) => (
                    <TextField {...field} fullWidth label="Comment" />
                  )}
                </Field>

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
                    loading={add_purchase_order_req.isLoading}
                    variant="contained"
                    type="submit"
                  >
                    Approve and save
                  </LoadingButton>
                </Box>
              </Stack>
            </Form>
          </Formik>
        </Stack>
      </Stack>
    </Grow>
  );
};

function PurchaseOrderView({ back, purchase_order, goForward }) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const [anchorEl, setAnchorEl] = useState(null);

  const [updateOrder, update_resp] = useUpdatePurchaseOrderMutation();

  const product_cols = [
    {
      field: "product",
      headerName: "Product",
      flex: 2,
      valueFormatter: (value) => value.product_name,
    },
    {
      field: "product_code",
      headerName: "CODE",
      flex: 1,
      valueFormatter: (value, row) => row.product.product_code,
    },
    {
      field: "price",
      headerName: "Price",
      flex: 1,
    },
    {
      field: "quantity",
      headerName: "Quantity",
      flex: 1,
    },
    {
      field: "sub_total",
      headerName: "Sub total",
      flex: 1,
      valueGetter: (value, row) => {
        return row.price ? row.price * row.quantity : 0;
      },
    },
  ];

  const handleReception = () => {
    goForward();
  };
  const handleReject = () => {
    const data = {
      id: purchase_order.id,
      body: {
        status: "Rejected",
      },
    };
    updateOrder(data)
      .unwrap()
      .then(
        () =>
          dispatch(
            updateMessage({
              severity: "success",
              message: `Purchase Order ${purchase_order.order_ref}  updated successfully`,
            })
          ),
        () =>
          dispatch(
            updateMessage({
              severity: "error",
              message: "Order update failed!",
            })
          )
      )
      .catch(() =>
        dispatch(
          updateMessage({
            severity: "error",
            message: "Order update failed!",
          })
        )
      );
  };
  const handleApprove = () => {
    const data = {
      id: purchase_order.id,
      body: {
        status: "Approved",
      },
    };
    updateOrder(data)
      .unwrap()
      .then(
        () =>
          dispatch(
            updateMessage({
              severity: "success",
              message: `Purchase Order ${purchase_order.order_ref}  updated successfully`,
            })
          ),
        () =>
          dispatch(
            updateMessage({
              severity: "error",
              message: "Order update failed!",
            })
          )
      )
      .catch(() =>
        dispatch(
          updateMessage({
            severity: "error",
            message: "Order update failed!",
          })
        )
      );
  };
  const handleEdit = () => {};
  const handleDelete = () => {};
  return (
    <Grow in={true}>
      <Stack rowGap={1}>
        <Backdrop in={update_resp.isLoading} />
        <Box
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
        >
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            columnGap={2}
          >
            <IconButton size="small" onClick={() => back()}>
              <ArrowBack />
            </IconButton>
            <Typography fontWeight={"bold"} color={"primary"}>
              Purchase Order {purchase_order.order_ref?.toUpperCase()}
            </Typography>
          </Box>
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            columnGap={1}
          >
            <Button variant="contained" onClick={(e) => setAnchorEl(e.target)}>
              Action
            </Button>
            <Popover
              anchorEl={anchorEl}
              onClose={() => setAnchorEl(null)}
              onClick={() => setAnchorEl(null)}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              open={Boolean(anchorEl)}
            >
              <Stack rowGap={0.5} p={1}>
                <List dense>
                  <ListItemButton
                    onClick={handleReception}
                    disabled={purchase_order.status !== "Approved"}
                  >
                    <ListItemIcon>
                      <ReceiptLong color="primary" fontSize="small" />
                    </ListItemIcon>
                    Receipts
                  </ListItemButton>
                  <ListItemButton
                  // onClick={handleReception}
                  >
                    <ListItemIcon>
                      <ContentCopy color="primary" fontSize="small" />
                    </ListItemIcon>
                    Copy
                  </ListItemButton>
                  <ListItemButton
                    disabled={purchase_order.status !== "Pending"}
                  >
                    <ListItemIcon>
                      <Edit color="primary" fontSize="small" />
                    </ListItemIcon>
                    Edit
                  </ListItemButton>
                  <ListItemButton
                    onClick={handleApprove}
                    disabled={purchase_order.status !== "Pending"}
                  >
                    <ListItemIcon>
                      <CheckCircle color="success" fontSize="small" />
                    </ListItemIcon>
                    Approve
                  </ListItemButton>
                  <ListItemButton
                    onClick={handleReject}
                    disabled={purchase_order.status !== "Pending"}
                  >
                    <ListItemIcon>
                      <CancelOutlined color="error" fontSize="small" />
                    </ListItemIcon>
                    Reject
                  </ListItemButton>
                  <ListItemButton
                    onClick={handleDelete}
                    disabled={purchase_order.status !== "Pending"}
                  >
                    <ListItemIcon>
                      <DeleteForeverOutlined color="error" fontSize="small" />
                    </ListItemIcon>
                    Delete
                  </ListItemButton>
                </List>
              </Stack>
            </Popover>
          </Box>
        </Box>
        <Divider />
        <Grid container spacing={1}>
          <Grid item xs={6}>
            {" "}
            <ListItemText primary={purchase_order.date} secondary="created" />
            <ListItemText
              primary={`${purchase_order.user.first_name} ${purchase_order.user.last_name}`}
              secondary="vendor"
            />
          </Grid>
          <Grid
            item
            xs={6}
            display={"flex"}
            flexDirection={"column"}
            alignItems={"end"}
          >
            <Stack>
              <ListItemText
                primary={purchase_order.due_date}
                secondary="delivery date"
              />

              <Chip
                size="small"
                label={purchase_order.status}
                color={
                  purchase_order.status == "Pending"
                    ? "warning"
                    : purchase_order.status == "Approved"
                    ? "success"
                    : "error"
                }
              />
            </Stack>
          </Grid>
        </Grid>
        <Typography color={"primary"}>Products</Typography>
        {Boolean(purchase_order.products.length) ? (
          <DataGrid
            columns={product_cols}
            rows={purchase_order.products}
            hideFooter
            slotProps={{
              loadingOverlay: {
                variant: "skeleton",
                noRowsVariant: "skeleton",
              },
            }}
          />
        ) : (
          <Box display={"flex"} py={3} justifyContent={"center"}>
            <Typography variant="body2" color={"textSecondary"}>
              No products
            </Typography>
          </Box>
        )}
        <Typography color={"primary"}>Items</Typography>
        {Boolean(purchase_order.items.length) ? (
          <DataGrid
            columns={product_cols}
            rows={purchase_order.items}
            hideFooter
            slotProps={{
              loadingOverlay: {
                variant: "skeleton",
                noRowsVariant: "skeleton",
              },
            }}
          />
        ) : (
          <Box display={"flex"} py={3} justifyContent={"center"}>
            <Typography variant="body2" color={"textSecondary"}>
              No items
            </Typography>
          </Box>
        )}
        <Stack
          display={"flex"}
          p={2}
          border={`1px solid ${theme.palette.text.secondary}`}
          borderRadius={theme.shape.borderRadius}
        >
          <Typography variant="body2" color={"textSecondary"}>
            Comments
          </Typography>
          <Typography variant="body2" color={"textPrimary"}>
            {purchase_order.comment ? purchase_order.comment : "None"}
          </Typography>
        </Stack>
      </Stack>
    </Grow>
  );
}

const OrderReception = ({ back, purchase_order }) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const [anchorEl, setAnchorEl] = useState(null);
  const [receivedProducts, setReceivedProducts] = useState([]);
  const [receivedItems, setReceivedItems] = useState([]);

  const [processReception, resp] = useAddPurchasOrderReceiptMutation();

  const [updateOrder, update_resp] = useUpdatePurchaseOrderMutation();

  const product_cols = [
    {
      field: "product",
      headerName: "Product",
      flex: 2,
      valueFormatter: (value) => value.product_name,
    },
    {
      field: "product_code",
      headerName: "CODE",
      flex: 1,
      valueFormatter: (value, row) => row.product.product_code,
    },
    {
      field: "price",
      headerName: "Price",
      flex: 1,
    },
    {
      field: "quantity",
      headerName: "Quantity",
      flex: 1,
    },

    {
      field: "quantity_received",
      headerName: "Received",
      flex: 1,
      editable: true,
    },
    {
      field: "quantity_rejected",
      headerName: "Rejected",
      flex: 1,
      editable: true,
    },
    {
      field: "subtotal",
      headerName: "Amount",
      flex: 1,
      valueGetter: (value, row) =>
        row.quantity_received ? row.quantity_received * row.price : 0,
    },
  ];

  const handleRowEditStop = (rowParams, evnt) => {};

  const handleRowUpdate = (newRow, oldRow) => {
    if (Boolean(receivedProducts.length)) {
      if (receivedProducts.some((p) => p.id == newRow.id)) {
        const updated_prod_list = receivedProducts.map((product) => {
          return product.id == newRow.id
            ? {
                id: newRow.id,
                received: newRow.quantity_received,
                rejected: newRow.quantity_rejected,
              }
            : product;
        });
        setReceivedProducts(updated_prod_list);
      } else {
        const prd = [
          ...receivedProducts,
          {
            id: newRow.id,
            received: newRow.quantity_received,
            rejected: newRow.quantity_rejected,
          },
        ];
        setReceivedProducts(prd);
      }
    } else {
      setReceivedProducts([
        {
          id: newRow.id,
          received: newRow.quantity_received,
          rejected: newRow.quantity_rejected,
        },
      ]);
    }
  };

  const handleProcess = () => {
    const reception = {
      po_id: purchase_order.id,
      products: receivedProducts,
      items: receivedItems,
    };
    console.log(reception);
    processReception(reception)
      .unwrap()
      .then(
        () => {
          dispatch(
            updateMessage({
              severity: "success",
              message: "Receipt was successfully",
            })
          );
        },
        (error) => {
          dispatch(
            updateMessage({
              severity: "error",
              message: "Receipt creation failed",
            })
          );
        }
      )
      .catch((error) =>
        dispatch(
          updateMessage({
            severity: "error",
            message: "Receipt creation failed",
          })
        )
      );
  };

  // const apiRef = useGridApiRef();
  return (
    <Grow in={true}>
      <Stack rowGap={1}>
        <Backdrop in={update_resp.isLoading} />
        <Box
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
        >
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            columnGap={2}
          >
            <IconButton size="small" onClick={() => back()}>
              <ArrowBack />
            </IconButton>
            <Typography fontWeight={"bold"} color={"primary"}>
              Purchase Order {purchase_order.order_ref?.toUpperCase()}
            </Typography>
          </Box>
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            columnGap={1}
          ></Box>
        </Box>
        <Divider />
        <Grid container spacing={1}>
          <Grid item xs={6}>
            {" "}
            <ListItemText primary={purchase_order.date} secondary="created" />
            <ListItemText
              primary={`${purchase_order.user.first_name} ${purchase_order.user.last_name}`}
              secondary="vendor"
            />
          </Grid>
          <Grid
            item
            xs={6}
            display={"flex"}
            flexDirection={"column"}
            alignItems={"end"}
          >
            <Stack>
              <ListItemText
                primary={purchase_order.due_date}
                secondary="delivery date"
              />

              <Chip
                size="small"
                label={purchase_order.status}
                color={
                  purchase_order.status == "Pending"
                    ? "warning"
                    : purchase_order.status == "Approved"
                    ? "success"
                    : "error"
                }
              />
            </Stack>
          </Grid>
        </Grid>

        {Boolean(purchase_order.products.length) && (
          <Stack rowGap={1}>
            <Typography color={"primary"}>Products</Typography>
            <DataGrid
              columns={product_cols}
              editMode="row"
              rows={purchase_order.products}
              hideFooter
              processRowUpdate={handleRowUpdate}
              onRowEditStop={handleRowEditStop}
              slotProps={{
                loadingOverlay: {
                  variant: "skeleton",
                  noRowsVariant: "skeleton",
                },
              }}
            />
          </Stack>
        )}

        {Boolean(purchase_order.items.length) && (
          <Stack rowGap={1}>
            <Typography color={"primary"}>Items</Typography>
            <DataGrid
              columns={product_cols}
              rows={purchase_order.items}
              hideFooter
              slotProps={{
                loadingOverlay: {
                  variant: "skeleton",
                  noRowsVariant: "skeleton",
                },
              }}
            />
          </Stack>
        )}
        <Box display={"flex"}>
          <Button variant="text" component="label" endIcon={<CloudUpload />}>
            Delivery note
            <VisuallyHiddenInput type="file" />
          </Button>
        </Box>
        <Box display={"flex"}>
          <Button variant="text" component="label" endIcon={<CloudUpload />}>
            Vendor invoice
            <VisuallyHiddenInput type="file" />
          </Button>
        </Box>
        <FormControlLabel
          label="Return Material Authorization (RMA)"
          control={<Checkbox size="small" />}
        />
        <Stack display={"flex"} p={2}>
          <Typography variant="body2" color={"textSecondary"}>
            Comment
          </Typography>
          <TextField />
        </Stack>
        <LoadingButton
          variant="contained"
          onClick={handleProcess}
          loading={resp.isLoading}
        >
          Process
        </LoadingButton>
      </Stack>
    </Grow>
  );
};

const BillView = (props) => {
  const { current_bill } = useSelector((state) => state.accounts);
  const { user, date, due_date, bill_ref, status, purchase_order } =
    current_bill;
  const [open, setOpen] = useState(false);
  return (
    <Stack rowGap={1} p={2}>
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Typography>Bill {bill_ref}</Typography>

        <Box display={"flex"} justifyContent={"end"} alignItems={"center"}>
          <Tooltip title="print">
            <IconButton size="small">
              <Print fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="share">
            <IconButton size="small">
              <Share fontSize="small" />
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
            <CommonHeaders />
            <Divider />
            <Box display={"flex"} justifyContent={"space-between"}>
              <Stack display={"flex"} rowGap={1} alignItems={"start"}>
                <Typography variant="body2">
                  Ref Number : {bill_ref?.toUpperCase()}
                </Typography>
                <Chip
                  label={status}
                  size="small"
                  color={status === "Pending" ? "error" : "success"}
                />
              </Stack>

              <Stack display={"flex"} rowGap={1} alignItems={"start"}>
                <Typography variant="body2">Date created : {date}</Typography>
                <Typography variant="body2">
                  Due date :{" "}
                  {Boolean(due_date)
                    ? dayjs(due_date, "YYYY-MM-DD").format("DD MMM YYYY")
                    : "On receipt"}
                </Typography>
              </Stack>
            </Box>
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
                  PURCHASE ORDER :{" "}
                  {purchase_order?.purchase_order_ref.toUpperCase()}
                </Typography>
              </Grid>
            </Grid>
            {/* <Box display={"flex"} justifyContent={"center"}>
                <Typography
                  fontWeight={"bold"}
                  color={"textSecondary"}
                  variant="body2"
                >
                  Products
                </Typography>
              </Box> */}
          </Stack>
          <Button
            variant="contained"
            onClick={(e) => {
              setOpen(!open);
            }}
          >
            Make payment
          </Button>
          <Grow in={open}>
            <Box>
              <PurchaseOrderPayMent order={order} />
            </Box>
          </Grow>
        </CardContent>
      </Card>
    </Stack>
  );
};

const BillPayment = (props) => {
  const { accounts } = useContext();
  const { ref_number, amount } = props.bill;
  const [account, setAccount] = useState();
  const [payment, setPayment] = useState("full");
  const [amountPayable, setAmountPayable] = useState(amount);
  const [refNumber, setRefNumber] = useState("");
  return (
    <Stack p={2} rowGap={1}>
      <Box display={"flex"} justifyContent={"center"}>
        <Typography>Bill Payment</Typography>
      </Box>
      <Divider />
      <Typography>Bill {ref_number}</Typography>
      <Typography>Amount : {amount}</Typography>
      <Box display={"flex"} justifyContent={"space-between"} columnGap={2}>
        <Select
          value={account}
          sx={{ width: "80%" }}
          onChange={(e) => setAccount(e.target.value)}
        >
          {accounts.map((account) => {
            return <MenuItem value={account}>{account.account_name}</MenuItem>;
          })}
        </Select>
        <Tooltip title="new account">
          <IconButton>
            <AddCircle />
          </IconButton>
        </Tooltip>
      </Box>

      <RadioGroup
        row
        aria-labelledby="-row-radio-buttons-label"
        name="rowradio-buttons-group"
        value={payment}
        onChange={(e) => {
          if (e.target.value === "full") {
            setAmountPayable(amount);
          } else {
            setAmountPayable(0);
          }
          setPayment(e.target.value);
        }}
      >
        <FormControlLabel
          value="full"
          control={<Radio />}
          label="Full payment"
        />
        <FormControlLabel
          value="partial"
          control={<Radio />}
          label="Partial Payment"
        />
      </RadioGroup>
      <TextField
        label="Reference"
        placeholder="enter reference number"
        value={refNumber}
        onChange={(e) => setRefNumber(e.target.value)}
      />
      <TextField
        placeholder="amount"
        label="Amount"
        variant="standard"
        value={amountPayable}
        onChange={(e) => setAmountPayable(e.target.value)}
      />
      <Button variant="contained">Pay</Button>
    </Stack>
  );
};

export const NewVendor = (props) => {
  const dispatch = useDispatch();
  const [addVendor, add_vendor_request] = useAddVendorMutation();

  const initialValues = {
    username: "",
    first_name: "",
    last_name: "",
    email: "",
    primary_phone: "",
    id_number: "",
  };
  const onSubmit = (values, helpers) => {
    addVendor(values)
      .unwrap()
      .then(
        (res) =>
          dispatch(
            updateMessage({
              severity: "success",
              message: "Vendor creation success",
            })
          ),
        (res) =>
          dispatch(
            updateMessage({
              severity: "error",
              message: "Vendor creation error",
            })
          )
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
          New Vendor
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
                    console.log(form.errors);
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
              loading={add_vendor_request.isLoading}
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

function PurchaseOrderPayMent({ order }) {
  const theme = useTheme();
  const { current_user } = useSelector((state) => state.commons);
  const [openPayments, setOpenPayments] = useState(false);
  const [cheque, setCheque] = useState(null);
  const [successMobilePayment, setSuccessMobilePayment] = useState(false);
  const { isLoading, isSuccess, data, isError, error } =
    useGetPaymentModesQuery(undefined, {
      refetchOnMountOrArgChange: true,
      pollingInterval: 60000,
      skipPollingIfUnfocused: true,
    });
  const [selectedMode, setSelectedMode] = useState(
    isSuccess && data.length ? data[0] : ""
  );

  //get invoices
  const payments_res = useGetOurchaseOrderPaymentsQuery(order.id, {
    refetchOnMountOrArgChange: true,
    refetchOnFocus: true,
    pollingInterval: 60000,
    skipPollingIfUnfocused: true,
  });

  const order_items_res = useGetPurchaseOrderItemsQuery(order.id, {
    refetchOnMountOrArgChange: true,
    refetchOnFocus: true,
  });

  const [addPayment, pay_response] = useAddTransactionMutation();

  const cols = [
    {
      field: "store_product",
      headerName: "Item",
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
      valueGetter: (value, row) => row.product.product_price * row.quantity,
    },
  ];

  const get_total = () => {
    if (order_items_res.isSuccess) {
      let total = 0;
      if (!Boolean(order_items_res.data?.length)) {
        return 0;
      } else {
        order_items_res.data.forEach((element) => {
          total += element.product.product_price * element.quantity;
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
              <Typography fontWeight={"bold"} color="primary">
                Total amount : Ksh. {get_total()}
              </Typography>
            </Grid>
            <Grid item xs={4}>
              <Typography fontWeight={"bold"} color="primary">
                Total Paid : Ksh. {get_total_payments()}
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
                <ListItemText
                  key={pay.id}
                  primary={`Payment ${pay.payment_ref.toUpperCase()}`}
                  secondary={`Ksh. ${pay.amount}`}
                />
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

function OtherExpense() {
  const dispatch = useDispatch();
  const [value, setValue] = useState(0);
  const { isLoading, isSuccess, isError, data } = useGetAccountsQuery();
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

  const goBack = () => setValue(0);
  return (
    <Box>
      <CustomTabPanel value={value} index={0}>
        <Stack rowGap={1}>
          <Box display={"flex"} alignItems={"center"} columnGap={2}>
            <Formik>
              <Form>
                <Field component={TextField} label="Search" />
              </Form>
            </Formik>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker label="Search by date" format="DD MMM YYYY" />
            </LocalizationProvider>

            <Box
              ml={"auto"}
              display={"flex"}
              justifyContent={"flex-end"}
              px={2}
            >
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => setValue(1)}
              >
                Expense
              </Button>
            </Box>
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
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <NewExpense back={goBack} />
      </CustomTabPanel>
    </Box>
  );
}
