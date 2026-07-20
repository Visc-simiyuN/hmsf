import {
  Add,
  Notifications,
  Search,
  Home,
  QuestionMark,
  HomeWorkOutlined,
  StorefrontOutlined,
  CheckCircle,
  ArrowBack,
  ArrowForward,
  Receipt,
  Payment,
  People,
  CheckBox,
  House,
  Settings,
  Dashboard,
  Store,
  Storefront,
  RoomService,
  ShoppingBag,
  Report,
  Label,
  Handyman,
  SecurityRounded,
  Fingerprint,
  ArrowDropDown,
  ArrowDropUp,
  TableRestaurant,
  AddCircle,
  RemoveCircle,
  TableRestaurantOutlined,
  ChairOutlined,
  Edit,
  DeleteForever,
  Deck,
  DeckRounded,
} from "@mui/icons-material";
import {
  useTheme,
  ListItemText,
  Avatar,
  MenuItem,
  Divider,
  AppBar,
  Menu,
  Badge,
  Popover,
  List,
  ListItem,
  CssBaseline,
  TextField,
  Grid,
  Tabs,
  Tab,
  Box,
  Button,
  Card,
  CardContent,
  IconButton,
  Stack,
  Typography,
  CardActionArea,
  Skeleton,
  CardHeader,
  Chip,
  FormControl,
  FormControlLabel,
  Radio,
  Select,
  InputLabel,
  Input,
  InputAdornment,
  Zoom,
  Drawer,
  ListItemButton,
  ListItemIcon,
  Grow,
  Checkbox,
  Backdrop,
  Collapse,
  CircularProgress,
} from "@mui/material";
import dayjs from "dayjs";
import { columns } from "../redux/inventory.js";
import { Outlet, useLocation, useNavigate } from "react-router";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { indigo } from "@mui/material/colors";
import {
  useGetPeopleQuery,
  useGetPosQuery,
  useGetProductsQuery,
  useGetStoresQuery,
  useAddStoreMutation,
  useAddPosMutation,
  useUpdateStoreMutation,
  useGetHotelStationsQuery,
  useGetHotelSectionsQuery,
  useAddHotelSectionMutation,
  useAddHotelStationMutation,
  useLazyGetStationChairsQuery,
} from "../redux/api/datafetch.js";
import { Field, FieldArray, Form, Formik, useFormik } from "formik";
import * as Yup from "yup";
import { updatePurchaseDrawer } from "../redux/accounts.js";
import {
  openSecondaryDrawer,
  updateCurrentPOS,
  updateCurrentStore,
} from "../redux/commons.js";
import { LoadingButton } from "@mui/lab";
import { CustomTabPanel } from "../globalComponents/tabset.jsx";
import { DataGrid } from "@mui/x-data-grid";
import { RightDrawer } from "../globalComponents/rightdrawer";
import StoreView, { FoodViewer } from "./storeview.jsx";
import { setSelectionRange } from "@testing-library/user-event/dist/utils/index.js";
const StoreCard = ({ values }) => {
  const { store_name, store_admin, is_active, is_admin_store } = values;
  return (
    <Card style={{ height: "100%" }}>
      <CardHeader
        title={
          <Box display={"flex"} justifyContent={"space-between"}>
            <HomeWorkOutlined color="primary" />
            {is_active ? (
              <Chip label="Active" color="primary" size="small" />
            ) : (
              <Chip label="Inactive" size="small" />
            )}
          </Box>
        }
      />
      <CardContent>
        <Typography variant="h6">{store_name}</Typography>
        {is_admin_store && (
          <Box display={"flex"}>
            <CheckCircle color="primary" fontSize="small" />
            <Typography>Main store</Typography>
          </Box>
        )}
        {store_admin !== null && store_admin !== undefined ? (
          <ListItemText
            primary={`${store_admin.first_name} ${store_admin.last_name}`}
            secondary={"Administrator"}
          />
        ) : (
          <ListItemText primary={"None"} secondary={"Administrator"} />
        )}
      </CardContent>
    </Card>
  );
};

const PosCard = ({ values }) => {
  const { pos_name, pos_admin, is_active } = values;
  return (
    <Card>
      <CardHeader
        title={
          <Box display={"flex"} justifyContent={"space-between"}>
            <StorefrontOutlined color="primary" />
            {is_active ? (
              <Chip label="Active" color="primary" size="small" />
            ) : (
              <Chip label="Inactive" size="small" />
            )}
          </Box>
        }
      />
      <CardContent>
        <Typography variant="subtitle1">{pos_name}</Typography>
        {pos_admin !== null && pos_admin !== undefined ? (
          <ListItemText
            primary={`${pos_admin.first_name} ${pos_admin.last_name}`}
            secondary={"Administrator"}
          />
        ) : (
          <ListItemText primary={"None"} secondary={"Administrator"} />
        )}
      </CardContent>
    </Card>
  );
};

