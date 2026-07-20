// import Authenticate from './AUTH/auth.jsx';
// import School from './schoolhub/dashboard/Sidebars.jsx';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { createTheme, ThemeProvider } from "@mui/material";
import { indigo, orange } from "@mui/material/colors";
import { Provider } from "react-redux";
import store from "./redux/store.js";
import Foodlist from "./hotel/foodlist.jsx";
import Cartview from "./hotel/cart.jsx";
import Food from "./hotel/Administrator/food.jsx";
import Orders from "./hotel/Administrator/orders.jsx";
import UserCreation from "./hotel/Administrator/usercreation.jsx";
import Employees from "./hotel/Administrator/employees.jsx";
import Roomview from "./hotel/roomview.jsx";
import AdminSettings from "./hotel/Administrator/setting.jsx";
import { AccountsMainContainer, MainContainer } from "./hotel/components.jsx";
import RestaurantMenu from "./hotel/menu.jsx";
import AccommodationHeader from "./hotel/Administrator/accommodation.jsx";
import ImageSelector from "./hotel/Administrator/imageviewer.jsx";
import MainHome from "./initializer/home.jsx";
import InventoryHome, {
  InventoryPointsOfSale,
  InventoryProducts,
  InventoryStores,
} from "./inventory/home.jsx";
import StoreView, { FoodViewer } from "./inventory/storeview.jsx";
import PayrollHome, { PayrollDasboard } from "./payroll/home/home.jsx";
import Purchases from "./accounts/purchases.jsx";
import Sales from "./accounts/sales.jsx";
import PeopleHome, {
  Customers,
  PeopleEmployees,
  Users,
  Vendors,
} from "./people/people.jsx";
import Payrun from "./payroll/Payments/payruns.jsx";
import AppHeaders from "./globalComponents/appbar_drawer.jsx";
import Payroll from "./payroll/Payments/payroll.jsx";
import Approvals from "./payroll/approvals/approvals.jsx";
import PayrollEmployees from "./payroll/employees/employees.jsx";
import PayrollConfigs from "./payroll/settings/PayrollConfigs.jsx";
import PayrollPreferences from "./payroll/preferences/preferences.jsx";
import Leave from "./people/leave.jsx";
import Attendance from "./people/attendance.jsx";
import AccountConfigs from "./accounts/configs.jsx";
import Auth from "./auth/auth.jsx";
import Welcome, { MainHomePage } from "./auth/welcome.jsx";
import AccountsMain from "./accounts/accounts.jsx";
import InventoryConfigs from "./inventory/configs.jsx";
import EmployeePortal from "./portals/employee/employeeportal.jsx";
import ActivateAccount, { AnonimLogin } from "./auth/password_reset.jsx";
import { daisyTheme } from "./themes/daisy.jsx";
import ProcessingDrawer, {
  ProcessingDashboard,
} from "./processing/dashboard.jsx";

