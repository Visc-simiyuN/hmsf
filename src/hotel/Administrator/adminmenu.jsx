import {
  CloseOutlined,
  Menu as MenuIcon,
  Close,
  ArrowBack,
  Login,
  Create,
} from "@mui/icons-material";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Divider,
  Drawer,
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Stack,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import {
  loginUnonimUser,
  loginEmployee,
  updateSection,
  updateSelectedChairs,
} from "../../redux/restaurant";
import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router";
import { StyledModal } from "../components";
import MainDrawer from "../drawer";

const RestaurantAdminMenu = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const cart = useSelector((state) => state.restaurant.selectedfoodlist);
  const current_user = useSelector((state) => state.restaurant.user);
  const sections = useSelector((state) => state.restaurant.section);
  const section = useSelector((state) => state.restaurant.selected_section);
  const alltables = useSelector((state) =>
    state.restaurant.stations.filter((st) => st.type === "table")
  );
  const allhuts = useSelector((state) =>
    state.restaurant.stations.filter((st) => st.type === "shade")
  );
  const station = useSelector((state) => state.restaurant.station);
  const selected_chairs = useSelector(
    (state) => state.restaurant.selected_chairs
  );
  const [anchorElement, setAnchorElement] = useState(null);
  const [openMenu, setOpenMenu] = useState(false);

  const tables = alltables.filter((table) => table.section.id === section.id);
  const huts = allhuts.filter((hut) => hut.section.id === section.id);

  useEffect(() => {
    dispatch(updateSection(sections[0]));
  }, []);

  return (
    <Stack rowGap={1}>
      <Drawer open={openMenu}>
        <Box
          p={2}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
          backgroundColor={theme.palette.common}
        >
          <ListItemText primary="VS" secondary="Menu" />
          <IconButton
            size="small"
            onClick={() => {
              setOpenMenu(false);
            }}
          >
            <ArrowBack color="error" fontSize="small" />
          </IconButton>
        </Box>
        <Divider />
        <Box>
          <MainDrawer openDrawer={setOpenMenu} />
        </Box>
      </Drawer>
      <Outlet />
    </Stack>
  );
};

export default RestaurantAdminMenu;