export default function InventoryHome() {
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.main.user);
  const { drawerWidth, max_view } = useSelector((state) => state.commons);
  const minimizeDrawer = () => {
    dispatch(updateDrawerWidth(!max_view));
  };
  return (
    <Box p={2}>
      <Stack>
        <RightDrawer />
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
                  (location.pathname == "/inventory" ||
                    location.pathname == "/inventory") &&
                  theme.palette.secondary.light,
              }}
              onClick={() => {
                navigate("/inventory", { state: null, replace: false });
              }}
            >
              <ListItemIcon>
                <Dashboard color="primary" />
              </ListItemIcon>
              <ListItemText primary="Dashboard" />
            </ListItemButton>
            <ListItemButton
              style={{
                backgroundColor:
                  location.pathname == "/inventory/stores" &&
                  theme.palette.secondary.light,
              }}
              onClick={() => {
                navigate("/inventory/stores", { state: null, replace: false });
              }}
            >
              <ListItemIcon>
                <Store color="primary" />
              </ListItemIcon>
              <ListItemText primary="Stores" />
            </ListItemButton>
            <ListItemButton
              style={{
                backgroundColor:
                  location.pathname == "/inventory/pos" &&
                  theme.palette.secondary.light,
              }}
              onClick={() => {
                navigate("/inventory/pos", { state: null, replace: false });
              }}
            >
              <ListItemIcon>
                <Storefront color="primary" />
              </ListItemIcon>
              <ListItemText primary="POS" />
            </ListItemButton>
            <ListItemButton
              style={{
                backgroundColor:
                  location.pathname == "/inventory/reports" &&
                  theme.palette.secondary.light,
              }}
              onClick={() => {
                navigate("/inventory/reports", { state: null, replace: false });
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
                  location.pathname == "/inventory/settings" &&
                  theme.palette.secondary.light,
              }}
              onClick={() => {
                navigate("/inventory/settings", {
                  state: null,
                  replace: false,
                });
              }}
            >
              <ListItemIcon>
                <Handyman color="primary" />
              </ListItemIcon>
              <ListItemText primary="Settings" />
            </ListItemButton>
            <ListItem>
              <ListItemIcon></ListItemIcon>
              <ListItemText secondary="Snapshot 1.2.1" />
            </ListItem>
          </List>
        </Drawer>
      </Stack>

      <Box ml={`${drawerWidth.lg}%`} width={`${100 - drawerWidth.lg}%`} mt={1}>
        <Outlet />
      </Box>
    </Box>
  );
}

export const CreateStore = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const [store_admin, setAdmin] = useState("");
  const { isLoading, isError, data, error, isSuccess } = useGetPeopleQuery();
  const [
    addStore,
    { isLoading: loading, isSuccess: success, isError: err, status },
  ] = useAddStoreMutation();
  const [is_admin_store, setAdminStore] = useState(false);
  const [is_active, setIsActive] = useState(false);
  const storeForm = useFormik({
    initialValues: {
      store_name: "",
    },
    onSubmit: (values) => {
      let store = null;
      if (store_admin == "") {
        store = {
          ...values,
          is_admin_store,
          is_active,
        };
      } else {
        store = {
          ...values,
          is_admin_store,
          is_active,
          store_admin: store_admin.id,
        };
      }
      addStore(store)
        .unwrap()
        .then(
          () => {
            alert("Store created successfully");
            storeForm.handleReset();
            dispatch(openSecondaryDrawer(false));
          },
          () => alert("Failed")
        )
        .catch((error) => console.log(error));
    },
    validationSchema: Yup.object({
      store_name: Yup.string().required("* required"),
    }),
  });
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        storeForm.handleSubmit(e);
      }}
    >
      <Stack rowGap={1} p={2}>
        <Box display="flex" justifyContent="center">
          <Typography fontWeight="bold" color={"primary"}>
            New Store
          </Typography>
        </Box>
        <Divider />
        <TextField
          {...storeForm.getFieldProps("store_name")}
          variant="outlined"
          label="Store name"
          id="store_name"
          name="store_name"
          helperText={
            storeForm.touched.store_name && storeForm.errors.store_name
          }
        />
        <FormControl>
          <InputLabel>Select admin (optional)</InputLabel>

          <Select
            label="Select admin (optional)"
            size="small"
            value={store_admin}
            fullWidth
            disabled={isLoading}
            onChange={(e) => setAdmin(e.target.value)}
          >
            {isSuccess &&
              data.map((user) => {
                return (
                  <MenuItem key={user.id} value={user}>
                    {user.first_name} {user.last_name}
                  </MenuItem>
                );
              })}
          </Select>
        </FormControl>
        <Grid container spacing={1}>
          <Grid item xs={6}>
            <FormControlLabel
              label="Main store"
              onClick={() => setAdminStore(!is_admin_store)}
              value={is_admin_store}
              control={<Radio size="small" checked={is_admin_store} />}
            />
          </Grid>
          <Grid item xs={6}>
            <FormControlLabel
              label="Active"
              onClick={() => setIsActive(!is_active)}
              value={is_active}
              control={<Radio size="small" checked={is_active} />}
            />
          </Grid>
        </Grid>

        <Box display={"flex"} width={"25%"} mx={"auto"}>
          <LoadingButton
            loading={loading}
            type="submit"
            variant="contained"
            fullWidth
          >
            Submit
          </LoadingButton>
        </Box>
      </Stack>
    </form>
  );
};
export const CreatePOS = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const [pos_admin, setAdmin] = useState("");
  const { isLoading, isError, data, error, isSuccess } = useGetPeopleQuery();
  const [
    addPos,
    { isLoading: loading, isSuccess: success, isError: err, status },
  ] = useAddPosMutation();
  const [is_active, setIsActive] = useState(false);
  const posForm = useFormik({
    initialValues: {
      pos_name: "",
    },
    onSubmit: (values) => {
      const pos = {
        ...values,
        is_active,
        pos_admin,
      };
      addPos(pos)
        .unwrap()
        .then(
          () => {
            alert("Pos created successfully");
            posForm.handleReset();
            dispatch(openSecondaryDrawer(false));
          },
          () => alert("Failed")
        )
        .catch((error) => console.log(error));
    },
    validationSchema: Yup.object({
      pos_name: Yup.string().required("* required"),
    }),
  });
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        posForm.handleSubmit(e);
      }}
    >
      <Stack rowGap={1} p={2}>
        <Box display="flex" justifyContent="center">
          <Typography fontWeight="bold" color={"primary"}>
            New Point of Sale
          </Typography>
        </Box>
        <Divider />
        <TextField
          {...posForm.getFieldProps("pos_name")}
          variant="outlined"
          label="Pos name"
          style={{ width: "50%" }}
          id="pos_name"
          name="pos_name"
          helperText={posForm.touched.pos_name && posForm.errors.pos_name}
        />
        <FormControl>
          <InputLabel>{"POS Administrator (optional)"}</InputLabel>

          <Select
            label="POS Administrator (optional)"
            size="small"
            value={pos_admin}
            style={{ width: "50%" }}
            disabled={isLoading}
            onChange={(e) => setAdmin(e.target.value)}
          >
            {isSuccess &&
              data.map((user) => {
                return (
                  <MenuItem key={user.id} value={user.id}>
                    {user.first_name} {user.last_name}
                  </MenuItem>
                );
              })}
          </Select>
        </FormControl>
        <Grid container spacing={1}>
          <Grid item xs={6}>
            <FormControlLabel
              label="Active"
              onClick={() => setIsActive(!is_active)}
              value={is_active}
              control={<Radio size="small" checked={is_active} />}
            />
          </Grid>
        </Grid>

        <Box display={"flex"} width={"25%"} mx={"auto"}>
          <LoadingButton
            loading={loading}
            type="submit"
            variant="contained"
            fullWidth
          >
            Submit
          </LoadingButton>
        </Box>
      </Stack>
    </form>
  );
};

