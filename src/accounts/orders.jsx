import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Collapse,
  Divider,
  FormControl,
  Grid,
  Grow,
  IconButton,
  InputLabel,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Select,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import { useState } from "react";
import {
  ArrowBack,
  ArrowDropDown,
  ArrowDropUp,
  Cancel,
  CancelOutlined,
  CheckCircle,
  MoreVert,
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { DataGrid } from "@mui/x-data-grid";
import { RightDrawer } from "../globalComponents/rightdrawer";
import { updatePurchaseDrawer } from "../redux/accounts";
import { openSecondaryDrawer, updateMessage } from "../redux/commons";
import { updateSelectedOrder } from "../redux/restaurant";
import { a11yProps } from "../globalComponents/tabset";
import {
  useAddTransactionMutation,
  useGetPaymentModesQuery,
  useGetSalesOrderInvoiceQuery,
  useGetSalesOrderPaymentsQuery,
  useGetSalesOrdersQuery,
  useGetTransactionsQuery,
} from "../redux/api/datafetch";
import { ErrorMessage, Field, Form, Formik, useFormik } from "formik";
import * as Yup from "yup";
import { LoadingButton } from "@mui/lab";
import { getFullUrl } from "../globalComponents/functools";

export default function Orders() {
  const [sort, setSort] = useState("all");
  const { current_user } = useSelector((state) => state.commons);
  const theme = useTheme();
  const dispatch = useDispatch();
  const [value, setValue] = useState(0);

  const cols = [
    {
      field: "date",
      headerName: "Date",
      flex: 1,
    },
    {
      field: "time",
      headerName: "Time",
      flex: 1,
    },
    {
      field: "order_ref",
      headerName: "Order",
      flex: 1,
      valueFormatter: (value) => value.toUpperCase(),
    },
    {
      field: "section",
      headerName: "Section",
      flex: 1,
      valueGetter: (value, row) =>
        row.items ? row.items[0]?.chair?.station?.section?.section_name : "",
    },
    {
      field: "table",
      headerName: "Table",
      flex: 1,
      valueGetter: (value, row) =>
        row.items ? row.items[0]?.chair?.station?.station_title : "",
    },
    {
      field: "employee",
      headerName: "Employee",
      valueGetter: (value, row) => `${value?.first_name}  ${value?.last_name}`,
      flex: 2,
    },
    {
      field: "is_served",
      headerName: "Served",
      flex: 1,
      renderCell: ({ value }) => {
        return (
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            height={"100%"}
            width={"100%"}
          >
            {value ? (
              <CheckCircle
                fontSize="small"
                style={{ color: theme.palette.success.dark }}
              />
            ) : (
              <CancelOutlined
                fontSize="small"
                style={{
                  color: theme.palette.error.dark,
                }}
              />
            )}
          </Box>
        );
      },
    },
    {
      field: "payment_status",
      headerName: "Payment",
      flex: 1,
    },
  ];

  const { isSuccess, isLoading, isError, data, error } = useGetSalesOrdersQuery(
    undefined,
    {
      pollingInterval: 10000,
    }
  );

  const get_sorted_orders = () => {
    if (isSuccess) {
      if (sort == "all") {
        return data;
      } else if (sort == "Pending") {
        return data.filter((order) => order.payment_status == "Pending");
      } else if (sort == "Complete") {
        return data.filter((order) => order.payment_status == "Complete");
      } else {
        return data;
      }
    } else {
      return [];
    }
  };

  const handleRowClick = (row) => {
    dispatch(updateSelectedOrder({ order_id: row.id, order_items: row.items }));
    dispatch(updatePurchaseDrawer("sales_order"));
    dispatch(openSecondaryDrawer(true));
  };

  return (
    <Stack display={"flex"}>
      <RightDrawer />
      <Tabs
        value={value}
        onChange={(event, newValue) => {
          setValue(newValue);
          switch (newValue) {
            case 0:
              setSort("all");
              return;
            case 1:
              setSort("Pending");
              return;
            case 2:
              setSort("Complete");
              return;
            default:
              setSort("all");
              return;
          }
        }}
        scrollButtons
      >
        <Tab label="All" {...a11yProps(0)} />
        <Tab label="Pending" {...a11yProps(1)} />
        <Tab label="Complete" {...a11yProps(2)} />
      </Tabs>
      <Divider />
      <DataGrid
        disableColumnFilter
        disableColumnSorting
        disableColumnMenu
        hideFooterSelectedRowCount
        rows={get_sorted_orders()}
        loading={isLoading}
        columns={cols}
        getRowId={(row) => row.id || Math.random() * 5}
        slotProps={{
          loadingOverlay: {
            variant: "skeleton",
            noRowsVariant: "skeleton",
          },
        }}
        onRowClick={({ row }) => {
          handleRowClick(row);
        }}
      />
    </Stack>
  );
}

export const AccountsOrderViewer = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { current_user } = useSelector((state) => state.commons);
  const order_obj = useSelector((state) => state.restaurant.selected_order);
  const [openPayments, setOpenPayments] = useState(false);
  const [cheque, setCheque] = useState(null);
  const [successMobilePayment, setSuccessMobilePayment] = useState(false);
  const { order_id, order_items } = order_obj;
  const { isLoading, isSuccess, data, isError, error } =
    useGetPaymentModesQuery();
  const [selectedMode, setSelectedMode] = useState(
    isSuccess && data.length ? data[0] : ""
  );

  //get invoices
  const invoice_res = useGetSalesOrderInvoiceQuery(order_id, {
    refetchOnMountOrArgChange: true,
  });

  //get invoices
  const payments_res = useGetSalesOrderPaymentsQuery(order_id, {
    refetchOnMountOrArgChange: true,
    pollingInterval: 20000,
  });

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
      renderCell: ({ value, row }) => (
        <Box
          display={"flex"}
          columnGap={1}
          justifyContent={"start"}
          alignItems={"center"}
          height={"100%"}
        >
          <Avatar
            style={{ height: 25, width: 25 }}
            src={row.product.product_image}
          />
          {row.product.product_name}
        </Box>
      ),
    },

    { field: "quantity", headerName: "Quantity", flex: 1 },
    {
      field: "amount",
      headerName: "Amount",
      flex: 1,
    },
  ];

  const get_total = () => {
    let total = 0;
    if (!Boolean(order_items?.length)) {
      return 0;
    } else {
      order_items.forEach((element) => {
        total += element.amount;
      });
    }
    return total;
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

  const amountForm = useFormik({
    enableReinitialize: true,
    initialValues: adv_init || { amount: 0 },
    validationSchema: Yup.object({
      amount: Yup.number().moreThan(1, "Invalid amount"),
    }),
    onSubmit: (values, helper) => {
      if (values.amount > get_total() - get_total_payments()) {
        helper.setFieldError("amount", "No payments above balance!");
      } else {
        const payment = {
          ...values,
          order: order_id,
          payment_mode: selectedMode.id,
          user: current_user.id,
        };
        console.log(payment);
        addPayment(payment)
          .unwrap()
          .then(
            () => {
              dispatch(
                updateMessage({
                  severity: "success",
                  message: "Payment successul",
                })
              );
            },
            () => {
              dispatch(
                updateMessage({ severity: "error", message: "Payment failed" })
              );
            }
          )
          .catch((err) =>
            dispatch(
              updateMessage({ severity: "error", message: "Payment failed" })
            )
          );
      }
    },
  });

  const number_initialValues = { number: "" };
  const number_validationSchema = Yup.object({
    number: Yup.string()
      .required("* Required")
      .min(10, "Number too short")
      .max(13, "number too long"),
  });
  return (
    <Stack display={"flex"} rowGap={1} px={2}>
      <Box display={"flex"} justifyContent={"end"}>
        <Button
          variant="contained"
          onClick={() => setOpenPayments(!openPayments)}
          endIcon={openPayments ? <ArrowDropUp /> : <ArrowDropDown />}
        >
          Payments
        </Button>
      </Box>
      <Collapse in={openPayments}>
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
                      .filter((mode) => mode.is_income)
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
                  <Typography
                    fontWeight={"bold"}
                    color={theme.palette.error.light}
                  >
                    Balance : Ksh. {get_total() - get_total_payments()}
                  </Typography>
                </Grid>
              </Grid>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  amountForm.handleSubmit(e);
                }}
              >
                <TextField
                  type="number"
                  {...amountForm.getFieldProps("amount")}
                  label="Amount"
                  helperText={
                    amountForm.touched.amount && amountForm.errors.amount
                  }
                />
              </form>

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
                onClick={amountForm.handleSubmit}
                disabled={
                  Boolean(cheque) ||
                  successMobilePayment ||
                  selectedMode?.payment_mode !== "Cash"
                }
              >
                Confirm Payment
              </LoadingButton>
              <Typography fontWeight={"bold"} color="primary">
                Invoice
              </Typography>
              <Divider />
              {invoice_res.isSuccess && invoice_res.data.length ? (
                <List dense>
                  {invoice_res.data.map((inv) => (
                    <ListItemText
                      primary={`Invoice ${inv.invoice_ref}`}
                      secondary={inv.status}
                    />
                  ))}
                </List>
              ) : (
                <Typography fontWeight={"bold"}>None</Typography>
              )}

              <Typography fontWeight={"bold"} color="primary">
                Payments Made
              </Typography>
              <Divider />
              {payments_res.isSuccess && payments_res.data.length ? (
                <List dense>
                  {payments_res.data.map((pay) => (
                    <ListItemText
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
      </Collapse>
      <Divider />
      <DataGrid
        disableColumnFilter
        disableColumnSorting
        disableColumnMenu
        hideFooter
        rows={order_items}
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
