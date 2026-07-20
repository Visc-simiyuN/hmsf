// portal - enable employee portal, edit reply email, message, set time for message displayed in the portal
//reembursements-> maximum days, date of reembursement
import {
  Divider,
  Stack,
  Tab,
  Tabs,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  FormControlLabel,
  Grid,
  Radio,
  RadioGroup,
  Typography,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  useTheme,
  ListItem,
  Collapse,
} from "@mui/material";
import { a11yProps, CustomTabPanel } from "../../globalComponents/tabset";
import { useState } from "react";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import {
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
} from "@mui/icons-material";
import { Outlet, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { updateDrawerWidth, updateMessage } from "../../redux/commons";
import {
  useGetPayrollPrefencesQuery,
  useUpdatePayrollPrefencesMutation,
} from "../../redux/api/datafetch";
import { StyledMessageBox } from "../../globalComponents/components";
import dayjs from "dayjs";

const Preference = ({ item, pref_id }) => {
  const dispatch = useDispatch();
  const [updatePreference, { isLoading }] = useUpdatePayrollPrefencesMutation();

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

export default function PayrollPreferences() {
  const { isLoading, isSuccess, isError, data } = useGetPayrollPrefencesQuery();
  const [value, setValue] = useState(0);
  const theme = useTheme();
  const tabstyle = { alignItems: "start" };

  console.log(data);

  const handleChange = (e, v) => {
    setValue(v);
  };

  if (isLoading) {
    return <StyledMessageBox text={"Loading ..."} />;
  } else if (isError) {
    return <StyledMessageBox text={"Error loading resources ..."} />;
  } else if (isSuccess) {
    return (
      <Stack rowGap={1} p={1} mt={2}>
        <Stack
          display={"flex"}
          borderRadius={theme.shape.borderRadius}
          border={"1px solid gray"}
          p={2}
          rowGap={2}
        >
          <Typography variant="body1" color={"primary"} fontWeight={"bold"}>
            Exports and imports
          </Typography>
          <Box display={"flex"} columnGap={2}>
            <Button variant="text">Import payroll</Button>
            <Button variant="text">Export payroll</Button>
            <Button variant="text">Download template</Button>
          </Box>

          <Typography variant="body2" color={"textSecondary"}>
            Ensure data to be imported is in the same format as the template
          </Typography>
          <Typography variant="body2" color={"textSecondary"}>
            * Download the template for easy data upload.
          </Typography>
        </Stack>
        <Stack
          display={"flex"}
          borderRadius={theme.shape.borderRadius}
          border={"1px solid gray"}
          p={2}
          rowGap={2}
        >
          <Typography variant="body1" color={"primary"} fontWeight={"bold"}>
            Payments
          </Typography>
          <Grid container spacing={1}>
            <Grid item xs={6}>
              <Preference
                item={{
                  title: "Automatic",
                  key: "automatic",
                  value: data.automatic,
                }}
                pref_id={data.id}
              />
              <Preference
                item={{
                  title: "Mannual trigger",
                  key: "automatic",
                  value: data.automatic,
                }}
                pref_id={data.id}
              />
            </Grid>
            <Grid item xs={6}></Grid>
          </Grid>
          <Typography variant="body2" color={"textSecondary"}>
            Payment cycle
          </Typography>
          <RadioGroup row>
            <FormControlLabel
              label="Daily"
              control={
                <Radio checked={data.pay_cycle == "Daily"} size="small" />
              }
            />
            <FormControlLabel
              label="Weekly"
              control={
                <Radio checked={data.pay_cycle == "Weekly"} size="small" />
              }
            />
            <FormControlLabel
              label="Bi-Weekly"
              control={
                <Radio size="small" checked={data.pay_cycle == "Bi-weekly"} />
              }
            />
            <FormControlLabel
              label="Monthly"
              control={
                <Radio size="small" checked={data.pay_cycle == "Monthly"} />
              }
            />
          </RadioGroup>
          <Typography variant="body2" color={"textSecondary"}>
            Do not select dates beyond 28 to avoid unexpected results for
            February
          </Typography>
          <Box display="flex">
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                label="Pay day"
                format="DD"
                value={dayjs(data.pay_day, "YYYY-MM-DDTHH:mm:ssZ")}
              />
            </LocalizationProvider>
          </Box>
        </Stack>

        <Stack
          display={"flex"}
          borderRadius={theme.shape.borderRadius}
          border={"1px solid gray"}
          p={2}
          rowGap={2}
        >
          <Typography variant="body1" color={"primary"} fontWeight={"bold"}>
            Reimbursement
          </Typography>
          <Preference
            item={{
              title: "Enable reimbursement",
              key: "reimbursement",
              value: data.reimbursement,
            }}
            pref_id={data.id}
          />
          <Collapse in={data.reimbursement}>
            <Stack rowGap={1}>
              <Typography variant="body2" color={"textSecondary"}>
                Monthly latest date of reimbursement claim submision
              </Typography>
              <Box display="flex">
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    label="Latest claim date"
                    format="DD"
                    value={dayjs(
                      data.latest_reimbursement_claim_date,
                      "YYYY-MM-DDTHH:mm:ssZ"
                    )}
                  />
                </LocalizationProvider>
              </Box>
            </Stack>
          </Collapse>
        </Stack>

        <Stack
          display={"flex"}
          borderRadius={theme.shape.borderRadius}
          border={"1px solid gray"}
          p={2}
          rowGap={2}
        >
          <Typography variant="body1" color={"primary"} fontWeight={"bold"}>
            Variable earnings
          </Typography>
        </Stack>
        <Stack
          display={"flex"}
          borderRadius={theme.shape.borderRadius}
          border={"1px solid gray"}
          p={2}
          rowGap={2}
        >
          <Typography variant="body1" color={"primary"} fontWeight={"bold"}>
            Loss of Pay
          </Typography>
          <Box display={"flex"} columnGap={2}>
            <Button variant="text">Import LOP</Button>
            <Button variant="text">Export LOP</Button>
            <Button variant="text">Download LOP template</Button>
          </Box>
        </Stack>
        <Stack
          display={"flex"}
          borderRadius={theme.shape.borderRadius}
          border={"1px solid gray"}
          p={2}
          rowGap={2}
        >
          <Typography variant="body1" color={"primary"} fontWeight={"bold"}>
            Bonuses and Benefits
          </Typography>
        </Stack>
        <Stack
          display={"flex"}
          borderRadius={theme.shape.borderRadius}
          border={"1px solid gray"}
          p={2}
          rowGap={2}
        >
          <Typography variant="body1" color={"primary"} fontWeight={"bold"}>
            Payslips
          </Typography>
          <Preference
            item={{
              title: "Enable payslips service",
              key: "enable_payslip",
              value: data.enable_payslip,
            }}
            pref_id={data.id}
          />
          <Collapse in={data.enable_payslip}>
            <Stack rowGap={1}>
              <Box display={"flex"}>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    label="Release day"
                    format="DD"
                    value={dayjs(
                      data.payslip_release_date,
                      "YYYY-MM-DDTHH:mm:ssZ"
                    )}
                  />
                </LocalizationProvider>
              </Box>

              <Typography variant="body2" color={"primary"} fontWeight={"bold"}>
                Payslip template
              </Typography>
              <Box display={"flex"}>
                <Button>Select template</Button>
              </Box>
            </Stack>
          </Collapse>
        </Stack>
        <Stack
          display={"flex"}
          borderRadius={theme.shape.borderRadius}
          border={"1px solid gray"}
          p={2}
          rowGap={2}
        >
          <Typography variant="body1" color={"primary"} fontWeight={"bold"}>
            Payroll admin
          </Typography>
        </Stack>
      </Stack>
    );
  }
}