export const InventoryProducts = () => {
  const dispatch = useDispatch();
  const { isLoading, data, error, isError, refetch } = useGetProductsQuery();
  const [value, setValue] = useState(0);
  const [rowValue, setRowValue] = useState(null);
  const [selectMultiple, setSelectMultiple] = useState(false);
  const handleRowClick = (row) => {
    setRowValue(row);
    setValue(1);
  };

  const handleMultiple = () => {
    setSelectMultiple(!selectMultiple);
  };

  const cols = [
    {
      field: "product_name",
      headerName: "Products",
      flex: 2,
    },
  ];

  const handleCreateProduct = () => {
    dispatch(updatePurchaseDrawer("createProduct"));
    dispatch(openSecondaryDrawer(true));
  };
  return (
    <Stack rowGap={1} mt={1}>
      <Box display="flex" justifyContent="end" px={1} alignItems={"center"}>
        <Button
          variant="contained"
          startIcon={<Add />}
          size="small"
          onClick={handleCreateProduct}
        >
          Product
        </Button>
      </Box>
      <CustomTabPanel value={value} index={0}>
        <DataGrid
          rowHeight={60}
          hideFooter
          showColumnVerticalBorder
          density="compact"
          checkboxSelection={selectMultiple}
          rowSelection
          loading={isLoading}
          rows={data}
          columns={cols}
          // slots={{ toolbar: Customtoolbar }}
          slotProps={{
            loadingOverlay: {
              variant: "skeleton",
              noRowsVariant: "skeleton",
            },
          }}
          onRowClick={({ row }) => {
            handleRowClick(row);
          }}
        />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Zoom in={true}>
          <Stack>
            <FoodViewer values={{ setValue, food: rowValue }} />
          </Stack>
        </Zoom>
      </CustomTabPanel>
    </Stack>
  );
};
export const InventoryStores = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleCreateStore = () => {
    dispatch(updatePurchaseDrawer("createStore"));
    dispatch(openSecondaryDrawer(true));
  };

  const current_store_id = useRef(null);
  const [updateStore, store_update_req] = useUpdateStoreMutation();

  const handleStoreClick = (store) => {
    dispatch(updateCurrentStore(store));
    current_store_id.current = store.id;
    setValue(1);
  };

  const [value, setValue] = useState(0);
  const [pos, setPos] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);

  const theme = useTheme();

  const pos_req = useGetPosQuery();

  const {
    isLoading: storeLoading,
    isSuccess: storeSuccess,
    data: stores,
    isError: storeError,
  } = useGetStoresQuery(undefined, {
    refetchOnFocus: true,
    refetchOnMountOrArgChange: true,
    refetchOnReconnect: true,
  });

  const current_store = storeSuccess
    ? stores.find((store) => store.id == current_store_id.current)
    : null;
  const handleStoreActivation = () => {
    const is_active = !current_store?.is_active;
    updateStore({
      store_id: current_store?.id,
      body: {
        is_active,
      },
    });
  };

  const handleUpdateStore = () => {
    updateStore({
      store_id: current_store?.id,
      body: {
        pos: pos.id,
      },
    });
  };

  const handleSecureStore = () => {
    updateStore({
      store_id: current_store?.id,
      body: {
        password: "Password",
      },
    });
  };

  return (
    <Stack rowGap={1}>
      <Backdrop
        open={store_update_req.isLoading}
        in={store_update_req.isLoading}
      />
      <CustomTabPanel value={value} index={0}>
        <Grow in={true}>
          <Box>
            {storeLoading && (
              <Grid container spacing={1}>
                <Grid item xs={4}>
                  <Skeleton
                    variant="rectangular"
                    animation="pulse"
                    width={"100%"}
                    height={"10vh"}
                  />
                </Grid>
                <Grid item xs={4}>
                  <Skeleton
                    variant="rectangular"
                    animation="pulse"
                    width={"100%"}
                    height={"10vh"}
                  />
                </Grid>
                <Grid item xs={4}>
                  <Skeleton
                    variant="rectangular"
                    animation="pulse"
                    width={"100%"}
                    height={"10vh"}
                  />
                </Grid>
              </Grid>
            )}

            {storeSuccess && (
              <Grid container spacing={1} columns={columns}>
                <Grid item xs={3}>
                  <CardActionArea
                    style={{
                      display: "flex",
                      width: "100%",
                      height: "100%",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: theme.palette.primary.light,
                      borderRadius: 10,
                    }}
                    onClick={handleCreateStore}
                  >
                    <Typography
                      variant="body1"
                      color={theme.palette.common.white}
                    >
                      New Store
                    </Typography>
                  </CardActionArea>
                </Grid>
                {stores.map((store) => (
                  <Grid item xs={3} key={store.id}>
                    <CardActionArea
                      style={{ height: "100%" }}
                      onClick={() => handleStoreClick(store)}
                    >
                      <StoreCard values={store} />
                    </CardActionArea>
                  </Grid>
                ))}
              </Grid>
            )}
          </Box>
        </Grow>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Grow in={true}>
          <Stack rowGap={1}>
            <Box
              display={"flex"}
              columnGap={2}
              alignItems={"center"}
              justifyContent={"space-between"}
            >
              <Box display={"flex"} columnGap={2} alignItems={"center"}>
                <IconButton size="small" onClick={() => setValue(0)}>
                  <ArrowBack />
                </IconButton>
                <Typography color={"primary"}>
                  {current_store?.store_name.toUpperCase()}
                </Typography>
              </Box>
              <IconButton
                size="small"
                color="primary"
                onClick={(e) => setAnchorEl(e.target)}
              >
                <Settings fontSize="small" />
              </IconButton>
            </Box>
            <Divider />
            {current_store !== null && <StoreView store={current_store} />}
          </Stack>
        </Grow>
      </CustomTabPanel>
      <Popover
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        anchorEl={anchorEl}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        slotProps={{ paper: { style: { width: "33%", padding: "1em" } } }}
      >
        <Stack rowGap={1}>
          <Box
            display={"flex"}
            alignItems={"center"}
            justifyContent={"space-between"}
          >
            {" "}
            <Typography variant="body1" fontWeight={"bold"}>
              Store configs
            </Typography>
            <Button
              onClick={handleStoreActivation}
              color={current_store?.is_active ? "error" : "primary"}
            >
              {current_store?.is_active ? "Deactivate" : "Activate"}
            </Button>
          </Box>

          <Divider />
          <Box
            display={"flex"}
            alignItems={"center"}
            columnGap={5}
            justifyContent={"start"}
          >
            {!current_store?.is_admin_store && (
              <>
                <Typography
                  variant="body2"
                  fontWeight={"bold"}
                  color={"primary"}
                >
                  Current POS :
                </Typography>
                <Chip
                  size="small"
                  label={
                    current_store?.pos ? current_store?.pos.pos_name : "None"
                  }
                />
              </>
            )}
          </Box>
          {!current_store?.is_admin_store && (
            <>
              <Typography variant="body2">
                Select POS associated with this store
              </Typography>
              <Box display={"flex"} columnGap={2} alignItems={"center"}>
                <Box width={"75%"}>
                  <FormControl fullWidth>
                    <InputLabel>{"POS "}</InputLabel>

                    <Select
                      label="POS"
                      size="small"
                      value={pos}
                      fullWidth
                      disabled={pos_req.isLoading}
                      onChange={(e) => setPos(e.target.value)}
                    >
                      {pos_req.isSuccess &&
                        pos_req.data.map((pos) => {
                          return (
                            <MenuItem key={pos.id} value={pos}>
                              {pos.pos_name}
                            </MenuItem>
                          );
                        })}
                    </Select>
                  </FormControl>
                </Box>
                <LoadingButton
                  loading={store_update_req.isLoading}
                  variant="contained"
                  disabled={!Boolean(pos)}
                  onClick={handleUpdateStore}
                >
                  {Boolean(current_store?.pos) ? "Update" : "Save"}
                </LoadingButton>
              </Box>
            </>
          )}

          <Box display={"flex"} alignItems={"center"} columnGap={2} mt={2}>
            <Fingerprint color="primary" />
            <Typography fontWeight={"bold"} color={"primary"}>
              Secure store
            </Typography>
          </Box>
          <Box display={"flex"} columnGap={2} alignItems={"center"}>
            <Box width={"75%"}>
              <TextField fullWidth label="Password" type="password" />
            </Box>
            <LoadingButton variant="contained" onClick={handleSecureStore}>
              Save
            </LoadingButton>
          </Box>
        </Stack>
      </Popover>
    </Stack>
  );
};

