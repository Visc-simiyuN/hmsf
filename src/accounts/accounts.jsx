import {
  Add,
  AddCircle,
  ArrowBack,
  BarChartRounded,
  StackedLineChartRounded,
  ArrowForward,
  ArrowRight,
  ArrowRightAlt,
  ArrowRightOutlined,
  ExpandLess,
  ExpandMore,
  Remove,
  RemoveCircle,
  Settings,
  Tune,
  FilterAltRounded,
  Edit,
} from "@mui/icons-material";
import {
  AppBar,
  Autocomplete,
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardHeader,
  Checkbox,
  Chip,
  Collapse,
  Divider,
  Drawer,
  FormControl,
  FormControlLabel,
  Grid,
  IconButton,
  InputLabel,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  MenuItem,
  Popover,
  Select,
  Stack,
  styled,
  Tab,
  Tabs,
  TextField,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import { useState } from "react";
import { Field, FieldArray, Form, Formik } from "formik";
import { StyledBox, StyledDrawer } from "./components";
import { DataGrid } from "@mui/x-data-grid";
import { NewExpense } from "./purchases";
import { useDispatch, useSelector } from "react-redux";
import { addAccount, updatePurchaseDrawer } from "../redux/accounts";
import { a11yProps, CustomTabPanel } from "../globalComponents/tabset";
import { StyledModal } from "../hotel/components";
import { openSecondaryDrawer } from "../redux/commons";
import { RightDrawer } from "../globalComponents/rightdrawer";
import * as Yup from "yup";
import {
  useGetAccountsQuery,
  useAddAccountMutation,
  useGetAccountTypesQuery,
  useGetPaymentModesQuery,
  useGetAcountTransactionsQuery,
} from "../redux/api/datafetch";
import { LoadingButton } from "@mui/lab";
import { BarChart, LineChart } from "@mui/x-charts";
import { blueGrey, indigo, teal } from "@mui/material/colors";
import { ThemeContext } from "@emotion/react";
import {
  DatePicker,
  LocalizationProvider,
  MobileTimePicker,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import Banking from "../payroll/settings/banking";

export default function AccountsMain() {
  //states
  const theme = useTheme();
  const [value, setValue] = useState(0);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [val, setVal] = useState(0);
  const [showBalances, setShowBalances] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState();

  const handleView = (account) => {
    setSelectedAccount(account);
    setVal(1);
  };

  const handleGoBack = () => setVal(0);

  const { isLoading, isSuccess, isError, data, error } = useGetAccountsQuery(
    undefined,
    { pollingInterval: 20000 }
  );

  const handleCreateAccount = () => {
    dispatch(updatePurchaseDrawer("create_account"));
    dispatch(openSecondaryDrawer(true));
  };

  return (
    <Stack p={2} rowGap={1}>
      <RightDrawer />
      <CustomTabPanel value={val} index={0}>
        <Tabs
          value={value}
          onChange={(event, newValue) => {
            setValue(newValue);
          }}
        >
          <Tab label="Accounts" {...a11yProps(0)} />
          <Tab label="Payment Modes" {...a11yProps(1)} />
        </Tabs>
        <Divider />
        <CustomTabPanel value={value} index={0}>
          <Box
            display={"flex"}
            justifyContent={"flex-end"}
            alignItems={"center"}
            my={2}
            columnGap={2}
          >
            <Button
              variant="contained"
              onClick={() => setShowBalances(!showBalances)}
            >
              {showBalances ? "Hide Balance" : "Show Balance"}
            </Button>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleCreateAccount}
            >
              account
            </Button>
          </Box>
          <Grid container spacing={2}>
            {isSuccess ? (
              data.map((account) => {
                return (
                  <Grid item xs={4} key={account.id}>
                    <CardActionArea onClick={() => handleView(account)}>
                      <Card
                        style={{ backgroundColor: theme.palette.primary.main }}
                      >
                        <CardContent>
                          <ListItemText
                            primaryTypographyProps={{
                              color: theme.palette.primary.contrastText,
                            }}
                            secondaryTypographyProps={{
                              color: theme.palette.secondary.main,
                            }}
                            primary={account.account_name}
                            secondary={account.account_type.account_type}
                          />
                          <Box
                            display={"flex"}
                            alignItems={"center"}
                            columnGap={2}
                            justifyContent={"flex-end"}
                          >
                            {showBalances ? (
                              <Typography color={"secondary"} variant="body2">
                                Ksh. {account.balance}
                              </Typography>
                            ) : (
                              <Typography color={"secondary"} variant="body2">
                                * * * * * *
                              </Typography>
                            )}
                          </Box>
                        </CardContent>
                      </Card>
                    </CardActionArea>
                  </Grid>
                );
              })
            ) : (
              <Stack rowGap={1} mt={2} alignItems={"center"} width={"100%"}>
                <Typography color={"pimary"}>
                  No accounts created yet!
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<AddCircle />}
                  onClick={() => setOpen(true)}
                >
                  new Account
                </Button>
              </Stack>
            )}
          </Grid>
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          <Banking />
        </CustomTabPanel>
      </CustomTabPanel>
      <CustomTabPanel value={val} index={1}>
        <AccountDetails account={selectedAccount} back={handleGoBack} />
      </CustomTabPanel>
    </Stack>
  );
}

