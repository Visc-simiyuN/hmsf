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
  Chip,
} from "@mui/material";
import { useGetPayrollsQuery } from "../../redux/api/datafetch";
import dayjs from "dayjs";

// create payrun, history payrolls
// payrun=> process pay for the month of {} with settings already in place shown
// show the payrun before implementation
// show for all employees, some employees,
// cols->name, paid days, gross, deductions, taxes, benefits, reembursements, net,
// apply other deductions e.g one time deductions
// view computed pay runs

export default function Payroll() {
  const { isLoading, isSuccess, data, isError, error } = useGetPayrollsQuery();
  return (
    <Stack rowGap={1} p={1} mt={7}>
      {isLoading && (
        <Skeleton
          variant="rectangular"
          animation="pulse"
          height={30}
          width={"90%"}
        />
      )}
      {isSuccess && data.length > 0 ? (
        <Stack display={"flex"} mt={10} rowGap={2} height={20}>
          {data.map((payroll) => (
            <Grid key={payroll.id} container spacing={1}>
              <Grid item xs={6}>
                <ListItemButton>
                  <ListItemText
                    primary={`Payroll from ${dayjs(
                      payroll.date_from,
                      "YYYY-MM-DD"
                    ).format("DD MMM YYYY")} to ${dayjs(
                      payroll.date_to,
                      "YYYY-MM-DD"
                    ).format("DD MMM YYYY")}`}
                    secondary={`Created : ${dayjs(
                      payroll.date,
                      "YYYY-MM-DD"
                    ).format("DD MMM YYYY")} at ${payroll.time}`}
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
                <Button size="small">View</Button>
              </Grid>
              <Grid
                item
                xs={2}
                display={"flex"}
                justifyContent={"center"}
                alignItems={"center"}
              >
                {payroll.is_paid ? (
                  <Chip size="small" label="Paid" />
                ) : (
                  <Button size="small" variant="contained">
                    Pay
                  </Button>
                )}
              </Grid>
              <Grid
                item
                xs={2}
                display={"flex"}
                justifyContent={"center"}
                alignItems={"center"}
              >
                <Button size="small" variant="contained">
                  Print
                </Button>
              </Grid>
            </Grid>
          ))}
          <Divider variant="middle" />
          <Box display={"flex"} justifyContent={"center"}>
            <Button variant="contained">Create payrun</Button>
          </Box>
        </Stack>
      ) : (
        <Stack
          display={"flex"}
          justifyContent={"center"}
          alignItems={"center"}
          rowGap={2}
          height={20}
        >
          <Typography color={"textSecondary"}>No payrolls yet</Typography>
          <Button variant="contained">Create payrun</Button>
        </Stack>
      )}
      {isError && (
        <Stack
          display={"flex"}
          justifyContent={"center"}
          alignItems={"center"}
          rowGap={2}
          height={20}
        >
          <Typography color={"textSecondary"}>{"error"}</Typography>
        </Stack>
      )}
    </Stack>
  );
}