export const InventoryPointsOfSale = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const current_pos_id = useRef(null);
  const [value, setValue] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);
  const [openAddAdmin, setAddAdmin] = useState(false);
  const [pos_admin, setAdmin] = useState("");
  const [openEditAdmin, setEditAdmin] = useState(false);
  const { isLoading, isSuccess, data, isError, refetch } = useGetPosQuery(
    undefined,
    {
      refetchOnFocus: true,
      refetchOnReconnect: true,
      refetchOnMountOrArgChange: true,
      pollingInterval: 30000,
    }
  );
  // const { isLoading, isSuccess, data, isError, refetch } = useGetPosQuery();

  const handleCreatePOS = () => {
    dispatch(updatePurchaseDrawer("createPOS"));
    dispatch(openSecondaryDrawer(true));
  };

  const handlePOSClick = (pos) => {
    dispatch(updateCurrentPOS(pos));
    setValue(1);
    current_pos_id.current = pos.id;
  };

  const people_req = useGetPeopleQuery();

  const viewMenu = () => {
    navigate("/hotel/home", { state: current_pos });
  };

  const posActivation = () => {};

  const current_pos = isSuccess
    ? data.find((pos) => pos.id == current_pos_id.current)
    : null;
  const handleSecurePos = () => {};
  useEffect(() => {
    if (current_pos_id.current !== null) {
      // loadPosData(pos.id);
    }
  }, [current_pos_id.current]);
  return (
    <Stack rowGap={1}>
      {isLoading && (
        <Grid container spacing={1}>
          <Grid item xs={4}>
            <Skeleton
              variant="rectangular"
              animation="pulse"
              width={"100%"}
              height={"10vh"}
            />
          </Grid>
          <Grid item xs={4}>
            <Skeleton
              variant="rectangular"
              animation="pulse"
              width={"100%"}
              height={"10vh"}
            />
          </Grid>
          <Grid item xs={4}>
            <Skeleton
              variant="rectangular"
              animation="pulse"
              width={"100%"}
              height={"10vh"}
            />
          </Grid>
          <Grid item xs={4}>
            <Skeleton
              variant="rectangular"
              animation="pulse"
              width={"100%"}
              height={"10vh"}
            />
          </Grid>
          <Grid item xs={4}>
            <Skeleton
              variant="rectangular"
              animation="pulse"
              width={"100%"}
              height={"10vh"}
            />
          </Grid>
        </Grid>
      )}
      <CustomTabPanel value={value} index={0}>
        <Grow in={true}>
          {isSuccess ? (
            <Grid container spacing={1} columns={columns}>
              <Grid item xs={3}>
                <CardActionArea
                  style={{
                    display: "flex",
                    width: "100%",
                    height: "100%",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: theme.palette.primary.light,
                    borderRadius: 10,
                  }}
                  onClick={handleCreatePOS}
                >
                  <Typography
                    variant="body1"
                    color={theme.palette.common.white}
                  >
                    New PoS
                  </Typography>
                </CardActionArea>
              </Grid>
              {data.map((pos) => (
                <Grid item xs={3} key={pos.id}>
                  <CardActionArea onClick={() => handlePOSClick(pos)}>
                    <PosCard values={pos} />
                  </CardActionArea>
                </Grid>
              ))}
            </Grid>
          ) : (
            <Stack></Stack>
          )}
        </Grow>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Grow in={true}>
          {current_pos ? (
            <Stack rowGap={1}>
              <Box
                display={"flex"}
                justifyContent={"space-between"}
                columnGap={2}
                alignItems={"center"}
              >
                <Box
                  display={"flex"}
                  justifyContent={"space-between"}
                  columnGap={2}
                  alignItems={"center"}
                >
                  <IconButton
                    size="small"
                    onClick={() => {
                      setValue(0);
                    }}
                  >
                    <ArrowBack color="primary" />
                  </IconButton>
                  <Typography
                    fontWeight={"bold"}
                    variant="h6"
                    color={"primary"}
                  >
                    {current_pos?.pos_name.toUpperCase()}
                  </Typography>
                </Box>
                <Box
                  display={"flex"}
                  justifyContent={"space-between"}
                  columnGap={2}
                  alignItems={"center"}
                >
                  <Button
                    onClick={viewMenu}
                    variant="contained"
                    color={"primary"}
                  >
                    Menu
                  </Button>
                  <IconButton
                    size="small"
                    color="primary"
                    onClick={(e) => setAnchorEl(e.target)}
                  >
                    <Settings fontSize="small" />
                  </IconButton>
                </Box>
              </Box>
              <Divider />
              <Sections />
              <Divider />
              <Stations />
            </Stack>
          ) : (
            <Box></Box>
          )}
        </Grow>
        <Popover
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          anchorEl={anchorEl}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          slotProps={{ paper: { style: { width: "33%", padding: "1em" } } }}
        >
          <Stack rowGap={1}>
            <Box
              display={"flex"}
              alignItems={"center"}
              justifyContent={"space-between"}
            >
              {" "}
              <Typography variant="body1" fontWeight={"bold"}>
                POS configs
              </Typography>
              <Button
                onClick={posActivation}
                variant="contained"
                color={current_pos?.is_active ? "error" : "primary"}
              >
                {current_pos?.is_active ? "Deactivate" : "Activate"}
              </Button>
            </Box>

            <Divider />
            {current_pos?.pos_admin ? (
              <Stack display={"flex"}>
                <Box display={"flex"} columnGap={2} alignItems={"center"}>
                  <Box display={"flex"} width={"33%"}>
                    <ListItemText
                      primary={`${current_pos?.pos_admin.first_name} ${current_pos?.pos_admin.last_name}`}
                      secondary="Administrator"
                    />
                  </Box>

                  <Button
                    variant="contained"
                    size="small"
                    onClick={() => setEditAdmin(!openEditAdmin)}
                    endIcon={
                      openEditAdmin ? <ArrowDropUp /> : <ArrowDropDown />
                    }
                  >
                    Change
                  </Button>
                </Box>
                <Collapse in={openEditAdmin}>
                  <Stack rowGap={2} py={3}>
                    <FormControl>
                      <InputLabel>{"POS Administrator "}</InputLabel>

                      <Select
                        label="POS Administrator "
                        size="small"
                        value={pos_admin}
                        style={{ width: "50%" }}
                        disabled={people_req.isLoading}
                        onChange={(e) => setAdmin(e.target.value)}
                      >
                        {people_req.isSuccess &&
                          people_req.data.map((user) => {
                            return (
                              <MenuItem key={user.id} value={user.id}>
                                {user.first_name} {user.last_name}
                              </MenuItem>
                            );
                          })}
                      </Select>
                    </FormControl>
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => changePosAdmin}
                    >
                      Confirm
                    </Button>
                  </Stack>
                </Collapse>
              </Stack>
            ) : (
              <Stack display={"flex"} rowGap={2}>
                <Box display={"flex"} columnGap={2}>
                  <Typography color={"textSecondary"}>
                    No administrator
                  </Typography>
                  <Button
                    variant="contained"
                    size="small"
                    startIcon={<Add />}
                    onClick={() => setAddAdmin(true)}
                  >
                    administrator
                  </Button>
                </Box>
                <Collapse in={openAddAdmin}>
                  <Stack rowGap={2} my={2}>
                    <FormControl>
                      <InputLabel>{"POS Administrator "}</InputLabel>

                      <Select
                        label="POS Administrator "
                        size="small"
                        value={pos_admin}
                        style={{ width: "50%" }}
                        disabled={people_req.isLoading}
                        onChange={(e) => setAdmin(e.target.value)}
                      >
                        {people_req.isSuccess &&
                          people_req.data.map((user) => {
                            return (
                              <MenuItem key={user.id} value={user.id}>
                                {user.first_name} {user.last_name}
                              </MenuItem>
                            );
                          })}
                      </Select>
                    </FormControl>
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => changePosAdmin}
                    >
                      Confirm
                    </Button>
                  </Stack>
                </Collapse>
              </Stack>
            )}

            <Box display={"flex"} alignItems={"center"} columnGap={2} mt={2}>
              <Fingerprint color="primary" />
              <Typography fontWeight={"bold"} color={"primary"}>
                Secure POS
              </Typography>
            </Box>
            <Box display={"flex"} columnGap={2} alignItems={"center"}>
              <Box width={"75%"}>
                <TextField fullWidth label="Password" type="password" />
              </Box>
              <LoadingButton variant="contained" onClick={handleSecurePos}>
                Save
              </LoadingButton>
            </Box>
          </Stack>
        </Popover>
      </CustomTabPanel>
    </Stack>
  );
};