export const CreateAccount = () => {
  const banks = [
    "None",
    "KCB",
    "Equity",
    "Family Bank",
    "Safaricom",
    "Airtel",
    "Telkom",
    "Standard Chattered",
    "DTB",
  ];
  const [makePrimary, setMakePrimary] = useState(false);
  const [bank, setBank] = useState(banks[0]);
  const [selectedAccountType, setSelectedAccountType] = useState(null);
  const [addAccount, account_req] = useAddAccountMutation();

  const { isLoading, isSuccess, isError, data, error } =
    useGetAccountTypesQuery();

  //states
  const initialValues = {
    account_name: "",
    account_number: "",
    description: "",
    balance: "",
  };
  const onSubmit = (values) => {
    const account = {
      ...values,
      account_type: selectedAccountType.id,
      bank_name: bank,
      // is_primary: makePrimary,
    };
    addAccount(account);
  };

  const validationSchema = Yup.object({
    account_name: Yup.string().required("* required"),
    account_number: Yup.string().required("* required"),
    description: Yup.string(),
    balance: Yup.string().required("* required"),
  });

  return (
    <Stack p={2}>
      <Box display={"flex"} justifyContent={"start"}>
        <Typography variant="h6" color={"primary"}>
          New Account
        </Typography>
      </Box>
      <Divider />
      <Formik
        initialValues={initialValues}
        onSubmit={onSubmit}
        validationSchema={validationSchema}
      >
        <Form>
          <Stack rowGap={1} p={2}>
            <Autocomplete
              onChange={(ev, val) => setSelectedAccountType(val)}
              fullWidth
              value={selectedAccountType}
              disablePortal
              getOptionLabel={(option) => option.account_type}
              getOptionKey={(option) => option.id}
              options={isSuccess ? data : []}
              renderInput={(params) => (
                <TextField
                  variant="outlined"
                  {...params}
                  label="Account Type"
                />
              )}
            />
            <Autocomplete
              onChange={(ev, val) => setBank(val)}
              fullWidth
              value={bank}
              disablePortal
              freeSolo
              options={banks}
              renderInput={(params) => (
                <TextField
                  variant="outlined"
                  {...params}
                  label="Banking Institution"
                />
              )}
            />
            <Field name="account_name">
              {(props) => {
                const { field, meta, form } = props;
                console.log(form.errors);
                return (
                  <TextField
                    {...field}
                    variant="outlined"
                    id="account_name"
                    label="Account name"
                    helperText={meta.touched && meta.error}
                  />
                );
              }}
            </Field>
            <Field name="account_number">
              {(props) => {
                const { field, meta } = props;
                return (
                  <TextField
                    {...field}
                    variant="outlined"
                    label="Account number"
                    helperText={meta.touched && meta.error}
                  />
                );
              }}
            </Field>
            <Field name="balance">
              {(props) => {
                const { field, meta } = props;
                return (
                  <TextField
                    {...field}
                    type="number"
                    variant="outlined"
                    label="Account balance"
                    helperText={meta.touched && meta.error}
                  />
                );
              }}
            </Field>
            <Field name="description">
              {(props) => {
                const { field, meta } = props;
                return (
                  <TextField
                    {...field}
                    variant="outlined"
                    label="Description"
                    helperText={meta.touched && meta.error}
                  />
                );
              }}
            </Field>
            <FormControlLabel
              label="Make this account primary"
              onClick={() => setMakePrimary(!makePrimary)}
              control={<Checkbox size="small" checked={makePrimary} />}
            />

            <LoadingButton
              variant="contained"
              type="submit"
              loading={account_req.isLoading}
            >
              Submit
            </LoadingButton>
          </Stack>
        </Form>
      </Formik>
    </Stack>
  );
};

