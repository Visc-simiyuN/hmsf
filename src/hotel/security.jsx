import {
  Box,
  Button,
  Divider,
  Grid,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import { ArrowBack } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import {
  createVehicle,
  removeVehicle,
  updateMessage,
} from "../redux/restaurant";
import { a11yProps, CustomTabPanel } from "../globalComponents/tabset";

const SecurityAccommodation = () => {
  const [value, setValue] = useState(0);
  const [vehicle, setVehicle] = useState(null);

  return (
    <Stack rowGap={1}>
      <Tabs
        style={{ padding: 0, margin: 0 }}
        value={value}
        onChange={(event, newValue) => {
          setValue(newValue);
        }}
      >
        <Tab style={{ padding: 0 }} label="List" {...a11yProps(0)} />
        <Tab style={{ padding: 0 }} label="Register" {...a11yProps(1)} />
        <Tab
          style={{ display: vehicle ? "flex" : "none" }}
          label={vehicle?.plate_number}
          {...a11yProps(2)}
        />
      </Tabs>
      <Divider />
      <CustomTabPanel value={value} index={0}>
        <VehicleList setVehicle={setVehicle} setValue={setValue} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <VehicleEntryForm />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <VehicleView
          vehicle={vehicle}
          setValue={setValue}
          setVehicle={setVehicle}
        />
      </CustomTabPanel>
    </Stack>
  );
};

const VehicleView = ({ vehicle, setValue, setVehicle }) => {
  const dispatch = useDispatch();
  const handleRemoveVehicle = () => {
    dispatch(removeVehicle(vehicle.id));
  };
  return (
    <Stack rowGap={1} display={"flex"}>
      <Box display={"flex"} justifyContent={"space-between"}>
        <IconButton
          size="small"
          onClick={() => {
            setValue(0);
            setVehicle(null);
          }}
        >
          <ArrowBack fontSize="small" color="primary" />
        </IconButton>
        <Button variant="contained" size="small" onClick={handleRemoveVehicle}>
          Exit
        </Button>
      </Box>
      <ListItemText
        primary={`${vehicle?.first_name} ${vehicle?.last_name}`}
        secondary="Owner"
      />
      <ListItemText
        primary={`${vehicle?.make} ${vehicle?.plate_number}`}
        secondary="Details"
      />
      <ListItemText primary={vehicle?.phone} secondary="Contact" />
    </Stack>
  );
};

const VehicleEntryForm = () => {
  const dispatch = useDispatch();
  const vehicleForm = useFormik({
    initialValues: {
      make: "",
      plate_number: "",
      first_name: "",
      last_name: "",
      phone: "",
    },
    onSubmit: (values) => {
      dispatch(createVehicle(values));
      dispatch(updateMessage({ level: 2, text: "Vehicle created!" }));
      vehicleForm.handleReset();
    },
    validationSchema: Yup.object({
      make: Yup.string().required("required"),
      plate_number: Yup.string().required("required"),
      first_name: Yup.string().required("required"),
      last_name: Yup.string().required("required"),
      phone: Yup.string().required("required"),
    }),
  });
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        vehicleForm.handleSubmit(e);
      }}
    >
      <Stack rowGap={1}>
        <Grid container spacing={1}>
          <Grid item xs={6}>
            <TextField
              id="first_name"
              name="first_name"
              fullWidth
              size="small"
              variant="outlined"
              label="First name"
              helperText={
                vehicleForm.touched.first_name && vehicleForm.errors.first_name
                  ? vehicleForm.errors.first_name
                  : null
              }
              {...vehicleForm.getFieldProps("first_name")}
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              id="last_name"
              name="last_name"
              fullWidth
              size="small"
              variant="outlined"
              label="Last name"
              helperText={
                vehicleForm.touched.last_name && vehicleForm.errors.last_name
                  ? vehicleForm.errors.last_name
                  : null
              }
              {...vehicleForm.getFieldProps("last_name")}
            />
          </Grid>
        </Grid>
        <TextField
          id="phone"
          name="phone"
          fullWidth
          size="small"
          variant="outlined"
          label="Phone"
          helperText={
            vehicleForm.touched.phone && vehicleForm.errors.phone
              ? vehicleForm.errors.phone
              : null
          }
          {...vehicleForm.getFieldProps("phone")}
        />
        <Grid container spacing={1}>
          <Grid item xs={6}>
            <TextField
              id="plate_number"
              name="plate_number"
              fullWidth
              size="small"
              variant="outlined"
              label="Plate number"
              helperText={
                vehicleForm.touched.plate_number &&
                vehicleForm.errors.plate_number
                  ? vehicleForm.errors.plate_number
                  : null
              }
              {...vehicleForm.getFieldProps("plate_number")}
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              id="make"
              name="make"
              fullWidth
              size="small"
              variant="outlined"
              label="Make"
              helperText={
                vehicleForm.touched.make && vehicleForm.errors.make
                  ? vehicleForm.errors.make
                  : null
              }
              {...vehicleForm.getFieldProps("make")}
            />
          </Grid>
        </Grid>
        <Box display={"flex"} justifyContent={"center"}>
          <Button
            variant="contained"
            size="small"
            type="submit"
            style={{ width: "60%" }}
          >
            Submit
          </Button>
        </Box>
      </Stack>
    </form>
  );
};

const VehicleList = ({ setVehicle, setValue }) => {
  const theme = useTheme();
  const dispatch = useDispatch();

  const handleVehicleClick = (vehicle) => {
    setVehicle(vehicle);
    setValue(2);
  };
  const handleRemoveVehicle = (id) => {
    dispatch(removeVehicle(id));
  };
  const vehicles = useSelector((state) => state.restaurant.vehicles);
  return (
    <List dense>
      {vehicles.length > 0 ? (
        vehicles.map((vehicle, index) => {
          return (
            <Box
              bgcolor={index % 2 == 0 ? theme.palette.grey[200] : null}
              key={vehicle.id}
              p={1}
              borderRadius={theme.shape.borderRadius}
              display={"flex"}
              justifyContent={"space-between"}
              alignItems={"center"}
            >
              <ListItemButton onClick={() => handleVehicleClick(vehicle)}>
                <ListItemText
                  primary={vehicle.plate_number}
                  secondary={`${vehicle.first_name} ${vehicle.last_name}`}
                />
              </ListItemButton>
              <Button
                size="small"
                variant="contained"
                onClick={() => handleRemoveVehicle(vehicle.id)}
              >
                Exit
              </Button>
            </Box>
          );
        })
      ) : (
        <Box p={2}>
          <Typography color={"primary"}>No vehicles</Typography>
        </Box>
      )}
    </List>
  );
};
export default SecurityAccommodation;
