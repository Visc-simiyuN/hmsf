import {
  Box,
  Button,
  Divider,
  FormControl,
  FormControlLabel,
  Grid,
  InputLabel,
  MenuItem,
  Radio,
  Select,
  Skeleton,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { a11yProps, CustomTabPanel } from "../globalComponents/tabset";
import {
  useGetAccountsQuery,
  useGetSettingsQuery,
} from "../redux/api/datafetch";

export default function AccountConfigs(props) {
  //states
  const [value, setValue] = useState(1);

  return (
    <Stack width={"100%"} rowGap={2} p={2}>
      <Typography color={"primary"} fontWeight={"bold"}>
        Income Configurations
      </Typography>
      <SalesConfigs />
      <Divider />
      <Typography color={"primary"} fontWeight={"bold"}>
        Expense Configurations
      </Typography>
      <Divider />
      <PurchasesConfigs />
    </Stack>
  );
}

const SalesConfigs = () => {
  const { isLoading, isSuccess, data } = useGetAccountsQuery();
  const setting = useGetSettingsQuery();
  const configs = setting.isSuccess ? setting.data[0] : null;

  const [selectedAccount, setSelectedAccount] = useState(
    configs?.sales_default_account
  );
  useEffect(() => console.log(configs), [setting.isSuccess]);
  return (
    <Stack rowGap={1} p={2}>
      <Box display={"flex"} justifyContent={"space-between"} px={3}>
        <Typography variant="body1" color={"textSecondary"}>
          System reference numbers
        </Typography>
        <Button variant="contained">Save</Button>
      </Box>
      {setting.isLoading && (
        <Stack rowGap={2}>
          <Skeleton
            variant="rectangular"
            animation="pulse"
            width={"100%"}
            height={"10vh"}
          />
          <Skeleton
            variant="rectangular"
            animation="pulse"
            width={"100%"}
            height={"10vh"}
          />
          <Skeleton
            variant="rectangular"
            animation="pulse"
            width={"100%"}
            height={"10vh"}
          />
        </Stack>
      )}
      {setting.isSuccess && (
        <>
          <Stack
            display={"flex"}
            borderRadius={5}
            border={"1px solid gray"}
            p={2}
            rowGap={2}
          >
            <Typography variant="body2" color={"textSecondary"}>
              Quote Ref number
            </Typography>
            <Grid container spacing={1}>
              <Grid item xs={4}>
                <TextField
                  variant="standard"
                  label="Prefix"
                  value={configs?.quote_prefix}
                  helperText="default 'QT'"
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  value={configs?.quote_initial}
                  variant="standard"
                  label="Initial number"
                  helperText="defaults 1"
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  value={configs?.quote_digits}
                  variant="standard"
                  label="Digit places"
                  helperText="defaults 3 e.g 001"
                />
              </Grid>
              <Grid item xs={4}>
                <FormControlLabel
                  label="Include current year"
                  control={
                    <Radio
                      size="small"
                      checked={configs?.quote_include_current_year}
                    />
                  }
                />
              </Grid>
              <Grid item xs={4}>
                <FormControlLabel
                  label="Reset numbering every year"
                  control={
                    <Radio
                      size="small"
                      checked={configs?.quote_reset_numbering}
                    />
                  }
                />
              </Grid>
            </Grid>
          </Stack>
          <Stack
            display={"flex"}
            borderRadius={5}
            border={"1px solid gray"}
            p={2}
            rowGap={2}
          >
            <Typography variant="body2" color={"textSecondary"}>
              Order Ref number
            </Typography>
            <Grid container spacing={1}>
              <Grid item xs={4}>
                <TextField
                  variant="standard"
                  label="Prefix"
                  value={configs?.order_prefix}
                  helperText="default OD "
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  value={configs?.order_initial}
                  variant="standard"
                  label="Initial number"
                  helperText="defaults 1"
                />
              </Grid>
              <Grid item xs={4}>
                {" "}
                <TextField
                  variant="standard"
                  value={configs?.order_digits}
                  label="Digit places"
                  helperText="defaults 3 e.g 001"
                />
              </Grid>
              <Grid item xs={4}>
                <FormControlLabel
                  label="Include current year"
                  control={
                    <Radio
                      size="small"
                      checked={configs?.order_include_current_year}
                    />
                  }
                />
              </Grid>
              <Grid item xs={4}>
                <FormControlLabel
                  label="Reset numbering every year"
                  control={
                    <Radio
                      size="small"
                      checked={configs?.order_reset_numbering}
                    />
                  }
                />
              </Grid>
            </Grid>
          </Stack>
          <Stack
            display={"flex"}
            borderRadius={5}
            border={"1px solid gray"}
            p={2}
            rowGap={2}
          >
            <Typography variant="body2" color={"textSecondary"}>
              Invoice Ref number
            </Typography>
            <Grid container spacing={1}>
              <Grid item xs={4}>
                <TextField
                  value={configs?.invoice_prefix}
                  variant="standard"
                  label="Prefix"
                  helperText="default IV "
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  value={configs?.invoice_initial}
                  variant="standard"
                  label="Initial number"
                  helperText="defaults 1"
                />
              </Grid>
              <Grid item xs={4}>
                {" "}
                <TextField
                  value={configs?.invoice_digits}
                  variant="standard"
                  label="Digit places"
                  helperText="defaults 3 e.g 001"
                />
              </Grid>
              <Grid item xs={4}>
                <FormControlLabel
                  label="Include current year"
                  control={
                    <Radio
                      size="small"
                      checked={configs?.invoice_include_current_year}
                    />
                  }
                />
              </Grid>
              <Grid item xs={4}>
                <FormControlLabel
                  label="Reset numbering every year"
                  control={
                    <Radio
                      size="small"
                      checked={configs?.invoice_reset_numbering}
                    />
                  }
                />
              </Grid>
            </Grid>
          </Stack>
          <Stack
            display={"flex"}
            borderRadius={5}
            border={"1px solid gray"}
            p={2}
            rowGap={2}
          >
            <Typography variant="body2" color={"textSecondary"}>
              Sale Ref number
            </Typography>
            <Grid container spacing={1}>
              <Grid item xs={4}>
                <TextField
                  value={configs?.sale_prefix}
                  variant="standard"
                  label="Prefix"
                  helperText="default 'SL'"
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  value={configs?.sale_initial}
                  variant="standard"
                  label="Initial number"
                  helperText="defaults 1"
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  value={configs?.sale_digits}
                  variant="standard"
                  label="Digit places"
                  helperText="defaults 3 e.g 001"
                />
              </Grid>
              <Grid item xs={4}>
                <FormControlLabel
                  label="Include current year"
                  control={
                    <Radio
                      size="small"
                      checked={configs?.sale_include_current_year}
                    />
                  }
                />
              </Grid>
              <Grid item xs={4}>
                <FormControlLabel
                  label="Reset numbering every year"
                  control={
                    <Radio
                      size="small"
                      checked={configs?.sale_reset_numbering}
                    />
                  }
                />
              </Grid>
            </Grid>
          </Stack>
          <Stack
            display={"flex"}
            borderRadius={5}
            border={"1px solid gray"}
            p={2}
            rowGap={2}
          >
            <Typography variant="body2" color={"textSecondary"}>
              Default sales account
            </Typography>
            <FormControl sx={{ width: "50%" }}>
              <InputLabel>Account</InputLabel>
              <Select
                label="Account"
                size="small"
                style={{ width: "10em" }}
                value={selectedAccount}
                disabled={isLoading}
                onChange={(e) => setSelectedAccount(e.target.value)}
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
          </Stack>
        </>
      )}
    </Stack>
  );
};
const PurchasesConfigs = () => {
  const { isLoading, isSuccess, data } = useGetAccountsQuery();
  const [selectedAccount, setSelectedAccount] = useState(null);
  const setting = useGetSettingsQuery();
  const configs = setting.isSuccess ? setting.data[0] : null;
  return (
    <Stack rowGap={1} p={2}>
      <Box display={"flex"} justifyContent={"space-between"} px={3}>
        <Typography variant="body1" color={"textSecondary"}>
          System reference numbers
        </Typography>
        <Button variant="contained">Save</Button>
      </Box>
      {setting.isLoading && (
        <Stack rowGap={2}>
          <Skeleton
            variant="rectangular"
            animation="pulse"
            width={"100%"}
            height={"10vh"}
          />
          <Skeleton
            variant="rectangular"
            animation="pulse"
            width={"100%"}
            height={"10vh"}
          />
          <Skeleton
            variant="rectangular"
            animation="pulse"
            width={"100%"}
            height={"10vh"}
          />
        </Stack>
      )}
      {setting.isSuccess && (
        <>
          <Stack
            display={"flex"}
            borderRadius={5}
            border={"1px solid gray"}
            p={2}
            rowGap={2}
          >
            <Typography variant="body2" color={"textSecondary"}>
              Bill Ref number
            </Typography>
            <Grid container spacing={1}>
              <Grid item xs={4}>
                <TextField
                  variant="standard"
                  label="Prefix"
                  helperText="default BL "
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  variant="standard"
                  label="Initial number"
                  helperText="defaults 1"
                />
              </Grid>
              <Grid item xs={4}>
                {" "}
                <TextField
                  variant="standard"
                  label="Digit places"
                  helperText="defaults 3 e.g 001"
                />
              </Grid>
              <Grid item xs={4}>
                <FormControlLabel
                  label="Include current year"
                  control={<Radio size="small" />}
                />
              </Grid>
              <Grid item xs={4}>
                <FormControlLabel
                  label="Reset numbering every year"
                  control={<Radio size="small" />}
                />
              </Grid>
            </Grid>
          </Stack>
          <Stack
            display={"flex"}
            borderRadius={5}
            border={"1px solid gray"}
            p={2}
            rowGap={2}
          >
            <Typography variant="body2" color={"textSecondary"}>
              Purchase Ref number
            </Typography>
            <Grid container spacing={1}>
              <Grid item xs={4}>
                <TextField
                  variant="standard"
                  label="Prefix"
                  helperText="default 'SL'"
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  variant="standard"
                  label="Initial number"
                  helperText="defaults 1"
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  variant="standard"
                  label="Digit places"
                  helperText="defaults 3 e.g 001"
                />
              </Grid>
              <Grid item xs={4}>
                <FormControlLabel
                  label="Include current year"
                  control={<Radio size="small" />}
                />
              </Grid>
              <Grid item xs={4}>
                <FormControlLabel
                  label="Reset numbering every year"
                  control={<Radio size="small" />}
                />
              </Grid>
            </Grid>
          </Stack>
          <Stack
            display={"flex"}
            borderRadius={5}
            border={"1px solid gray"}
            p={2}
            rowGap={2}
          >
            <Typography variant="body2" color={"textSecondary"}>
              Default purchase account
            </Typography>
            <FormControl sx={{ width: "50%" }}>
              <InputLabel>Account</InputLabel>
              <Select
                label="Account"
                size="small"
                style={{ width: "10em" }}
                value={selectedAccount}
                disabled={isLoading}
                onChange={(e) => setSelectedAccount(e.target.value)}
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
          </Stack>
        </>
      )}
    </Stack>
  );
};

export { SalesConfigs, PurchasesConfigs };