function Stations() {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = useState(null);
  const { isLoading, isSuccess, isError, data, error } =
    useGetHotelStationsQuery(undefined, {
      refetchOnFocus: true,
      refetchOnMountOrArgChange: true,
      refetchOnReconnect: true,
    });
  const handleTableClick = () => {};
  return (
    <Stack rowGap={1}>
      <Typography fontWeight={"bold"} color={"primary"}>
        Stations
      </Typography>
      <Grid container spacing={1}>
        <Grid item xs={4}>
          <CardActionArea
            onClick={(e) => {
              setAnchorEl(e.target);
            }}
          >
            <Card style={{ backgroundColor: theme.palette.primary.main }}>
              <CardHeader
                title={
                  <Typography fontWeight={"bold"} color={"secondary"}>
                    New Station
                  </Typography>
                }
                avatar={
                  <TableRestaurantOutlined
                    fontSize="large"
                    color="secondary"
                    // color={theme.palette.primary.contrastText}
                  />
                }
              />
            </Card>
          </CardActionArea>
        </Grid>
        {isSuccess &&
          data.map((station) => (
            <Grid item xs={4} key={station.id}>
              <StationView station={station} />
            </Grid>
          ))}
      </Grid>
      <Popover
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        anchorEl={anchorEl}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        slotProps={{ paper: { style: { width: "33%", padding: "1em" } } }}
      >
        <Stack rowGap={1}>
          <CreateStation />
        </Stack>
      </Popover>
    </Stack>
  );
}

