import { Add } from "@mui/icons-material";
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardHeader,
  Checkbox,
  Divider,
  FormControlLabel,
  Grid,
  ListItemText,
  Stack,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import {
  useGetPaymentModesQuery,
  useUpdatePaymentModeMutation,
} from "../../redux/api/datafetch";
import { useFormik } from "formik";
import { object, string } from "yup";
import { LoadingButton } from "@mui/lab";
import { useDispatch } from "react-redux";
import { updatePurchaseDrawer } from "../../redux/accounts";
import { openSecondaryDrawer } from "../../redux/commons";
import { StyledMessageBox } from "../../globalComponents/components";

// apply other mobile money/ bank apis
export default function Banking() {
  const dispatch = useDispatch();
  const theme = useTheme();
  const { isLoading, isSuccess, data, isError } = useGetPaymentModesQuery(
    null,
    { refetchOnFocus: true, refetchOnMountOrArgChange: true }
  );

  if (isLoading) {
    return <StyledMessageBox text={"Loading..."} />;
  } else if (isError) {
    return <StyledMessageBox text={"Error loading resources"} />;
  } else if (isSuccess) {
    return (
      <Stack rowGap={2} p={2}>
        {isLoading && <Typography>Loading ...</Typography>}
        {isError && <Typography>{error}</Typography>}
        {isSuccess && (
          <Stack>
            {data.length ? (
              <Grid container spacing={1}>
                {data.map((pm) => (
                  <Grid item xs={4} key={pm.id}>
                    {/* <CardActionArea> */}
                    <Card
                      elevation={3}
                      style={{ backgroundColor: theme.palette.common.white }}
                    >
                      <CardHeader
                        subheader={
                          <Typography fontWeight={"bold"} color="primary">
                            {pm.payment_mode}
                          </Typography>
                        }
                      />
                      <CardContent>
                        <Option
                          mode_id={pm.id}
                          item={{
                            title: "Income",
                            value: pm.is_income,
                            key: "is_income",
                          }}
                        />
                        <Option
                          mode_id={pm.id}
                          item={{
                            title: "Expense",
                            value: pm.is_expense,
                            key: "is_expense",
                          }}
                        />
                      </CardContent>
                    </Card>
                    {/* </CardActionArea> */}
                  </Grid>
                ))}
              </Grid>
            ) : (
              <StyledMessageBox text={"Payment methods not available"} />
            )}
          </Stack>
        )}
      </Stack>
    );
  }
}

const Option = ({ item, mode_id }) => {
  const dispatch = useDispatch();
  const [updateMode, { isLoading }] = useUpdatePaymentModeMutation();

  const handleUpdate = async () => {
    const toggled_value = !item.value;
    const dict = { body: { [item.key]: toggled_value }, id: mode_id };

    await updateMode(dict)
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
      disabled={isLoading || mode_id > 1}
      label={item.title}
      onClick={handleUpdate}
      control={<Checkbox size="small" checked={item.value} />}
    />
  );
};

// function ViewPaymentMode({mode}) {
//   return (
//       <Stack rowGap={2} p={2}>
//         <Typography>{mode.payment_mode}</Typography>
//         <Divider />

//       </Stack>
//   );
// }
