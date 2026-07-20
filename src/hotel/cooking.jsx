import {
  ArrowLeft,
  ChevronLeftRounded,
  ShoppingCart,
} from "@mui/icons-material";
import {
  Badge,
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardHeader,
  CardMedia,
  Divider,
  Grid,
  Grow,
  IconButton,
  Slide,
  Stack,
  Typography,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { addTocart } from "../redux/restaurant";
import Carousel from "react-material-ui-carousel";
import { useState } from "react";
import {
  brown,
  deepOrange,
  green,
  grey,
  orange,
  red,
  teal,
  yellow,
} from "@mui/material/colors";
import { useNavigate } from "react-router";

const Cooking = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const menu_items = useSelector((state) => state.restaurant.menu);
  const cart = useSelector((state) => state.restaurant.cart);
  const ads = useSelector((state) => state.restaurant.ads);
  const [currentItem, setCurrentItem] = useState(ads[3]);

  const handleItemClick = (item) => {
    dispatch(addTocart(item));
  };

  return (
    <Stack rowGap={3}>
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        columnGap={1}
        px={3}
      >
        <Button
          variant="contained"
          startIcon={<ChevronLeftRounded />}
          onClick={() => {
            navigate("/");
          }}
        >
          Back
        </Button>
        <IconButton
          onClick={() =>
            alert("Cart available in full version. Request for demo session")
          }
        >
          <Badge
            badgeContent={
              <Typography color={"primary"}>{cart.length}</Typography>
            }
          >
            <ShoppingCart color="primary" />
          </Badge>
        </IconButton>
      </Box>
      <Box display={"flex"} justifyContent={"space-evenly"} columnGap={1}>
        <Button variant="contained">Breakfast</Button>
        <Button variant="contained">Meals</Button>
        <Button variant="contained">Beverages</Button>
        <Button variant="contained">Combo Dish</Button>
        <Button variant="contained">Special</Button>
      </Box>
      <Divider />
      <Box display={"flex"} bgcolor={orange[100]} p={3}>
        <CardActionArea
          onClick={() => alert("Booking available in full version")}
        >
          <Box minWidth={"50%"}>
            <Grow enter={true} timeout={{ enter: 500, exit: 500, appear: 500 }}>
              <RoomCard item={currentItem} />
            </Grow>
          </Box>
        </CardActionArea>
      </Box>

      <Grid
        bgcolor={orange[100]}
        container
        spacing={2}
        columns={{ xs: 6, sm: 6, md: 9, lg: 12, xl: 12 }}
      >
        {menu_items.map((item) => {
          return (
            <Grid item xs={3} key={item.id}>
              <CardActionArea
                onClick={() => {
                  handleItemClick(item);
                }}
              >
                <ItemCard item={item} />
              </CardActionArea>
            </Grid>
          );
        })}
      </Grid>
    </Stack>
  );
};

const ItemCard = ({ item }) => {
  const { image, title, price, description } = item;
  return (
    <Card>
      <CardMedia component={"img"} height={200} src={image} />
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
        <Typography mx={"auto"} variant="subtitle1" color={"textSecondary"}>
          Ksh. {price}
        </Typography>
        <Typography mx={"auto"} variant="subtitle1" color={"textSecondary"}>
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
};
const RoomCard = ({ item }) => {
  const { image, title, price, description } = item;
  return (
    <Card>
      <CardHeader subheader="Offer of the day" />
      <CardMedia component={"img"} height={300} src={image} />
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
        <Typography mx={"auto"} variant="subtitle1" color={"textSecondary"}>
          Ksh. {price}
        </Typography>
        <Typography mx={"auto"} variant="subtitle1" color={"textSecondary"}>
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default Cooking;