const AccountDetails = ({ account, back }) => {
  const theme = useTheme();

  const [value, setValue] = useState(0);
  const [chartVal, setChartVal] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);

  return (
    <Stack rowGap={1}>
      <Box
        display={"flex"}
        columnGap={3}
        alignItems={"center"}
        justifyContent={"space-between"}
      >
        <Box display={"flex"} columnGap={3} alignItems={"center"}>
          <IconButton
            size="small"
            onClick={() => {
              back();
            }}
          >
            <ArrowBack fontSize="small" />
          </IconButton>
          <ListItemText
            primary={account.account_name?.toUpperCase()}
            secondary={account.account_type.account_type}
            primaryTypographyProps={{
              color: theme.palette.primary.main,
              fontWeight: "bold",
            }}
          />
        </Box>
        <Box display={"flex"} columnGap={3} alignItems={"center"}>
          <IconButton size="small" onClick={(e) => setAnchorEl(e.target)}>
            <Settings color="primary" />
          </IconButton>
        </Box>
      </Box>
      <Popover
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <AccountSetting account={account} />
      </Popover>
      <Stack display={"flex"} alignContent={"center"}>
        <Box
          display={"flex"}
          justifyContent={"space-between"}
          alignItems={"center"}
          px={1}
        >
          <Tabs
            value={value}
            onChange={(event, newValue) => {
              setValue(newValue);
            }}
          >
            <Tab label="Account" {...a11yProps(0)} />
            <Tab label="Transactions" {...a11yProps(1)} />
            <Tab label="Schedule Transaction" {...a11yProps(2)} />
            <Tab label="Reconcile" {...a11yProps(3)} />
          </Tabs>
        </Box>
      </Stack>
      <Divider />
      <CustomTabPanel value={value} index={0}>
        <Stack rowGap={1} my={2}>
          <Box display={"flex"} justifyContent={"space-evenly"}>
            <ListItemText
              primary={account.balance}
              secondary="balance"
              primaryTypographyProps={{
                fontWeight: "bold",
                color: theme.palette.primary.main,
              }}
            />
            <ListItemText
              primary={account.account_number}
              secondary="account #"
              primaryTypographyProps={{
                fontWeight: "bold",
                color: theme.palette.primary.main,
              }}
            />
            <ListItemText
              primary={account.bank_name}
              secondary="Banking institution"
              primaryTypographyProps={{
                fontWeight: "bold",
                color: theme.palette.primary.main,
              }}
            />
          </Box>
          <Box display={"flex"} justifyContent={"space-between"}>
            <Button startIcon={<FilterAltRounded />}>Filter</Button>
            <Tabs
              value={chartVal}
              onChange={(event, newValue) => {
                setChartVal(newValue);
              }}
            >
              <Tab icon={<StackedLineChartRounded />} {...a11yProps(0)} />
              <Tab icon={<BarChartRounded />} {...a11yProps(1)} />
            </Tabs>
          </Box>
          <Typography fontWeight={"bold"} color={"primary"}>
            Closing balance
          </Typography>
          <CustomTabPanel value={chartVal} index={0}>
            <Box>
              <LineChart
                xAxis={[
                  {
                    data: ["Mon", "Tue", "Wed", "Thur", "Fri"],
                    scaleType: "band",
                  },
                ]}
                series={[
                  {
                    id: 1,
                    data: [12500, 45200, 78400, 12500, 23650],
                    color: theme.palette.primary.light,
                  },
                ]}
                height={300}
                grid={{ horizontal: true }}
              />
            </Box>
          </CustomTabPanel>
          <CustomTabPanel value={chartVal} index={1}>
            <Box>
              <BarChart
                xAxis={[
                  {
                    data: ["Week"],
                    scaleType: "band",
                    dataKey: "data",
                  },
                ]}
                series={[
                  {
                    id: 1,
                    label: "Mon",
                    data: [4, 0, 0],
                    color: indigo[100],
                  },
                  {
                    id: 2,
                    label: "Tue",
                    data: [3, 0, 0],
                    color: indigo[200],
                  },
                  {
                    id: 3,
                    label: "Wed",
                    data: [4, 0, 0],
                    color: indigo[300],
                  },
                  {
                    id: 4,
                    label: "Thu",
                    data: [1, 0, 0],
                    color: indigo[400],
                  },
                  {
                    id: 5,
                    label: "Fri",
                    data: [8, 0, 0],
                    color: indigo[500],
                  },
                  {
                    id: 6,
                    label: "Sat",
                    data: [10, 0, 0],
                    color: indigo[600],
                  },
                ]}
                height={300}
              />
            </Box>
          </CustomTabPanel>
          <Stack my={2} rowGap={1}>
            <Typography fontWeight={"bold"} color={"primary"}>
              Analysis
            </Typography>
          </Stack>
        </Stack>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Transactions account={account} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <Scheduler account={account} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        <Reconciliator account={account} />
      </CustomTabPanel>
    </Stack>
  );
};
function AccountSetting({ account }) {
  const [makePrimary, setMakePrimary] = useState(false);
  return (
    <Stack rowGap={1} p={2}>
      <Box
        display={"flex"}
        columnGap={2}
        justifyContent={"center"}
        alignItems={"center"}
      >
        <Typography color={"primary"} fontWeight={"bold"}>
          {account.account_name} Account Settings
        </Typography>
        <IconButton>
          <Edit fontSize="small" color="primary" />
        </IconButton>
      </Box>
      <Divider />
      <FormControlLabel
        label="Make this account primary"
        onClick={() => setMakePrimary(!makePrimary)}
        control={<Checkbox size="small" checked={makePrimary} />}
      />

      <LoadingButton variant="contained" type="submit">
        Submit
      </LoadingButton>
    </Stack>
  );
}

