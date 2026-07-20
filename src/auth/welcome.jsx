import {
  Alert,
  AppBar,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardMedia,
  Checkbox,
  FormControlLabel,
  Grid,
  ListItemButton,
  ListItemText,
  Stack,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { LoadingButton } from "@mui/lab";
import {
  updateCurrentDomain,
  updateCurrentUser,
  updateMessage,
} from "../redux/commons";
import { useEffect, useState } from "react";
import { useLogInMutation } from "../redux/api/datafetch";
import { CustomTabPanel } from "../globalComponents/tabset";
import { persistUser } from "../globalComponents/functools";
import { ArrowRight, Home } from "@mui/icons-material";

export default function Welcome() {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const [login, { isLoading, isSuccess, isError, data, error }] =
    useLogInMutation();

  const domain_obj = useSelector((state) => state.commons.currentDomain);

  const origin = location.state?.from?.pathname || "/home";

  const initialValues = {
    username: "",
    password: "",
  };

  const validationSchema = Yup.object({
    username: Yup.string().required("* Required"),
    password: Yup.string().required("* Required"),
  });

  const handleServerError = () => {
    dispatch(
      updateMessage({ severity: "error", message: "Error loading resources" })
    );
  };

  const handleNavigation = (user) => {
    persistUser(user);
    if (user.is_superuser) {
      navigate(origin, { replace: true });
      return;
    } else {
      // const { groups } = user;
      // if (groups.some((group) => group.name == "accountant")) {
      //   navigate("/accounts", { replace: true });
      // } else {
      //   navigate(origin, { replace: true });
      //   return;
      // }
      navigate("/portal/employee", { replace: true });
    }
  };

  const sentenceCase = (str) => `${str[0].toUpperCase()}${str.substring(1)}`;

  const title = domain_obj ? domain_obj.split(".")[0] : "";

  if (Boolean(domain_obj)) {
    return (
      <Stack>
        <Box display="flex" justifyContent={"center"} p={3}>
          <Card
            style={{
              width: "100%",
              borderRadius: 15,
            }}
          >
            <CardHeader
              subheader={
                <Box display={"flex"} justifyContent={"center"}>
                  <Typography fontWeight={"bold"} color={"primary"}>
                    Welcome {`to ${title}`}
                  </Typography>
                </Box>
              }
            />
            <CardContent>
              <Formik
                initialValues={initialValues}
                onSubmit={(values, helpers) => {
                  login(values)
                    .unwrap()
                    .then(
                      (user) => {
                        dispatch(updateCurrentUser(user));
                        dispatch(
                          updateMessage({
                            severity: "success",
                            message: "Log in success",
                          })
                        );
                        handleNavigation(user);
                      },
                      (error) => {
                        console.log(error);
                        dispatch(
                          updateMessage({
                            severity: "error",
                            message: "Wrong username or password",
                          })
                        );
                      }
                    )
                    .catch((err) => console.log("network err", err));
                }}
                validationSchema={validationSchema}
              >
                <Form>
                  <Stack rowGap={2}>
                    <Box
                      display={"flex"}
                      justifyContent={"center"}
                      alignItems={"center"}
                    >
                      <Field name="username">
                        {(props) => {
                          const { field, form, meta } = props;
                          return (
                            <Stack>
                              <TextField
                                fullWidth
                                label="Username"
                                variant="outlined"
                                name="username"
                                id="username"
                                {...field}
                              />
                              <Typography variant="body2" color={"error"}>
                                {meta.touched && meta.error}
                              </Typography>
                            </Stack>
                          );
                        }}
                      </Field>
                    </Box>
                    <Box display={"flex"} justifyContent={"center"}>
                      <Field name="password">
                        {(props) => {
                          const { field, form, meta } = props;
                          return (
                            <Stack>
                              <TextField
                                label="Password"
                                variant="outlined"
                                fullWidth
                                type="password"
                                {...field}
                              />
                              <Typography variant="body2" color={"error"}>
                                {meta.touched && meta.error}
                              </Typography>
                            </Stack>
                          );
                        }}
                      </Field>
                    </Box>
                    <Box
                      display="flex"
                      justifyContent={"center"}
                      width={"100%"}
                    >
                      <LoadingButton
                        variant="contained"
                        size="small"
                        loading={isLoading}
                        type="submit"
                        style={{ width: "30%" }}
                      >
                        Login
                      </LoadingButton>
                    </Box>
                  </Stack>
                </Form>
              </Formik>
            </CardContent>
          </Card>
        </Box>
      </Stack>
    );
  } else {
    return <MainHomePage />;
  }
}

export function MainHomePage() {
  const [value, setValue] = useState(0);
  const handleNext = () => setValue(2);
  const goHome = () => setValue(0);
  const theme = useTheme();
  return (
    <Box>
      <CustomTabPanel value={value} index={0}>
        <Stack rowGap={1} height={"100%"} pt={2}>
          <Grid container spacing={1} px={2}>
            <Grid
              item
              xs={6}
              display={"flex"}
              flexDirection={"column"}
              justifyContent={"center"}
            >
              <Box my={2} display={"flex"}>
                <Typography variant="h4" fontWeight={"bold"} color={"primary"}>
                  Customized just for you
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6}></Grid>
            <Grid item xs={6}>
              <Box
                my={2}
                display={"flex"}
                height={"100%"}
                alignItems={"center"}
              >
                <Typography
                  variant="body1"
                  fontWeight={"bold"}
                  color={"textSecondary"}
                >
                  Run you business with the best customizable and flexible tool
                  for sales, expenses, inventory and HRM for best insights
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6}>
              <CardMedia component={"img"} src="assets/lion.png" />
            </Grid>
            <Grid item xs={12}>
              <Box my={2} justifyContent={"space-between"}>
                <Button variant="text" onClick={() => setValue(1)}>
                  <Typography
                    fontWeight={"bold"}
                    variant="body2"
                    style={{ textDecoration: "underline" }}
                  >
                    Get 10% off for the first 3 months
                  </Typography>
                </Button>
              </Box>
              <Box display={"flex"} justifyContent={"center"}>
                <Button variant="contained">Our pricing plans</Button>
              </Box>
            </Grid>
          </Grid>
        </Stack>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <RegistrationForm next={handleNext} home={goHome} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <Confirmation home={goHome} />
      </CustomTabPanel>
    </Box>
  );
}

