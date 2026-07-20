import {
  Card,
  CardHeader,
  CardContent,
  Container,
  Grid,
  CardActionArea,
  Stack,
  Typography,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Divider,
  Button,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import {
  subscriptionSelector,
  updateSubscriptions,
} from "../redux/subscription";
import { useEffect, useState } from "react";
import instance from "../scripts/axios_instance";
import { green, grey, teal } from "@mui/material/colors";
import { LoadingButton } from "@mui/lab";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Subscription = (props) => {
  const { title } = props.item;
  return (
    <Card sx={{ bgcolor: green[200] }}>
      <CardHeader title={title} />
      <CardContent>
        <Chip label={title} />
      </CardContent>
    </Card>
  );
};

export default function Subscriptions() {
  const navigate = useNavigate();

  const subs = useSelector(subscriptionSelector);
  const [subscriptions, setSubscriptions] = useState(subs);
  const [selectedSubscription, setSelectedSubscription] = useState(null);
  const [open, setOpen] = useState(false);
  const [timeout, setTimeout] = useState(false);

  // async function loader() {
  //   await instance
  //     .get("portal/subscription/")
  //     .then((resp) => {
  //       setSubscriptions(resp.data);
  //     })
  //     .catch((error) => {
  //       setSubscriptions(subs);
  //       if (error.response) {
  //       } else if (error.request) {
  //         setSubscriptions(subs);
  //       }
  //     });
  // }
  const dispatch = useDispatch();
  // useEffect(() => {
  //   loader();
  // }, [timeout]);

  const handlePlanClick = (subscription) => {
    setSelectedSubscription(subscription);
    setOpen(true);
  };
  const phoneForm = useFormik({
    initialValues: { phone_number: "" },
    onSubmit: (values) => {},
    validationSchema: Yup.object({
      phone_number: Yup.string()
        .required("* required")
        .max(10, "invalid phone number")
        .matches(/^[0-9]+$/, "invalid format"),
    }),
  });
  console.log(subs);

  useGSAP(() => {
    gsap.from(".trial", {
      y: -200,
      stagger: { amount: 2, from: "edges", grid: [2, 4], ease: "power1.out" },
      duration: 2,
      ease: "bounce.out",
    });
  });

  const tween = gsap.from(".trial", {
    y: -200,
    stagger: { amount: 2, from: "edges", grid: [2, 4], ease: "power1.out" },
    duration: 2,
    ease: "bounce.out",
  });

  return (
    <Stack rowGap={2} bgcolor={grey[200]} height={"fit-content"} p={2}>
      <Typography variant="h5" color={"primary"} mx={"auto"}>
        My Wifi Company Inc.
      </Typography>
      <Typography variant="h6" color={"primary"} mx={"auto"}>
        Subscription plans
      </Typography>
      <Typography variant="subtitle1" color={"textSecondary"} mx={"auto"}>
        Choose a plan that best suits you!
      </Typography>
      <Grid
        container
        spacing={2}
        columns={{ xs: 6, sm: 6, md: 9, lg: 12, xl: 12 }}
      >
        {subscriptions ? (
          subscriptions.map((subscription) => {
            return (
              <Grid item xs={3} key={subscription.id} className="trial">
                <CardActionArea
                  onClick={() => handlePlanClick(subscription)}
                  onMouseEnter={() => {
                    tween.play();
                  }}
                >
                  <Subscription item={subscription} />
                </CardActionArea>
              </Grid>
            );
          })
        ) : (
          <Grid
            item
            xs={6}
            sm={6}
            md={9}
            lg={12}
            xl={12}
            display={"flex"}
            m={"10em"}
          >
            <Typography variant="h6" mx={"auto"} color={"error"}>
              Site under maintenance, thank you for your patience :)
            </Typography>
          </Grid>
        )}
      </Grid>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth={"md"}
      >
        <DialogTitle>Make Payment</DialogTitle>
        <Divider variant="middle" />
        <form
          onSubmit={(e) => {
            e.preventDefault(), phoneForm.handleSubmit(e);
          }}
        >
          <DialogContent
            sx={{ display: "flex", flexDirection: "column", rowGap: 2 }}
          >
            {selectedSubscription ? (
              <Typography variant="h6" color={"textSecondary"} mx={"auto"}>
                {selectedSubscription.title}
              </Typography>
            ) : null}
            <TextField
              id="phone_number"
              name="phone_number"
              {...phoneForm.getFieldProps("phone_number")}
              helperText="enter registered MPesa or Airtel money number"
              label={
                phoneForm.errors.phone_number ? (
                  <Typography color={"error"} variant="subtitle1">
                    {phoneForm.errors.phone_number}
                  </Typography>
                ) : (
                  "Mobile number"
                )
              }
            />

            <LoadingButton
              variant="contained"
              type="submit"
              loading={phoneForm.isSubmitting}
            >
              Submit
            </LoadingButton>
          </DialogContent>
        </form>
      </Dialog>
      <Button variant="contained" onClick={() => navigate("/hotel")}>
        Menu Sample
      </Button>
      <Typography variant="subtitle1" color={"textSecondary"} mx={"auto"}>
        <p>copyright (c) 2025</p>
      </Typography>
    </Stack>
  );
}