const Transactions = ({ account }) => {
  const theme = useTheme();
  const { isLoading, isSuccess, isError, data, error } =
    useGetAcountTransactionsQuery(account.id, {
      refetchOnMountOrArgChange: true,
      refetchOnFocus: true,
      refetchOnReconnect: true,
      pollingInterval: 30000,
      skipPollingIfUnfocused: true,
    });
  const [anchorEl, setAnchorEl] = useState(null);
  const { expense_types, income_types } = useSelector(
    (state) => state.accounts
  );

  const cols = [
    { field: "date", headerName: "Date", flex: 1 },
    { field: "time", headerName: "Time", flex: 1 },
    {
      field: "payment_ref",
      headerName: "Ref",
      flex: 1,
      valueFormatter: (value) => value?.toUpperCase(),
    },
    {
      field: "transaction_description",
      headerName: "Description",
      flex: 2,
      valueFormatter: (value) => value?.transaction_description,
    },
    {
      field: "amount_deposit",
      headerName: "Deposit",
      flex: 1,
      renderCell: ({ row }) => {
        return row.category == "Income" ? (
          <Box display={"flex"} height={"100%"} alignItems={"center"}>
            <Typography
              color={theme.palette.success.dark}
              variant="body2"
            >{`+${row.amount}`}</Typography>
          </Box>
        ) : (
          ""
        );
      },
    },
    {
      field: "amount_withdraw",
      headerName: "Withdraw",
      flex: 1,
      renderCell: ({ row }) => {
        return row.category == "Expense" ? (
          <Box display={"flex"} height={"100%"} alignItems={"center"}>
            <Typography
              color={theme.palette.error.dark}
              variant="body2"
            >{`-${row.amount}`}</Typography>
          </Box>
        ) : (
          ""
        );
      },
    },
  ];

  return (
    <Stack rowGap={1}>
      <Box display={"flex"} justifyContent={"flex-end"} py={2}>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={(e) => setAnchorEl(e.target)}
        >
          transaction
        </Button>
      </Box>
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
      ;
      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        onClick={() => setAnchorEl(null)}
        slotProps={{
          paper: {
            style: {
              maxHeight: 300,
              width: "50%",
              padding: 2,
              margin: 2,
            },
          },
          root: {
            style: { padding: "1em" },
          },
        }}
      >
        <Grid container spacing={1}>
          <Grid item xs={6}>
            <Card>
              <CardHeader subheader="Money in" />
              <CardContent>
                <List dense>
                  {income_types
                    ? income_types.map((income) => {
                        return (
                          <ListItemButton key={income}>{income}</ListItemButton>
                        );
                      })
                    : null}
                </List>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6}>
            <Card>
              <CardHeader subheader="Money out" />
              <CardContent>
                <List dense>
                  {expense_types
                    ? expense_types.map((expt) => {
                        return (
                          <ListItemButton
                            key={expt}
                            onClick={() => createExpense(expt)}
                          >
                            {expt}
                          </ListItemButton>
                        );
                      })
                    : null}
                </List>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Popover>
    </Stack>
  );
};

