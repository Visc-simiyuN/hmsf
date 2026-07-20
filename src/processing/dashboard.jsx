import {
  Edit,
  Search,
  Add,
  CheckCircle,
  Cancel,
  ArrowBack,
  ArrowForward,
  CheckBox,
  Home,
  House,
  Payment,
  People,
  Receipt,
  Report,
  Settings,
  Email,
  Person,
  PersonPinCircle,
  Phone,
  DeviceHub,
  LocationOn,
  CancelOutlined,
  CheckCircleOutline,
  EditOutlined,
  LockClock,
  DashboardCustomizeOutlined,
} from "@mui/icons-material";
import {
  Typography,
  Box,
  useTheme,
  IconButton,
  Chip,
  Stack,
  ListItemText,
  Avatar,
  MenuItem,
  Divider,
  Badge,
  List,
  ListItemButton,
  ListItemIcon,
  ListItem,
  Tabs,
  Tab,
  Button,
  Grid,
  Input,
  InputAdornment,
  FormControlLabel,
  Radio,
  FormControl,
  InputLabel,
  Select,
  Drawer,
  TextField,
  Collapse,
  Backdrop,
  Card,
  CardContent,
  CardHeader,
  Grow,
  Tooltip,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useLocation, useNavigate } from "react-router";
import { useState } from "react";
import { Field, Form, Formik, useFormik } from "formik";
import * as Yup from "yup";
import { a11yProps, CustomTabPanel } from "../globalComponents/tabset";
import {
  useAddApplicantMutation,
  useAddUserMutation,
  useGetApplicantsQuery,
  useGetCustomersQuery,
  useGetDepartmentsQuery,
  useGetDesignationsQuery,
  useGetEmploymentTermsQuery,
  useGetPaymentModesQuery,
  useGetPeopleConfigsQuery,
  useGetPeopleQuery,
  useGetProfileQuery,
  useGetVendorsQuery,
  useLazyGetDesignationsQuery,
  useUpdatePeopleConfigsMutation,
  useUpdateProfileMutation,
} from "../redux/api/datafetch";
import { DataGrid } from "@mui/x-data-grid";
import { RightDrawer } from "../globalComponents/rightdrawer";
import { updatePurchaseDrawer } from "../redux/accounts";
import {
  openSecondaryDrawer,
  updateDrawerWidth,
  updateMessage,
} from "../redux/commons";
import {
  CalendarIcon,
  DatePicker,
  LocalizationProvider,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LoadingButton } from "@mui/lab";
import dayjs from "dayjs";
import { StyledMessageBox } from "../globalComponents/components";

export default function ProcessingDrawer() {
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [value, setValue] = useState(0);
  const user = useSelector((state) => state.main.user);
  const { drawerWidth, max_view } = useSelector((state) => state.commons);
  const minimizeDrawer = () => {
    dispatch(updateDrawerWidth(!max_view));
  };
  return (
    <Stack>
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
          flexDirection={max_view ? "row" : "column"}
          alignItems={"center"}
          columnGap={1}
          justifyContent={"space-between"}
          backgroundColor={theme.palette.primary.light}
          mt={8}
          overflow={""}
          px={2}
        >
          <ListItemText primary="VS" />
          <IconButton size="small" onClick={minimizeDrawer}>
            {max_view ? (
              <ArrowBack color="primary" fontSize="small" />
            ) : (
              <ArrowForward color="primary" fontSize="small" />
            )}
          </IconButton>
        </Box>
        <Divider />
        <List dense>
          <ListItemButton
            style={{
              backgroundColor:
                (location.pathname == "/processing" ||
                  location.pathname == "/processing") &&
                theme.palette.secondary.light,
            }}
            onClick={() => {
              navigate("/processing", { state: null, replace: false });
            }}
          >
            <ListItemIcon>
              <DashboardCustomizeOutlined color="primary" />
            </ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItemButton>
          <ListItemButton
            style={{
              backgroundColor:
                location.pathname == "/processing/process" &&
                theme.palette.secondary.light,
            }}
            onClick={() => {
              navigate("/processing/process", { state: null, replace: false });
            }}
          >
            <ListItemIcon>
              <People color="primary" />
            </ListItemIcon>
            <ListItemText primary="Processes" />
          </ListItemButton>
          <ListItemButton
            style={{
              backgroundColor:
                location.pathname == "/processing/reports" &&
                theme.palette.secondary.light,
            }}
            onClick={() => {
              navigate("/processing/reports", { state: null, replace: false });
            }}
          >
            <ListItemIcon>
              <Report color="primary" />
            </ListItemIcon>
            <ListItemText primary="Reports" />
          </ListItemButton>
          <ListItemButton
            style={{
              backgroundColor:
                location.pathname == "/processing/settings" &&
                theme.palette.secondary.light,
            }}
            onClick={() => {
              navigate("/processing/settings", { state: null, replace: false });
            }}
          >
            <ListItemIcon>
              <Settings color="primary" />
            </ListItemIcon>
            <ListItemText primary="Settings" />
          </ListItemButton>
          <ListItem>
            <ListItemIcon></ListItemIcon>
            <ListItemText secondary="Snapshot 1.2.1" />
          </ListItem>
        </List>
      </Drawer>
      <Box ml={`${drawerWidth.lg}%`} width={`${100 - drawerWidth.lg}%`} mt={3}>
        <Outlet />
      </Box>
    </Stack>
  );
}

export function ProcessingDashboard() {
  return (
    <Stack>
      <Typography>Processing</Typography>
    </Stack>
  );
}