const StationView = ({ station }) => {
  const theme = useTheme();
  const [showChairs, setShowChairs] = useState(false);
  const handleTableClick = () => {
    setShowChairs(!showChairs);
  };

  return (
    <Stack border={`1px solid ${theme.palette.primary.main}`} borderRadius={1}>
      <CardActionArea
        onClick={() => {
          handleTableClick(station);
        }}
      >
        <Card>
          <CardHeader
            title={
              <Typography fontWeight={"bold"} color={"textSecondary"}>
                {`${station.station_category} ${station.station_title}`}
              </Typography>
            }
            avatar={<TableRestaurantOutlined fontSize="large" />}
          />
        </Card>
      </CardActionArea>
      <Collapse in={showChairs}>
        <List dense>
          <Box
            px={1}
            display={"flex"}
            alignItems={"center"}
            justifyContent={"space-between"}
          >
            <Typography color={"primary"}>Seats</Typography>

            <IconButton>
              <Add color="primary" />
              <ChairOutlined color="primary" />
            </IconButton>
          </Box>
          <Divider />

          {station.chairs.map((seat) => (
            <ListItem key={seat.id}>
              <ListItemIcon>
                <ChairOutlined color={"primary"} />
              </ListItemIcon>
              <ListItemText primary={seat.chair} />
              <IconButton>
                <Edit fontSize="small" color="primary" />
              </IconButton>
              <IconButton>
                <DeleteForever fontSize="small" color="error" />
              </IconButton>
            </ListItem>
          ))}
        </List>
      </Collapse>
    </Stack>
  );
};