const defaultTheme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "10px",
          height: "1.5rem",
          textTransform: "none",
          textWrap: "balance",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)",
          border: "1px solid rgba(0,0,0,0.08",
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
        size: "small",
      },
    },
    MuiStepConnector: {
      defaultProps: {},
    },
  },
  palette: {
    background: {
      default: "#f4f7fa",
      paper: "#ffffff",
    },
    text: {
      primary: "#0a1120",
      secondary: "#57657a",
    },
    primary: {
      main: "#003580",
      contrastText: "#ffffff",
      light: "#4d63b6",
      dark: "#000b4e",
    },
    secondary: {
      main: "#e6a100",
      contrastText: "#000000",
      light: "#ffd166",
      dark: "#b37d00",
    },
    success: {
      main: "#1b5e20",
      contrastText: "#ffffff",
    },
    warning: {
      main: "#b78103",
      contrastText: "#ffffff",
    },
    error: {
      main: "#c62828",
      contrastText: "#ffffff",
    },
  },
  transitions: {
    duration: {
      enteringScreen: 500,
      leavingScreen: 500,
    },
  },
});

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={defaultTheme}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<AppHeaders />}>
              <Route path="" element={<MainHomePage />} />
              <Route path="activate_account" element={<ActivateAccount />} />
              <Route path="login" element={<AnonimLogin />}></Route>
              <Route path="auth" element={<Welcome />}></Route>
              <Route element={<Auth />}>
                <Route path="portal">
                  <Route path="employee" element={<EmployeePortal />} />
                  <Route path="customer" element={<EmployeePortal />} />
                  <Route path="vendor" element={<EmployeePortal />} />
                  <Route path="applicant" element={<EmployeePortal />} />
                </Route>
                <Route path="home" element={<MainHome />} />
                <Route path="people" element={<PeopleHome />}>
                  <Route path="" element={null} />
                  <Route path="users" element={<Users />} />
                  <Route path="attendance" element={<Attendance />} />
                  <Route path="timesheets" element={null} />
                  <Route path="leave" element={<Leave />} />
                  <Route path="files" element={null} />
                  <Route path="reports" element={null} />
                  <Route path="settings" element={null} />
                </Route>
                <Route path="accounts" element={<AccountsMainContainer />}>
                  <Route path="sales" element={<Sales />} />
                  <Route path="purchases" element={<Purchases />} />
                  <Route path="employees" element={<PeopleEmployees />} />
                  <Route path="customers" element={<Customers />} />
                  <Route path="vendors" element={<Vendors />} />
                  <Route path="chart" element={<AccountsMain />} />
                  <Route path="reports" element={null} />
                  <Route path="preferences" element={<AccountConfigs />} />
                </Route>
                <Route path="payroll" element={<PayrollHome />}>
                  <Route path="" element={<PayrollDasboard />} />
                  <Route path="payrun" element={<Payrun />} />
                  <Route path="payroll" element={<Payroll />} />
                  <Route path="employees" element={<PayrollEmployees />} />
                  <Route path="approvals" element={<Approvals />} />
                  <Route path="reports" element={null} />
                  <Route path="preferences" element={<PayrollPreferences />} />
                  <Route path="settings" element={<PayrollConfigs />} />
                </Route>
                <Route path="inventory" element={<InventoryHome />}>
                  <Route path="settings" element={<InventoryConfigs />} />
                  <Route path="stores" element={<InventoryStores />}></Route>
                  <Route path="pos" element={<InventoryPointsOfSale />} />
                  <Route path="items" element={<FoodViewer />} />
                  <Route path="products" element={<InventoryProducts />} />
                  <Route path="view" element={<StoreView />} />
                  <Route path="pos/:pos" element={<InventoryHome />} />
                </Route>
                <Route path="hotel" element={<MainContainer />}>
                  <Route path="admin">
                    <Route path="foodadmin" element={<Food />} />
                    <Route path="images" element={<ImageSelector />} />
                    <Route path="usercreation" element={<UserCreation />} />
                    <Route path="orders" element={<Orders />} />
                    <Route path="hrm" element={<Employees />} />
                    <Route path="customers" element={<Food />} />
                    <Route
                      path="accommodation"
                      element={<AccommodationHeader />}
                    />
                    <Route path="settings" element={<AdminSettings />} />
                  </Route>
                  <Route path="home" element={<RestaurantMenu />} />
                  <Route path="cart" element={<Cartview />} />
                </Route>
                <Route path="processing" element={<ProcessingDrawer />}>
                  <Route path="" element={<ProcessingDashboard />} />
                  <Route path="users" element={<Users />} />
                  <Route path="attendance" element={<Attendance />} />
                  <Route path="timesheets" element={null} />
                  <Route path="leave" element={<Leave />} />
                  <Route path="files" element={null} />
                  <Route path="reports" element={null} />
                  <Route path="settings" element={null} />
                </Route>
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
