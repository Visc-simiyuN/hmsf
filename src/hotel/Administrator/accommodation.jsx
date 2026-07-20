import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Divider,
  Grid,
  Grow,
  ListItemButton,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import { RoomAdvertCard, RoomCard } from "../components";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import SecurityAccommodation from "../security";
import { useState } from "react";
import dayjs from "dayjs";
import { a11yProps, CustomTabPanel } from "../../globalComponents/tabset";

const AccommodationHeader = () => {
  const ads = useSelector((state) => state.restaurant.accommodation_ads);
  const user = useSelector((state) => state.restaurant.user);

  const [value, setValue] = useState(0);

  return (
    <Stack rowGap={1}>
      <Tabs
        style={{ padding: 0, margin: 0 }}
        value={value}
        onChange={(event, newValue) => {
          setValue(newValue);
        }}
      >
        <Tab style={{ padding: 0 }} label="Rooms" {...a11yProps(0)} />
        <Tab style={{ padding: 0 }} label="Requests" {...a11yProps(1)} />
      </Tabs>
      <Divider />
      <CustomTabPanel value={value} index={0}>
        <Stack display={"flex"} rowGap={1}>
          <Typography color={"primary"} mx={"auto"}>
            Featured Rooms
          </Typography>
          <Box display="flex" columnGap={1}>
            <CardActionArea onClick={() => handleItemClick(item)}>
              <Card>
                <Box minWidth={"50%"}>
                  <Grow
                    enter={true}
                    timeout={{ enter: 500, exit: 500, appear: 500 }}
                  >
                    <RoomAdvertCard item={ads[0]} />
                  </Grow>
                </Box>
              </Card>
            </CardActionArea>
          </Box>
          <Divider />
          {user !== null && user.jobtype.id == 2 ? (
            <SecurityAccommodation />
          ) : (
            <AdminAcccommodation />
          )}
        </Stack>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <AccommodationRequests />
      </CustomTabPanel>
    </Stack>
  );
};

export default AccommodationHeader;

const AccommodationRequests = () => {
  const requests = useSelector(
    (state) => state.restaurant.accommodation_requests
  );
  return (
    <Stack>
      <Grid container spacing={1}>
        {requests.length ? (
          requests.map((req) => {
            return (
              <Grid item>
                <RoomCard item={req.room} />
                <Card>
                  <CardContent
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      rowGap: 2,
                    }}
                  >
                    <Typography color={"textSecondary"}>
                      Service : {req.service.title} @ {req.service.price}
                    </Typography>
                    <Box
                      display={"flex"}
                      justifyContent={"space-between"}
                      alignItems={"center"}
                    >
                      <Typography color={"textSecondary"}>
                        From : {req.start_date}
                      </Typography>
                      <Typography color={"textSecondary"}>
                        To : {req.end_date}
                      </Typography>
                    </Box>
                    <Typography color={"textSecondary"}>
                      Units {req.quantity}
                    </Typography>
                    <Box
                      display={"flex"}
                      justifyContent={"space-between"}
                      alignItems={"center"}
                    >
                      <Typography
                        color={"textSecondary"}
                        mx={"auto"}
                        fontWeight={"bold"}
                      >
                        Amount{" "}
                        {(req.service.price + req.room.category.price) *
                          req.quantity *
                          dayjs(req.end_date).diff(
                            dayjs(req.start_date),
                            "day"
                          )}
                      </Typography>
                    </Box>
                    <Box
                      display={"flex"}
                      justifyContent={"space-between"}
                      alignItems={"center"}
                    >
                      <Button size="small" variant="contained" color="error">
                        Reject
                      </Button>
                      <Button size="small" variant="contained">
                        Approve
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            );
          })
        ) : (
          <Box
            display={"flex"}
            p={2}
            alignItems={"center"}
            justifyContent={"center"}
          >
            <Typography>No requests</Typography>
          </Box>
        )}
      </Grid>
    </Stack>
  );
};

const AdminAcccommodation = () => {
  const navigate = useNavigate();
  const rooms = useSelector((state) => state.restaurant.rooms);
  const handleItemClick = (item) => {
    navigate("/hotel/home/room", { state: item });
  };
  return (
    <Grid
      container
      spacing={2}
      columns={{ xs: 4, sm: 4, md: 8, lg: 12, xl: 12 }}
    >
      {rooms.map((room) => {
        return (
          <Grid item xs={4} key={room.id}>
            <CardActionArea onClick={() => handleItemClick(room)}>
              <RoomCard item={room} />
            </CardActionArea>
          </Grid>
        );
      })}
    </Grid>
  );
};
