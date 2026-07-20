import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import {
  createNotification,
  createRequest,
  updateMessage,
} from "../redux/restaurant";

const Roomview = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [start_date, setStartDate] = useState(dayjs().format("DD MMM YYYY"));
  const [end_date, setEndDate] = useState(
    dayjs(start_date).add(1, "day").format("DD MMM YYYY")
  );
  const { image, title, category, services, id } = location.state;
  const [service, setSelectedService] = useState(services[0]);
  const [quantity, setQuantity] = useState(1);

  const handleBook = () => {
    const order = {
      room: location.state,
      service,
      quantity,
      start_date,
      end_date,
    };

    dispatch(createRequest(order));
    dispatch(
      createNotification({
        message: "Accommodation : Room booked, complete allocation!",
      })
    );
    dispatch(
      updateMessage({
        level: 2,
        text: "Room booking successful!",
      })
    );
    navigate("/hotel/home/accommodation");
  };

  const handleStartDateChange = (date) => {
    setStartDate(dayjs(date).format("DD MMM YYYY"));
  };
  const handleEndDateChange = (date) => {
    setEndDate(dayjs(date).format("DD MMM YYYY"));
  };

  useEffect(() => {
    let end_date = dayjs(start_date).add(1, "day").format("DD MMM YYYY");
    setEndDate(end_date);
  }, [start_date]);

  return (
    <Card>
      <CardMedia component={"img"} height={400} src={`/${image}`} />
      <CardContent
        sx={{
          display: "flex",
          flexDirection: "column",
          rowGap: 1,
        }}
      >
        <Typography mx={"auto"} variant="h6" color={"textSecondary"}>
          {title}
        </Typography>
        <Typography mx={"auto"} variant="h6" color={"textSecondary"}>
          {category.title} @ Ksh {category.price}
        </Typography>
        <Box display={"flex"} columnGap={2} alignItems={"center"}>
          <Typography>Services</Typography>
          <Select
            size="small"
            variant="standard"
            value={service}
            onChange={(e) => {
              setSelectedService(e.target.value);
            }}
            fullWidth
          >
            {services
              ? services.map((service) => {
                  return (
                    <MenuItem key={service.id} value={service}>
                      {service.title} @ Ksh {service.price}
                    </MenuItem>
                  );
                })
              : null}
          </Select>
        </Box>
        <Box display={"flex"}>
          <TextField
            variant="standard"
            label="Number of rooms"
            type="number"
            fullWidth
            value={quantity}
            onChange={(e) => {
              setQuantity(e.target.value);
            }}
            placeholder="Units"
          />
        </Box>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            disablePast
            label="Starting on"
            format="DD MMM YYYY"
            value={dayjs(start_date)}
            onChange={(val) => handleStartDateChange(val)}
          />
        </LocalizationProvider>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            disablePast
            label="Until on"
            format="DD MMM YYYY"
            value={dayjs(end_date)}
            onChange={(val) => handleEndDateChange(val)}
          />
        </LocalizationProvider>
        <Box display={"flex"}>
          <Typography variant="subtitle1" color={"textSecondary"}>
            Amount Ksh.{" "}
            {(service.price + category.price) *
              quantity *
              dayjs(end_date).diff(dayjs(start_date), "day")}
          </Typography>
        </Box>
        <Box display={"flex"} justifyContent={"space-between"}>
          <Button
            variant="contained"
            color="error"
            onClick={() => {
              navigate("/hotel/home/accommodation");
            }}
          >
            Cancel
          </Button>
          <Button variant="contained" color="primary" onClick={handleBook}>
            Book
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default Roomview;
