import {
  AddCircle,
  AddCircleOutline,
  ArrowBack,
  ArrowForward,
  DoNotDisturbOn,
  DoNotDisturbOnOutlined,
} from "@mui/icons-material";
import {
  Card,
  CardContent,
  CardMedia,
  Modal,
  styled,
  Typography,
  Box,
  useTheme,
  Zoom,
  IconButton,
  Stack,
  ListItemText,
  Avatar,
  MenuItem,
  Drawer,
  Divider,
  AppBar,
  Menu,
  Badge,
  Popover,
  List,
  ListItem,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteNotification, logOut, updateMessage } from "../redux/restaurant";
import MainDrawer, { AccountsDrawer } from "./drawer";
import { Outlet, useNavigate } from "react-router";
import { updateSaleTabNumber } from "../redux/accounts";
import { updateDrawerWidth } from "../redux/commons";
import { getFullUrl } from "../globalComponents/functools";

const ItemCard = ({ item }) => {
  const { product, batch, stock } = item;
  return (
    <Card
      style={{
        height: "100%",
      }}
    >
      <CardMedia component={"img"} height={200} src={product.product_image} />
      <CardContent
        sx={{
          display: "flex",
          flexDirection: "column",
          rowGap: 0.5,
        }}
      >
        <ListItemText
          primary={product.product_name}
          secondary={product.product_code}
        />
        <Typography variant="body" color={"textSecondary"}>
          {product.description}
        </Typography>
        <Typography
          fontWeight={"bold"}
          variant="subtitle1"
          color={"textSecondary"}
        >
          Ksh. {batch.maximum_selling_price}
        </Typography>
      </CardContent>
    </Card>
  );
};
const ServiceItemCard = ({ item }) => {
  const { title, image } = item;
  const { service_variants } = useSelector((state) => state.inventory);

  const variants = service_variants.filter((v) => v.service_id == item.id);
  console.log(item);
  return (
    <Card>
      <CardMedia component={"img"} height={200} src={`/${image}`} />
      <CardContent
        sx={{
          display: "flex",
          flexDirection: "column",
          rowGap: 0.5,
        }}
      >
        <Typography mx={"auto"} variant="subtitle1" color={"textSecondary"}>
          {title}
        </Typography>
        <Typography
          mx={"auto"}
          fontWeight={"bold"}
          variant="subtitle2"
          color={"textSecondary"}
        >
          Ksh. {variants[0]?.price}
        </Typography>
        <Typography mx={"auto"} variant="body2" color={"textSecondary"}>
          {variants[0]?.title}
        </Typography>
      </CardContent>
    </Card>
  );
};

const ItemAdvertCard = ({ item }) => {
  const theme = useTheme();
  const { title, variants, offered_variant } = item;
  const original_variant = variants.filter(
    (original) => original.id === offered_variant.id
  )[0];

  return (
    <Card style={{ backgroundColor: theme.palette.grey[200] }}>
      <CardMedia
        component={"img"}
        height={300}
        src={`/${offered_variant.image}`}
      />
      <CardContent
        style={{
          display: "flex",
          flexDirection: "column",
          rowGap: 1,
        }}
      >
        <Typography mx={"auto"} variant="h6" color={"textSecondary"}>
          {title} - {offered_variant.title}
        </Typography>
        <Box display={"flex"} columnGap={1} justifyContent={"center"}>
          <Typography variant="subtitle1" color={"textSecondary"}>
            Was
          </Typography>
          <Typography style={{ textDecoration: "line-through" }}>
            Ksh. {original_variant.price}
          </Typography>
        </Box>
        <Typography mx={"auto"} variant="subtitle1" color={"textSecondary"}>
          Now Ksh. {offered_variant.price}
        </Typography>
      </CardContent>
    </Card>
  );
};
const RoomCard = ({ item }) => {
  const theme = useTheme();

  const { title, category, services, image } = item;

  return (
    <Card style={{ backgroundColor: theme.palette.grey[200] }}>
      <CardMedia component={"img"} height={300} src={`/${image}`} />
      <CardContent
        sx={{
          display: "flex",
          flexDirection: "column",
          rowGap: 1,
        }}
      >
        <Typography mx={"auto"} variant="h6" color={"textSecondary"}>
          {title} - {category.title}
        </Typography>
        <Typography mx={"auto"} variant="subtitle1" color={"textSecondary"}>
          {services[1].title}
        </Typography>

        <Typography mx={"auto"} variant="subtitle1" color={"textSecondary"}>
          Ksh. {services[1].price + category.price}
        </Typography>
      </CardContent>
    </Card>
  );
};

const RoomAdvertCard = ({ item }) => {
  const theme = useTheme();
  const { title, category, services, image } = item;
  return (
    <Card style={{ backgroundColor: theme.palette.secondary.light }}>
      <CardMedia component={"img"} height={300} src={`/${image}`} />
      <CardContent
        sx={{
          display: "flex",
          flexDirection: "column",
          rowGap: 1,
        }}
      >
        <Typography mx={"auto"} variant="h6" color={"textSecondary"}>
          {title} - {category.title}
        </Typography>
        <Typography mx={"auto"} variant="subtitle1" color={"textSecondary"}>
          {services[1].title}
        </Typography>
        <Typography mx={"auto"} variant="subtitle1" color={"textSecondary"}>
          Ksh. {services[1].price + category.price}
        </Typography>
      </CardContent>
    </Card>
  );
};

