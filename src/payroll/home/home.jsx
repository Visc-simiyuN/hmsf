import {
  Divider,
  Stack,
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  useTheme,
  ListItem,
} from "@mui/material";
import { useState } from "react";
import {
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
} from "@mui/icons-material";
import { Outlet, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { updateDrawerWidth } from "../../redux/commons";

export default function PayrollHome() {
  const theme = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();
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
          backgroundColor={theme.palette.grey[200]}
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
                (location.pathname == "/payroll" ||
                  location.pathname == "/payroll") &&
                theme.palette.secondary.light,
            }}
            onClick={() => {
              navigate("/payroll", { state: null, replace: false });
            }}
          >
            <ListItemIcon>
              <Home color="primary" />
            </ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItemButton>
          <ListItemButton
            style={{
              backgroundColor:
                location.pathname == "/payroll/payrun" &&
                theme.palette.secondary.light,
            }}
            onClick={() => {
              navigate("/payroll/payrun", { state: null, replace: false });
            }}
          >
            <ListItemIcon>
              <Receipt color="primary" />
            </ListItemIcon>
            <ListItemText primary="Payrun" />
          </ListItemButton>
          <ListItemButton
            style={{
              backgroundColor:
                location.pathname == "/payroll/payroll" &&
                theme.palette.secondary.light,
            }}
            onClick={() => {
              navigate("/payroll/payroll", { state: null, replace: false });
            }}
          >
            <ListItemIcon>
              <Payment color="primary" />
            </ListItemIcon>
            <ListItemText primary="Payroll" />
          </ListItemButton>
          <ListItemButton
            style={{
              backgroundColor:
                location.pathname == "/payroll/employees" &&
                theme.palette.secondary.light,
            }}
            onClick={() => {
              navigate("/payroll/employees", { state: null, replace: false });
            }}
          >
            <ListItemIcon>
              <People color="primary" />
            </ListItemIcon>
            <ListItemText primary="Employees" />
          </ListItemButton>
          <ListItemButton
            style={{
              backgroundColor:
                location.pathname == "/payroll/approvals" &&
                theme.palette.secondary.light,
            }}
            onClick={() => {
              navigate("/payroll/approvals", { state: null, replace: false });
            }}
          >
            <ListItemIcon>
              <CheckBox color="primary" />
            </ListItemIcon>
            <ListItemText primary="Requests" />
          </ListItemButton>
          <ListItemButton
            style={{
              backgroundColor:
                location.pathname == "/payroll/preferences" &&
                theme.palette.secondary.light,
            }}
            onClick={() => {
              navigate("/payroll/preferences", { state: null, replace: false });
            }}
          >
            <ListItemIcon>
              <House color="primary" />
            </ListItemIcon>
            <ListItemText primary="Prefernces" />
          </ListItemButton>
          <ListItemButton
            style={{
              backgroundColor:
                location.pathname == "/payroll/reports" &&
                theme.palette.secondary.light,
            }}
            onClick={() => {
              navigate("/payroll/reports", { state: null, replace: false });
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
                location.pathname == "/payroll/settings" &&
                theme.palette.secondary.light,
            }}
            onClick={() => {
              navigate("/payroll/settings", { state: null, replace: false });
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
      <Box ml={`${drawerWidth.lg}%`} width={`${100 - drawerWidth.lg}%`}>
        <Outlet />
      </Box>
    </Stack>
  );
}

export function PayrollDasboard() {
  return <Stack p={1} rowGap={2}></Stack>;
}
