import { Notifications, ShoppingCart } from "@mui/icons-material";
import {
  Box,
  useTheme,
  IconButton,
  Stack,
  ListItemText,
  Avatar,
  MenuItem,
  AppBar,
  Menu,
  Badge,
  CssBaseline,
  ListItemButton,
  Alert,
  Button,
  Typography,
} from "@mui/material";
import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useLocation, useNavigate } from "react-router";
import { updateSaleTabNumber } from "../redux/accounts";
import {
  updateCurrentDomain,
  updateCurrentUser,
  updateMessage,
} from "../redux/commons";
import {
  setDomain,
  userIsAvailable,
  reconcileUser,
} from "../globalComponents/functools";
import { blueGrey, grey, orange, pink } from "@mui/material/colors";

export default function AppHeaders() {
  const theme = useTheme();
  const { current_user } = useSelector((state) => state.commons);
  const is_present = userIsAvailable();
  const dispatch = useDispatch();

  useEffect(() => {
    setDomain(), reconcileUser();
  }, []);

  return (
    <Stack
      bgcolor={theme.palette.background.default}
      minHeight={"100vh"}
      overflow={"auto"}
    >
      <CssBaseline />
      {is_present ? <UserAppBar /> : <NoUserAppBAr />}
      <Stack mt={5}>
        <Stack
          position={"absolute"}
          left={"40%"}
          zIndex={theme.zIndex.appBar + 10}
        >
          <MessageComponent />
        </Stack>
        <Outlet />
      </Stack>
    </Stack>
  );
}

const UserAppBar = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const notifications = useSelector((state) => state.restaurant.notifications);
  const [anchorElement, setAnchorElement] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const { cart } = useSelector((state) => state.restaurant);
  const { current_user } = useSelector((state) => state.commons);

  const handleLogout = () => {
    dispatch(updateCurrentUser(null));
    //reset local storage
    window.localStorage.removeItem("user");
  };

  const handleLogin = () => {
    navigate("/hotel/auth", { replace: true });
  };

  const handleHomeClick = () => {
    if (!location.pathname.includes("portal")) {
      navigate("/home");
    }
  };

  const handleNotification = (e) => {
    if (notifications.length < 1) {
      dispatch(updateMessage({ level: 1, text: "No notifications!" }));
    } else {
      setAnchorEl(e.target);
    }
  };

  const handleCartClick = () => {
    navigate("/hotel/cart");
  };
  useEffect(() => {
    current_user == null && navigate("/auth");
  }, [current_user]);
  return (
    <AppBar>
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        alignItems={"center"}
        px={2}
        height={60}
      >
        <Stack
          display={{
            xs: "none",
            sm: "none",
            md: "flex",
            lg: "flex",
            xl: "flex",
          }}
          width={"fit-content"}
          mx={2}
        >
          <ListItemButton onClick={handleHomeClick}>
            <ListItemText
              primary="Viski Softwares"
              secondary="Menu Software"
              primaryTypographyProps={{
                style: { color: theme.palette.common.white },
              }}
              secondaryTypographyProps={{
                style: { color: theme.palette.common.white },
              }}
            />
          </ListItemButton>
        </Stack>
        <Stack
          display={{
            xs: "flex",
            sm: "flex",
            md: "none",
            lg: "none",
            xl: "none",
          }}
          width={"fit-content"}
          mx={2}
        >
          <ListItemButton onClick={handleHomeClick}>
            <ListItemText
              primary="VS"
              secondary="Menu"
              primaryTypographyProps={{
                style: { color: theme.palette.common.white },
              }}
              secondaryTypographyProps={{
                style: { color: theme.palette.common.white },
              }}
            />
          </ListItemButton>
        </Stack>
        <Box
          display={"flex"}
          width={"60%"}
          ml={"auto"}
          alignItems={"center"}
          justifyContent={"end"}
          columnGap={2}
          rowGap={1}
          flexWrap={"wrap"}
        >
          <IconButton size="small" onClick={handleNotification}>
            <Badge badgeContent={notifications.length} color="secondary">
              <Notifications style={{ color: theme.palette.common.white }} />
            </Badge>
          </IconButton>
          {location.pathname.toLowerCase().includes("hotel") && (
            <Badge
              badgeContent={cart.length}
              overlap="circular"
              color="secondary"
            >
              <IconButton size="small" onClick={handleCartClick}>
                <ShoppingCart
                  fontSize="medium"
                  style={{ color: theme.palette.common.white }}
                />
              </IconButton>
            </Badge>
          )}

          <IconButton size="small" onClick={(e) => setAnchorElement(e.target)}>
            <Avatar style={{ height: 28, width: 28 }}>
              {current_user?.username[0].toUpperCase()}
            </Avatar>
          </IconButton>
          <Menu
            anchorEl={anchorElement}
            id="user-account-menu"
            open={Boolean(anchorElement)}
            onClose={() => setAnchorElement(null)}
            onClick={() => setAnchorElement(null)}
            slotProps={{
              paper: {
                elevation: 0,
                sx: {
                  overflow: "visible",
                  filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                  mt: 1.5,
                  "& .MuiAvatar-root": {
                    width: 32,
                    height: 32,
                    ml: -0.5,
                    mr: 1,
                  },
                  "&::before": {
                    content: '""',
                    display: "block",
                    position: "absolute",
                    top: 0,
                    right: 14,
                    width: 10,
                    height: 10,
                    bgcolor: "background.paper",
                    transform: "translateY(-50%) rotate(45deg)",
                    zIndex: 0,
                  },
                },
              },
            }}
            transformOrigin={{ horizontal: "right", vertical: "top" }}
            anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
          >
            {current_user ? (
              <MenuItem>Welcome {current_user?.username}</MenuItem>
            ) : (
              <MenuItem>Welcome customer</MenuItem>
            )}

            {current_user ? (
              <MenuItem onClick={handleLogout}>Log out</MenuItem>
            ) : (
              <MenuItem onClick={handleLogin}>Log in</MenuItem>
            )}
          </Menu>
        </Box>
      </Box>
    </AppBar>
  );
};

