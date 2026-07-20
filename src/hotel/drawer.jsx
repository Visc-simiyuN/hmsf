import {
  AccountBalanceRounded,
  AccountBalanceWalletRounded,
  AccountTree,
  BedroomBabySharp,
  FoodBank,
  Home,
  MonetizationOnOutlined,
  Money,
  Payment,
  Payments,
  People,
  PeopleAltOutlined,
  PeopleAltRounded,
  Person,
  Receipt,
  Report,
  Settings,
  ShoppingCart,
} from "@mui/icons-material";
import {
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useTheme,
} from "@mui/material";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router";

export default function MainDrawer({ openDrawer }) {
  const location = useLocation();
  const theme = useTheme();
  const { current_user } = useSelector((state) => state.commons);
  const navigate = useNavigate();
  const handleItemClick = () => {
    openDrawer(false);
  };
  return (
    <List dense>
      <ListItemButton
        style={{
          backgroundColor:
            (location.pathname == "/hotel/home" ||
              location.pathname == "/hotel/home/") &&
            theme.palette.secondary.light,
        }}
        onClick={() => {
          handleItemClick();
          navigate("/hotel/home/", { state: null, replace: false });
        }}
      >
        <ListItemIcon>
          <Home color="primary" />
        </ListItemIcon>
        <ListItemText primary="Home" />
      </ListItemButton>
      {current_user && (
        <ListItemButton
          style={{
            backgroundColor:
              location.pathname == "/hotel/admin/orders" &&
              theme.palette.secondary.light,
          }}
          onClick={() => {
            handleItemClick();
            navigate("/hotel/admin/orders", { state: null, replace: false });
          }}
        >
          <ListItemIcon>
            <Receipt color="primary" />
          </ListItemIcon>
          <ListItemText primary="Orders" />
        </ListItemButton>
      )}
      {current_user?.is_staff && (
        <>
          <ListItemButton
            style={{
              backgroundColor:
                location.pathname == "/hotel/home/cart" &&
                theme.palette.secondary.light,
            }}
            onClick={() => {
              handleItemClick();
              navigate("/hotel/cart", {
                state: null,
                replace: false,
              });
            }}
          >
            <ListItemIcon>
              <ShoppingCart color="primary" />
            </ListItemIcon>
            <ListItemText primary="Cart" />
          </ListItemButton>
        </>
      )}

      <ListItem>
        <ListItemIcon></ListItemIcon>
        <ListItemText secondary="Snapshot 1.2.1" />
      </ListItem>
    </List>
  );
}
export function AccountsDrawer({ openDrawer }) {
  const location = useLocation();
  const theme = useTheme();
  const navigate = useNavigate();
  const handleItemClick = () => {
    openDrawer(false);
  };
  return (
    <List dense>
      <ListItemButton
        style={{
          backgroundColor:
            (location.pathname == "/accounts" ||
              location.pathname == "/accounts") &&
            theme.palette.secondary.light,
        }}
        onClick={() => {
          handleItemClick();
          navigate("/accounts", { state: null, replace: false });
        }}
      >
        <ListItemIcon>
          <Home color="primary" />
        </ListItemIcon>
        <ListItemText primary="Home" />
      </ListItemButton>
      {/* {user && ( */}
      <ListItemButton
        style={{
          backgroundColor:
            location.pathname == "/accounts/sales" &&
            theme.palette.secondary.light,
        }}
        onClick={() => {
          handleItemClick();
          navigate("/accounts/sales", { state: null, replace: false });
        }}
      >
        <ListItemIcon>
          <MonetizationOnOutlined color="primary" />
        </ListItemIcon>
        <ListItemText primary="Income" />
      </ListItemButton>
      <ListItemButton
        style={{
          backgroundColor:
            location.pathname == "/accounts/purchases" &&
            theme.palette.secondary.light,
        }}
        onClick={() => {
          handleItemClick();
          navigate("/accounts/purchases", { state: null, replace: false });
        }}
      >
        <ListItemIcon>
          <Payment color="primary" />
        </ListItemIcon>
        <ListItemText primary="Expenses" />
      </ListItemButton>
      <ListItemButton
        style={{
          backgroundColor:
            location.pathname == "/accounts/employees" &&
            theme.palette.secondary.light,
        }}
        onClick={() => {
          handleItemClick();
          navigate("/accounts/employees", { state: null, replace: false });
        }}
      >
        <ListItemIcon>
          <PeopleAltRounded color="primary" />
        </ListItemIcon>
        <ListItemText primary="Employees" />
      </ListItemButton>
      <ListItemButton
        style={{
          backgroundColor:
            location.pathname == "/accounts/customers" &&
            theme.palette.secondary.light,
        }}
        onClick={() => {
          handleItemClick();
          navigate("/accounts/customers", { state: null, replace: false });
        }}
      >
        <ListItemIcon>
          <Person color="primary" />
        </ListItemIcon>
        <ListItemText primary="Customers" />
      </ListItemButton>
      <ListItemButton
        style={{
          backgroundColor:
            location.pathname == "/accounts/vendors" &&
            theme.palette.secondary.light,
        }}
        onClick={() => {
          handleItemClick();
          navigate("/accounts/vendors", { state: null, replace: false });
        }}
      >
        <ListItemIcon>
          <Payments color="primary" />
        </ListItemIcon>
        <ListItemText primary="Vendors" />
      </ListItemButton>
      <ListItemButton
        style={{
          backgroundColor:
            location.pathname == "/accounts/chart" &&
            theme.palette.secondary.light,
        }}
        onClick={() => {
          handleItemClick();
          navigate("/accounts/chart", { state: null, replace: false });
        }}
      >
        <ListItemIcon>
          <AccountBalanceWalletRounded color="primary" />
        </ListItemIcon>
        <ListItemText primary="Chart of Accounts" />
      </ListItemButton>
      <ListItemButton
        style={{
          backgroundColor:
            location.pathname == "/accounts/reports" &&
            theme.palette.secondary.light,
        }}
        onClick={() => {
          handleItemClick();
          navigate("/accounts/reports", { state: null, replace: false });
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
            location.pathname == "/accounts/preferences" &&
            theme.palette.secondary.light,
        }}
        onClick={() => {
          handleItemClick();
          navigate("/accounts/preferences", { state: null, replace: false });
        }}
      >
        <ListItemIcon>
          <Settings color="primary" />
        </ListItemIcon>
        <ListItemText primary="Preferences" />
      </ListItemButton>

      <ListItem>
        <ListItemIcon></ListItemIcon>
        <ListItemText secondary="Snapshot 1.2.1" />
      </ListItem>
    </List>
  );
}