const SectionView = ({ section }) => {
  const theme = useTheme();

  const [showStations, setshowStations] = useState(false);
  const handleSectionClick = () => {
    setshowStations(!showStations);
  };
  const section_stations = section.stations;

  return (
    <Stack border={`1px solid ${theme.palette.primary.main}`} borderRadius={1}>
      <CardActionArea
        onClick={() => {
          handleSectionClick();
        }}
      >
        <Card>
          <CardHeader
            title={
              <Typography fontWeight={"bold"} color={"textSecondary"}>
                {`${section.section_name}`}
              </Typography>
            }
            avatar={<TableRestaurantOutlined fontSize="large" />}
          />
        </Card>
      </CardActionArea>
      <Collapse in={showStations}>
        <List dense>
          <Box
            px={1}
            display={"flex"}
            alignItems={"center"}
            justifyContent={"space-between"}
          >
            <Typography color={"primary"}>Stations</Typography>

            <IconButton>
              <Add color="primary" />
              <TableRestaurant color="primary" />
            </IconButton>
          </Box>
          <Divider />
          {section_stations.length < 1 ? (
            <Box display={"flex"}>
              <Typography variant="body2" mx={"auto"}>
                No stations{" "}
              </Typography>
            </Box>
          ) : (
            section_stations.map((station) => (
              <ListItem key={station.id}>
                <ListItemIcon>
                  {station.station_category == "Shade" ? (
                    <DeckRounded color="primary" />
                  ) : (
                    <TableRestaurant color="primary" />
                  )}
                </ListItemIcon>
                <ListItemText primary={station.station_title} />
                <IconButton>
                  <Edit fontSize="small" color="primary" />
                </IconButton>
                <IconButton>
                  <DeleteForever fontSize="small" color="error" />
                </IconButton>
              </ListItem>
            ))
          )}
        </List>
      </Collapse>
    </Stack>
  );
};

function Sections() {
  const theme = useTheme();
  const { rtk_params } = useSelector((state) => state.commons);
  const [anchorEl, setAnchorEl] = useState(null);
  const { isLoading, isSuccess, isError, data, error } =
    useGetHotelSectionsQuery(undefined, rtk_params);
  const {
    data: stations,
    isSuccess: station_success,
    isLoading: station_loading,
    isError: station_is_error,
    error: station_error,
  } = useGetHotelStationsQuery(undefined, rtk_params);

  const handleTableClick = () => {};

  return (
    <Stack rowGap={1}>
      <Typography fontWeight={"bold"} color={"primary"}>
        Sections
      </Typography>
      <Grid container spacing={1}>
        <Grid item xs={4}>
          <CardActionArea
            onClick={(e) => {
              setAnchorEl(e.target);
            }}
          >
            <Card style={{ backgroundColor: theme.palette.primary.main }}>
              <CardContent>
                <Typography fontWeight={"bold"} color={"secondary"}>
                  New Section
                </Typography>
              </CardContent>
            </Card>
          </CardActionArea>
        </Grid>
        {isSuccess &&
          Boolean(data.length) &&
          data.map((section) => (
            <Grid item xs={4} key={section.id}>
              <SectionView section={section} />
            </Grid>
          ))}
      </Grid>
      <Popover
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        anchorEl={anchorEl}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        slotProps={{ paper: { style: { width: "33%", padding: "1em" } } }}
      >
        <Stack rowGap={1}>
          <CreateSection />
        </Stack>
      </Popover>
    </Stack>
  );
}