function Scheduler({ account }) {
  const theme = useTheme();
  const ACTIONS = ["Debit", "Credit"];
  const [action, setAction] = useState(ACTIONS[0]);
  const [prompt, setPrompt] = useState(false);
  return (
    <Grid container spacing={1}>
      <Grid item xs={7}>
        <Formik>
          <Form>
            <Stack display={"flex"} rowGap={1} p={2}>
              <Field name="schedule">
                {(props) => {
                  const { meta, field } = props;
                  return (
                    <TextField
                      label={"Schedule name"}
                      {...field}
                      helperText={meta.touched && meta.error}
                    />
                  );
                }}
              </Field>
              <Box display={"flex"} columnGap={1}>
                <FormControl>
                  <InputLabel>Action</InputLabel>
                  <Select
                    size="small"
                    label="Action"
                    value={action}
                    sx={{ width: "10em" }}
                    onChange={(e) => setAction(e.target.value)}
                  >
                    {ACTIONS.map((action) => {
                      return (
                        <MenuItem key={action} value={action}>
                          {action}
                        </MenuItem>
                      );
                    })}
                  </Select>
                </FormControl>
              </Box>
              <Box display={"flex"} columnGap={2}>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker label="Select date" />
                  <MobileTimePicker label="Select time" />
                </LocalizationProvider>
              </Box>
              <Box display={"flex"} columnGap={2}>
                <Field name="amount">
                  {(props) => {
                    const { meta, field } = props;
                    return (
                      <TextField
                        label={"Amount"}
                        {...field}
                        helperText={meta.touched && meta.error}
                      />
                    );
                  }}
                </Field>
              </Box>

              <FormControlLabel
                label="Prompt for confirmation when it's time"
                onClick={() => setPrompt(!prompt)}
                control={<Checkbox size="small" checked={prompt} />}
              />

              <Box display={"flex"} justifyContent={"center"}>
                <LoadingButton
                  variant="contained"
                  type="submit"
                  style={{ width: "25%" }}
                >
                  Save
                </LoadingButton>
              </Box>
            </Stack>
          </Form>
        </Formik>
      </Grid>
      <Grid
        item
        xs={5}
        display={"flex"}
        p={2}
        flexDirection={"column"}
        rowGap={1}
        borderLeft={`1px solid ${theme.palette.text.secondary}`}
      >
        <Box display={"flex"} mt={2} justifyContent={"center"}>
          <Typography color={"primary"} fontWeight={"bold"}>
            Schedule
          </Typography>
        </Box>
        <Divider />
        <Box display={"flex"} justifyContent={"center"}>
          <Typography variant="body2" color={"textSecondary"}>
            Your schedules will show here!
          </Typography>
        </Box>
      </Grid>
    </Grid>
  );
}
function Reconciliator({ account }) {
  const theme = useTheme();
  return (
    <Grid container spacing={1}>
      <Grid item xs={7}>
        <Formik
          initialValues={{
            amount: 0,
            errors: [{ reason: "", amount: 0 }],
          }}
          onSubmit={(values, helpers) => {
            let total = 0;
            values.errors.forEach((error) => {
              total += Number(error.amount);
            });
            if (total !== Number(values.amount) - account.balance) {
              helpers.setFieldError(
                "amount",
                "Sum of provided reasons do not accurately cover Unaccounted amount"
              );
            }
          }}
        >
          <Form>
            <Stack display={"flex"} rowGap={1} p={2}>
              <Typography variant="body1" color={"primary"} fontWeight={"bold"}>
                Current Account Balance {account.balance}
              </Typography>
              <Typography variant="body2" color={"textSecondary"}>
                Enter actual account balance
              </Typography>
              <Field name="amount">
                {(props) => {
                  const { meta, field } = props;

                  return (
                    <TextField
                      style={{ width: "10em" }}
                      label={"Amount"}
                      {...field}
                      helperText={meta.touched && meta.error}
                    />
                  );
                }}
              </Field>
              <Field>
                {(props) => {
                  const { amount } = props.form.values;
                  return (
                    <TextField
                      label="Unaccounted"
                      contentEditable={false}
                      style={{ width: "10em" }}
                      value={amount - account.balance}
                    />
                  );
                }}
              </Field>

              <Typography variant="body2" color={"textSecondary"}>
                Error sources
              </Typography>
              <FieldArray name="errors">
                {(props) => {
                  const { push, remove, form } = props;
                  const { errors } = form.values;
                  return (
                    <Stack rowGap={1}>
                      {errors.map((error, index) => (
                        <Grid container spacing={1} key={index}>
                          <Grid item xs={6}>
                            <Field name={`errors[${index}].reason`}>
                              {(props) => (
                                <TextField
                                  fullWidth
                                  label="Error reason"
                                  {...props.field}
                                />
                              )}
                            </Field>
                          </Grid>
                          <Grid item xs={4}>
                            <Field name={`errors[${index}].amount`}>
                              {(props) => (
                                <TextField
                                  fullWidth
                                  label="Error amount"
                                  {...props.field}
                                />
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
                                <RemoveCircle fontSize="small" />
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
                              onClick={() => push({ reason: "", amount: 0 })}
                            >
                              <AddCircle fontSize="small" />
                            </IconButton>
                          </Grid>
                        </Grid>
                      ))}
                    </Stack>
                  );
                }}
              </FieldArray>
              <Box display={"flex"} justifyContent={"center"} my={2}>
                <LoadingButton
                  variant="contained"
                  type="submit"
                  style={{ width: "25%" }}
                >
                  Reconcile
                </LoadingButton>
              </Box>
            </Stack>
          </Form>
        </Formik>
      </Grid>
      <Grid
        item
        xs={5}
        display={"flex"}
        p={2}
        flexDirection={"column"}
        rowGap={1}
        borderLeft={`1px solid ${theme.palette.text.secondary}`}
      >
        <Box display={"flex"} mt={2} justifyContent={"center"}>
          <Typography color={"primary"} fontWeight={"bold"}>
            History
          </Typography>
        </Box>
        <Divider />
        <Box display={"flex"} justifyContent={"center"}>
          <Typography variant="body2" color={"textSecondary"}>
            Your reconciliation history will show here!
          </Typography>
        </Box>
      </Grid>
    </Grid>
  );
}