function RegistrationForm({ next, home }) {
  return (
    <Formik
      initialValues={{
        first_name: "",
        last_name: "",
        email: "",
        location: "",
        phone_number: null,
        accept: false,
      }}
      onSubmit={(values) => {
        next();
      }}
      validationSchema={Yup.object({
        first_name: Yup.string().required("required"),
        last_name: Yup.string().required("required"),
        email: Yup.string().email("Invalid email"),
        location: Yup.string().required("required"),
        phone_number: Yup.number().required("required"),
      })}
    >
      <Form>
        <Stack rowGap={2} p={2} mt={2}>
          <Box display={"flex"} justifyContent={"center"}>
            <Typography variant="h5" color={"primary"} fontWeight={"bold"}>
              Get started with Restpoint
            </Typography>
          </Box>
          <Field name="first_name">
            {({ field, meta }) => (
              <TextField
                {...field}
                required
                label="First name"
                helperText={
                  <Typography variant="body2" color={"error"}>
                    {meta.touched && meta.error}
                  </Typography>
                }
              />
            )}
          </Field>
          <Field name="last_name">
            {({ field, meta }) => (
              <TextField
                {...field}
                required
                label="Last name"
                helperText={
                  <Typography variant="body2" color={"error"}>
                    {meta.touched && meta.error}
                  </Typography>
                }
              />
            )}
          </Field>
          <Field name="email">
            {({ field, meta }) => (
              <TextField
                {...field}
                type="email"
                required
                label="Email name"
                helperText={
                  <Typography variant="body2" color={"error"}>
                    {meta.touched && meta.error}
                  </Typography>
                }
              />
            )}
          </Field>
          <Field name="phone_number">
            {({ field, meta }) => (
              <TextField
                {...field}
                type="number"
                required
                label="Phone number"
                helperText={
                  <Typography variant="body2" color={"error"}>
                    {meta.touched && meta.error}
                  </Typography>
                }
              />
            )}
          </Field>
          <Field name="location">
            {({ field, meta }) => (
              <TextField
                {...field}
                required
                label="Location"
                helperText={
                  <Typography variant="body2" color={"error"}>
                    {meta.touched && meta.error}
                  </Typography>
                }
              />
            )}
          </Field>
          <FormControlLabel
            label="Accept terms and conditions"
            control={
              <Field name="accept">
                {({ field, form }) => {
                  return (
                    <Checkbox
                      size="small"
                      checked={field.value}
                      onClick={() => form.setFieldValue("accept", !field.value)}
                    />
                  );
                }}
              </Field>
            }
          />
          <Box display={"flex"} columnGap={2}>
            <Button>
              <Typography
                variant="body2"
                color={"primary"}
                style={{ textDecoration: "underline" }}
              >
                Terms and Conditions
              </Typography>
            </Button>
            <Button>
              <Typography
                variant="body2"
                color={"primary"}
                style={{ textDecoration: "underline" }}
              >
                Privacy policy
              </Typography>
            </Button>
            <Button>
              <Typography
                variant="body2"
                color={"primary"}
                style={{ textDecoration: "underline" }}
              >
                Our offers
              </Typography>
            </Button>
          </Box>
          <Field>
            {({ form }) => {
              return (
                <Box display={"flex"} justifyContent={"space-between"}>
                  <Button
                    variant="contained"
                    startIcon={<Home />}
                    onClick={() => home()}
                  >
                    Home
                  </Button>
                  <LoadingButton
                    variant="contained"
                    type="submit"
                    disabled={!form.values.accept}
                    endIcon={<ArrowRight />}
                  >
                    Continue
                  </LoadingButton>
                </Box>
              );
            }}
          </Field>
        </Stack>
      </Form>
    </Formik>
  );
}