const NoUserAppBAr = () => {
  const location = useLocation();
  const theme = useTheme();
  const navigate = useNavigate();
  const { current_user } = useSelector((state) => state.commons);
  const handleHomeClick = () => {
    setDomain(null);
    navigate("/");
  };
  const path = location.pathname;
  const home = path == "/";
  const login = path.includes("login");
  const handleLogin = () => {
    navigate("/login");
  };

  useEffect(() => {
    current_user == null && navigate("/auth");
  }, [current_user]);
  return (
    <AppBar>
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        alignItems={"center"}
        px={2}
        height={60}
      >
        <Stack
          display={{
            xs: "none",
            sm: "none",
            md: "flex",
            lg: "flex",
            xl: "flex",
          }}
          width={"fit-content"}
          mx={2}
        >
          <ListItemButton onClick={handleHomeClick}>
            <ListItemText
              primary="Viski Softwares"
              secondary="HM Software"
              primaryTypographyProps={{
                style: { color: theme.palette.common.white },
              }}
              secondaryTypographyProps={{
                style: { color: theme.palette.common.white },
              }}
            />
          </ListItemButton>
        </Stack>
        <Stack
          display={{
            xs: "flex",
            sm: "flex",
            md: "none",
            lg: "none",
            xl: "none",
          }}
          width={"fit-content"}
          mx={2}
        >
          <ListItemButton onClick={handleHomeClick}>
            <ListItemText
              primary="VS"
              secondary="Menu"
              primaryTypographyProps={{
                style: { color: theme.palette.common.white },
              }}
              secondaryTypographyProps={{
                style: { color: theme.palette.common.white },
              }}
            />
          </ListItemButton>
        </Stack>
        <Box display={"flex"} columnGap={0.5}>
          <Button
            variant={home ? "contained" : "text"}
            color="secondary"
            onClick={handleHomeClick}
            size="small"
          >
            <Typography fontWeight={"bold"} variant="body2">
              Home
            </Typography>
          </Button>
          <Button
            size="small"
            color="secondary"
            onClick={handleLogin}
            variant={login ? "contained" : "text"}
          >
            <Typography fontWeight={"bold"} variant="body2">
              Login
            </Typography>
          </Button>
        </Box>
      </Box>
    </AppBar>
  );
};

const MessageComponent = () => {
  const dispatch = useDispatch();
  const { message } = useSelector((state) => state.commons);

  const message_update = useCallback(() => dispatch(updateMessage(null)), []);

  useEffect(() => {
    Boolean(message) && setTimeout(message_update, 10000);
  }, [message]);
  const handleCloseMessage = () => dispatch(updateMessage(null));
  if (message) {
    return (
      <Box>
        <Alert severity={message.severity} onClose={handleCloseMessage}>
          {message.message}
        </Alert>
      </Box>
    );
  } else {
    return <></>;
  }
};