function CreateStation() {
  const [addStation, add_station_req] = useAddHotelStationMutation();
  const {
    data: sections,
    isSuccess: section_success,
    isLoading: section_loading,
    isError: section_isError,
    error: section_Error,
  } = useGetHotelSectionsQuery(undefined, {
    refetchOnFocus: true,
    refetchOnReconnect: true,
    refetchOnMountOrArgChange: true,
  });

  const initialValues = {
    station_title: "",
    station_category: "",
    section: "",
    chairs: [""],
  };
  const validationSchema = Yup.object({
    station_title: Yup.string().required("* required"),
  });
  const onSubmit = (values, helpers) => {
    addStation(values);
  };

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={onSubmit}
      validationSchema={validationSchema}
    >
      <Form>
        <Stack rowGap={1}>
          <Field name="station_title">
            {({ field, meta }) => (
              <TextField
                {...field}
                label="Title"
                helperText={meta.touched && meta.error}
              />
            )}
          </Field>
          <Field name="section">
            {({ field, meta }) => (
              <FormControl>
                <InputLabel>Section</InputLabel>
                <Select
                  variant="outlined"
                  size="small"
                  label="Section"
                  disabled={section_loading}
                  {...field}
                  style={{ width: "10em" }}
                >
                  {section_success &&
                    sections.map((section) => (
                      <MenuItem key={section.id} value={section.id}>
                        {section.section_name}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
            )}
          </Field>
          <Field name="station_category">
            {({ field, meta }) => (
              <FormControl>
                <InputLabel>{"Category"}</InputLabel>

                <Select
                  label="Category "
                  size="small"
                  style={{ width: "50%" }}
                  {...field}
                >
                  <MenuItem key={"table"} value={"table"}>
                    Table
                  </MenuItem>
                  <MenuItem key={"shade"} value={"shade"}>
                    Shade
                  </MenuItem>
                </Select>
              </FormControl>
            )}
          </Field>
          <Box my={1}>
            <Typography color={"primary"}>Chairs</Typography>
          </Box>
          <FieldArray name="chairs">
            {(props) => {
              const { remove, push, form } = props;
              const { chairs } = form.values;
              return (
                <Grid container spacing={1}>
                  {chairs.map((chairs, index) => {
                    return (
                      <Grid xs={6} item key={index}>
                        <Field name={`chairs[${index}]`}>
                          {({ field, form }) => {
                            return (
                              <Box
                                key={index}
                                alignItems={"center"}
                                display={"flex"}
                                columnGap={1}
                              >
                                <TextField
                                  {...field}
                                  label={`Chair ${index + 1}`}
                                />
                                {form.values.chairs.length - 1 == index && (
                                  <Box>
                                    {index > 0 && (
                                      <IconButton
                                        size="small"
                                        onClick={() => remove(index)}
                                      >
                                        <RemoveCircle color="error" />
                                      </IconButton>
                                    )}
                                    <IconButton
                                      size="small"
                                      onClick={() => {
                                        if (form.values.chairs[index].length) {
                                          push("");
                                        }
                                      }}
                                    >
                                      <AddCircle color="primary" />
                                    </IconButton>
                                  </Box>
                                )}
                              </Box>
                            );
                          }}
                        </Field>
                      </Grid>
                    );
                  })}
                </Grid>
              );
            }}
          </FieldArray>
          <LoadingButton
            loading={add_station_req.isLoading}
            variant="contained"
            size="small"
            type="submit"
          >
            Submit
          </LoadingButton>
        </Stack>
      </Form>
    </Formik>
  );
}

function CreateSection() {
  const [addSection, add_section_req] = useAddHotelSectionMutation();

  const initialValues = {
    section_name: "",
  };
  const validationSchema = Yup.object({
    section_name: Yup.string().required("* required"),
  });
  const onSubmit = (values, helpers) => {
    addSection(values);
  };

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={onSubmit}
      validationSchema={validationSchema}
    >
      <Form>
        <Stack rowGap={1} p={1}>
          <Typography>Create Section </Typography>
          <Divider />
          <Field name="section_name">
            {({ field, meta }) => (
              <TextField
                {...field}
                label="Name"
                helperText={meta.touched && meta.error}
              />
            )}
          </Field>
          <LoadingButton
            loading={add_section_req.isLoading}
            variant="contained"
            size="small"
            type="submit"
          >
            Submit
          </LoadingButton>
        </Stack>
      </Form>
    </Formik>
  );
}
