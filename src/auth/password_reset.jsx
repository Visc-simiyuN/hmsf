import { LoadingButton } from "@mui/lab";
import {
  Box,
  Button,
  Divider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Field, Form, Formik } from "formik";
import { useNavigate } from "react-router";
import * as Yup from "yup";
import { setDomain } from "../globalComponents/functools";
import { useState } from "react";
import {
  useLazySearchDomainQuery,
  useSearchDomainQuery,
} from "../redux/api/datafetch";
import { useDispatch } from "react-redux";
import { updateMessage } from "../redux/commons";

export default function ActivateAccount() {
  return (
    <Stack alignItems={"center"} mt={10}>
      <Stack rowGap={2} width={"50%"}>
        <Typography variant="h5" mx={"auto"} color={"primary"}>
          Activate account
        </Typography>
        <Divider />
        <Typography variant="body2" color={"textSecondary"}>
          Password must contain at least 8 characters. Blend digits, letters and
          symbols for a much secure password
        </Typography>
        <Formik
          initialValues={{
            password1: "",
            password2: "",
          }}
          validationSchema={Yup.object({
            password1: Yup.string()
              .required("required")
              .min(8, "Pasword too short"),
            password2: Yup.string()
              .required("required")
              .min(8, "Pasword too short"),
          })}
        >
          <Form>
            <Stack rowGap={2}>
              <Field name="password1">
                {({ field }) => (
                  <TextField type="password" placeholder="Password" />
                )}
              </Field>
              <Field name="password2">
                {({ field }) => (
                  <TextField type="password" placeholder="Confirm Password" />
                )}
              </Field>
              <LoadingButton variant="contained">
                Activate account
              </LoadingButton>
            </Stack>
          </Form>
        </Formik>
      </Stack>
    </Stack>
  );
}

export function AnonimLogin() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);

  const [checkDomain, { isLoading, isSuccess, isError }] =
    useLazySearchDomainQuery();

  const handleAnonimLogin = (values, helpers) => {
    checkDomain({ domain: values.domain })
      .unwrap()
      .then(
        (res) => {
          dispatch(
            updateMessage({
              severity: "success",
              message: "Redirecting ...",
            })
          );
          setDomain(res.url);
          navigate("/auth");
        },
        () => {
          dispatch(
            updateMessage({
              severity: "error",
              message: "Name does not exist!",
            })
          );
        }
      );
  };

  return (
    <Stack alignItems={"center"} mt={10}>
      <Stack rowGap={2} width={"50%"}>
        <Typography variant="h5" mx={"auto"} color={"primary"}>
          Domain
        </Typography>
        <Divider />

        <Formik
          initialValues={{
            domain: "",
          }}
          validationSchema={Yup.object({
            domain: Yup.string().required("required"),
          })}
          onSubmit={handleAnonimLogin}
        >
          <Form>
            <Stack rowGap={2}>
              <Field name="domain">
                {({ field, meta }) => {
                  return (
                    <TextField
                      error={meta.touched && meta.error}
                      type="text"
                      {...field}
                      placeholder="Domain"
                    />
                  );
                }}
              </Field>
              <LoadingButton
                variant="contained"
                type="submit"
                loading={isLoading}
              >
                Continue
              </LoadingButton>
            </Stack>
          </Form>
        </Formik>
      </Stack>
    </Stack>
  );
}