function Confirmation({ home }) {
  return (
    <Stack
      rowGap={2}
      p={2}
      width={"50%"}
      alignItems={"center"}
      mx={"auto"}
      mt={4}
    >
      <Box display={"flex"} justifyContent={"center"}>
        <Typography variant="h5" color={"primary"} align="center">
          You're almost there! Check and verify your email to get started.
        </Typography>
      </Box>
      <Typography
        variant="body1"
        color={"text"}
        fontWeight={"bold"}
        align="center"
      >
        Next steps
      </Typography>
      <Typography variant="body2" align="center">
        1. Confirm your email
      </Typography>
      <Typography variant="body2" align="center">
        2. Set up subscription
      </Typography>
      <Typography variant="body2" align="center">
        3. Enjoy using Restpoint
      </Typography>

      <Box display={"flex"} columnGap={2}>
        <Button>
          <Typography
            variant="body2"
            color={"primary"}
            style={{ textDecoration: "underline" }}
          >
            Terms and Conditions
          </Typography>
        </Button>
        <Button>
          <Typography
            variant="body2"
            color={"primary"}
            style={{ textDecoration: "underline" }}
          >
            Privacy policies
          </Typography>
        </Button>
        <Button>
          <Typography
            variant="body2"
            color={"primary"}
            style={{ textDecoration: "underline" }}
          >
            Our offers
          </Typography>
        </Button>
      </Box>
      <Button variant="contained" onClick={() => home()}>
        Home
      </Button>
    </Stack>
  );
}