const Topping = ({ item }) => {
  const { image, title, price, description } = item;
  return (
    <Card>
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
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
};

const StyledModal = styled(Modal)(({ theme }) => ({
  zIndex: theme.zIndex.appBar - 1,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
}));

const AlertComponent = () => {
  const theme = useTheme();
  const dispatch = useDispatch();

  const message = useSelector((state) => state.restaurant.message);
  const [z, setZ] = useState(theme.zIndex.modal + 1);

  const closeMessage = () => {
    dispatch(updateMessage(null));
  };

  useEffect(() => {
    setTimeout(() => {
      dispatch(updateMessage(null));
    }, 5000);
  }, [message]);

  return (
    <Box
      display={message ? "flex" : "none"}
      bgcolor={
        message?.level == 0
          ? theme.palette.error.light
          : message?.level == 1
          ? theme.palette.warning.light
          : theme.palette.success.light
      }
      width={"50%"}
      minWidth={"20%"}
      position={"absolute"}
      top={"10%"}
      p={1}
      left={"25%"}
      mx={"auto"}
      alignItems={"center"}
      justifyContent={"space-between"}
      borderRadius={theme.shape.borderRadius - 2}
      zIndex={z}
    >
      <Zoom in={true}>
        <Typography
          color={theme.palette.common.white}
          variant="subtitle2"
          mx={"auto"}
        >
          {message?.text}
        </Typography>
      </Zoom>
      {/* <IconButton size="small" onClick={closeMessage}>
        <Cancel fontSize="small" />
      </IconButton> */}
    </Box>
  );
};
export {
  ServiceItemCard,
  ItemCard,
  RoomCard,
  Topping,
  RoomAdvertCard,
  ItemAdvertCard,
  AlertComponent,
  StyledModal,
};

const MainContainer = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const current_user = useSelector((state) => state.restaurant.user);
  const notifications = useSelector((state) => state.restaurant.notifications);
  const [anchorElement, setAnchorElement] = useState(null);
  const [openMenu, setOpenMenu] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const cart = useSelector((state) => state.restaurant.selectedfoodlist);

  const handleClose = () => {
    dispatch(deleteNotification());
    setAnchorEl(null);
  };

  const user = useSelector((state) => state.main.user);
  const { drawerWidth, max_view } = useSelector((state) => state.commons);
  const minimizeDrawer = () => {
    dispatch(updateDrawerWidth(!max_view));
  };

  return (
    <Stack mt={2}>
      <Drawer
        variant="permanent"
        style={{ zIndex: theme.zIndex.appBar - 1 }}
        PaperProps={{
          style: {
            width: `${drawerWidth.lg}%`,
          },
        }}
      >
        <Box
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
          backgroundColor={theme.palette.grey[200]}
          mt={8}
          px={2}
        >
          <ListItemText primary="VS" secondary="Menu" />
          <IconButton size="small" onClick={minimizeDrawer}>
            {max_view ? (
              <ArrowBack color="primary" fontSize="small" />
            ) : (
              <ArrowForward color="primary" fontSize="small" />
            )}
          </IconButton>
        </Box>
        <Divider />
        <Box>
          <MainDrawer openDrawer={setOpenMenu} />
        </Box>
      </Drawer>
      <Box ml={`${drawerWidth.lg}%`} width={`${100 - drawerWidth.lg}%`}>
        <Outlet />
      </Box>
    </Stack>
  );
};
export const AccountsMainContainer = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const current_user = useSelector((state) => state.restaurant.user);
  const notifications = useSelector((state) => state.restaurant.notifications);
  const [anchorElement, setAnchorElement] = useState(null);
  const [openMenu, setOpenMenu] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const cart = useSelector((state) => state.restaurant.selectedfoodlist);

  const { drawerWidth, max_view } = useSelector((state) => state.commons);
  const minimizeDrawer = () => {
    dispatch(updateDrawerWidth(!max_view));
  };
  const handleClose = () => {
    dispatch(deleteNotification());
    setAnchorEl(null);
  };

  return (
    <Stack p={2} mt={5}>
      <Drawer
        variant="permanent"
        style={{ zIndex: theme.zIndex.appBar - 1 }}
        PaperProps={{
          style: {
            width: `${drawerWidth.lg}%`,
          },
        }}
      >
        <Box
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
          backgroundColor={theme.palette.grey[200]}
          mt={8}
          px={2}
        >
          <ListItemText primary="VS" secondary="Menu" />
          <IconButton size="small" onClick={minimizeDrawer}>
            {max_view ? (
              <ArrowBack color="primary" fontSize="small" />
            ) : (
              <ArrowForward color="primary" fontSize="small" />
            )}
          </IconButton>
        </Box>
        <Divider />
        <Box>
          <AccountsDrawer openDrawer={setOpenMenu} />
        </Box>
      </Drawer>
      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        onClose={handleClose}
      >
        <Stack display={"flex"} rowGap={0.25} p={0.5}>
          <Box display={"flex"} justifyContent={"center"} alignItems={"center"}>
            <Typography
              variant="subtitle1"
              color={"primary"}
              fontWeight={"bold"}
            >
              Notifications
            </Typography>
          </Box>
          <Divider />
          <List dense>
            {notifications.map((notice, index) => (
              <ListItem
                key={notice.time}
                style={{ backgroundColor: index % 2 == 0 && "aliceblue" }}
              >
                <ListItemText
                  primary={`${notice.date} ${notice.time} ${notice.message}`}
                />
              </ListItem>
            ))}
          </List>
        </Stack>
      </Popover>
      <AlertComponent />
      <Box ml={`${drawerWidth.lg}%`} width={`${100 - drawerWidth.lg}%`}>
        <Outlet />
      </Box>
    </Stack>
  );
};
const ImageInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(10%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
  border: "2px solid grey",
});

export { MainContainer, ImageInput };
