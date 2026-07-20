import {
  AppBar,
  Autocomplete,
  Avatar,
  Backdrop,
  Badge,
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardHeader,
  CardMedia,
  Checkbox,
  Chip,
  CircularProgress,
  Collapse,
  Divider,
  FormControl,
  FormControlLabel,
  Grid,
  IconButton,
  InputLabel,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Popover,
  Radio,
  RadioGroup,
  Select,
  Skeleton,
  Slide,
  Stack,
  Tab,
  Tabs,
  TextField,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import { a11yProps, CustomTabPanel } from "../globalComponents/tabset";
import { useCallback, useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { useDispatch, useSelector } from "react-redux";
import {
  Add,
  AddCircle,
  ArrowBack,
  ArrowDropDown,
  ArrowForward,
  ArrowRight,
  Battery30,
  CancelOutlined,
  CloudUpload,
  DoNotDisturbOnOutlined,
  History,
  Label,
  LocationOn,
  MarkEmailUnread,
  MonetizationOn,
  MoreHoriz,
  Notes,
  RemoveCircle,
  Reorder,
  ShowChart,
  SignalCellularNullRounded,
  SwapHoriz,
  Timeline,
  ViewColumn,
  ViewCompact,
  ViewCompactAltRounded,
  ViewDay,
  ViewQuilt,
} from "@mui/icons-material";
import { columns, getFoodTopping, getFoodVariants } from "../redux/inventory";
import {
  DatePicker,
  LocalizationProvider,
  MobileDatePicker,
} from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { PieChart, ResponsiveChartContainer } from "@mui/x-charts";
import { useLocation } from "react-router";
import {
  useAddItemMutation,
  useAddProductMutation,
  useAddSectionMutation,
  useAddShelfMutation,
  useAddStackMutation,
  useAddStoreLocationMutation,
  useGetProductCategoriesQuery,
  useGetProductsQuery,
  useGetProductVarietiesQuery,
  useGetStoreItemLogsQuery,
  useGetStoreItemsQuery,
  useGetStoreLocationsQuery,
  useGetStoreProductLogsQuery,
  useGetStoreProductsQuery,
  useGetStoreSectionsQuery,
  useGetStoreShelvesQuery,
  useGetStoresQuery,
  useGetStoreStacksQuery,
  useGetVendorsQuery,
  useTransferProductMutation,
  useUpdateProductBatchMutation,
  useUpdateProductMutation,
  useUpdateStoreItemMutation,
  useGetProductStoreProductsQuery,
} from "../redux/api/datafetch";
import {
  ErrorMessage,
  Field,
  FieldArray,
  Form,
  Formik,
  useFormik,
} from "formik";
import * as Yup from "yup";
import { LoadingButton } from "@mui/lab";
import { updatePurchaseDrawer } from "../redux/accounts";
import { openSecondaryDrawer, updateMessage } from "../redux/commons";
import { VisuallyHiddenInput } from "../globalComponents/fileupload";
import { red } from "@mui/material/colors";
import { getFullUrl } from "../globalComponents/functools";

const StoreView = ({ store }) => {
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
        <Tab label="Products" {...a11yProps(0)} />
        <Tab label="Items" {...a11yProps(1)} />
        <Tab label="Transfers" {...a11yProps(2)} />
        <Tab label="Structure" {...a11yProps(3)} />
        <Tab label="Reports" {...a11yProps(4)} />
      </Tabs>
      <Divider />
      <CustomTabPanel value={value} index={0}>
        <Products values={{ store }} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Items values={{ store }} />
      </CustomTabPanel>

      <CustomTabPanel value={value} index={2}>
        <Transfers values={{ store }} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        <StoreStructure />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={4}></CustomTabPanel>
    </Stack>
  );
};
function StoreStructure() {
  const [value, setValue] = useState(0);
  const { currentStore } = useSelector((state) => state.commons);
  const [filters, setFilters] = useState({});

  const EditFilters = (filter) => {
    setFilters({ ...filters, ...filter });
    setValue(value + 1);
  };
  return (
    <Stack rowGap={1}>
      <Box display={"flex"} justifyContent={"end"}>
        <Tabs
          style={{ padding: 0, margin: 0 }}
          value={value}
          onChange={(event, newValue) => {
            setFilters({});
            setValue(newValue);
          }}
        >
          <Tab label="Sections" {...a11yProps(0)} />
          <Tab label="Stacks" {...a11yProps(1)} />
          <Tab label="Shelves" {...a11yProps(2)} />
          <Tab label="Cells" {...a11yProps(3)} />
        </Tabs>
      </Box>
      <Divider />
      <CustomTabPanel value={value} index={0}>
        <Sections values={{ store: currentStore, EditFilters }} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Stacks values={{ store: currentStore, EditFilters, filters }} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <Shelves values={{ store: currentStore, EditFilters, filters }} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        <Cells values={{ store: currentStore, EditFilters, filters }} />
      </CustomTabPanel>
    </Stack>
  );
}
const Sections = ({ values }) => {
  const { store, EditFilters } = values;
  const [anchorEl, setAnchorEl] = useState(null);
  const { isLoading, isSuccess, data, error, isError, refetch } =
    useGetStoreSectionsQuery(store.id, {
      pollingInterval: 20000,
      refetchOnFocus: true,
      refetchOnMountOrArgChange: true,
      refetchOnReconnect: true,
    });
  return (
    <Stack rowGap={1}>
      <Box display={"flex"} justifyContent={"flex-end"} px={2}>
        <Button
          startIcon={<Add />}
          variant="contained"
          size="small"
          onClick={(e) => {
            setAnchorEl(e.target);
          }}
        >
          section
        </Button>
      </Box>
      {isLoading && <Typography> Loading ...</Typography>}
      {isSuccess && (
        <Grid container spacing={1}>
          {Boolean(data.length) ? (
            data.map((section) => (
              <Grid item xs={3} key={section.id}>
                <ListItemButton onClick={() => EditFilters({ section })}>
                  <ListItemIcon>
                    <ViewQuilt />
                  </ListItemIcon>
                  <ListItemText primary={section.section_title} />
                </ListItemButton>
              </Grid>
            ))
          ) : (
            <Box display={"flex"} justifyContent={"center"} py={2}>
              <Typography>No sections available</Typography>
            </Box>
          )}
        </Grid>
      )}

      <Popover
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        open={Boolean(anchorEl)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <CreateSection store={store} />
      </Popover>
    </Stack>
  );
};

const CreateSection = ({ store }) => {
  const [addSection, { isLoading, isSuccess, data, error, isError, refetch }] =
    useAddSectionMutation();
  return (
    <Formik
      initialValues={{ section_title: "" }}
      validationSchema={Yup.object({
        section_title: Yup.string().required("* required"),
      })}
      onSubmit={(values) => {
        addSection({ store: store.id, ...values });
      }}
    >
      <Form>
        <Stack rowGap={1} p={2}>
          <Typography>New Section</Typography>
          <Field name="section_title">
            {(props) => <TextField label="Title" {...props.field} />}
          </Field>
          <ErrorMessage name="section_title" />

          <LoadingButton
            variant="contained"
            size="small"
            type="submit"
            loading={isLoading}
          >
            Confirm
          </LoadingButton>
        </Stack>
      </Form>
    </Formik>
  );
};
const CreateStack = ({ store }) => {
  const [selected_section, setSelectedSection] = useState(null);
  const [addStack, { isLoading, isSuccess, data, error, isError, refetch }] =
    useAddStackMutation();
  const section_req = useGetStoreSectionsQuery(store.id, {
    pollingInterval: 20000,
    refetchOnFocus: true,
    refetchOnMountOrArgChange: true,
    refetchOnReconnect: true,
  });
  return (
    <Formik
      initialValues={{ stack_title: "" }}
      validationSchema={Yup.object({
        stack_title: Yup.string().required("* required"),
      })}
      onSubmit={(values) => {
        addStack({ section: selected_section?.id, ...values });
      }}
    >
      <Form>
        <Stack rowGap={1} p={2}>
          <Typography>New Stack</Typography>
          <Autocomplete
            fullWidth
            disablePortal
            disabled={section_req.isLoading}
            value={selected_section}
            options={section_req.isSuccess ? section_req.data : []}
            getOptionLabel={(option) => option.section_title}
            onChange={(evnt, value) => {
              setSelectedSection(value);
            }}
            getOptionKey={(store) => store.id}
            renderInput={(params) => (
              <TextField {...params} fullWidth label="Section" />
            )}
          />
          <Field name="stack_title">
            {(props) => <TextField label="Title" {...props.field} />}
          </Field>
          <ErrorMessage name="stack_title" />

          <LoadingButton
            variant="contained"
            size="small"
            type="submit"
            loading={isLoading}
          >
            Confirm
          </LoadingButton>
        </Stack>
      </Form>
    </Formik>
  );
};
const CreateShelf = ({ store }) => {
  const [selected_stack, setSelectedStack] = useState(null);
  const [addShelf, { isLoading, isSuccess, data, error, isError, refetch }] =
    useAddShelfMutation();
  const stack_req = useGetStoreStacksQuery(store.id, {
    pollingInterval: 20000,
    refetchOnFocus: true,
    refetchOnMountOrArgChange: true,
    refetchOnReconnect: true,
  });
  return (
    <Formik
      initialValues={{ shelf_title: "" }}
      validationSchema={Yup.object({
        shelf_title: Yup.string().required("* required"),
      })}
      onSubmit={(values) => {
        addShelf({ stack: selected_stack?.id, ...values });
      }}
    >
      <Form>
        <Stack rowGap={1} p={2}>
          <Typography>New Shelf</Typography>
          <Autocomplete
            fullWidth
            disablePortal
            disabled={stack_req.isLoading}
            value={selected_stack}
            options={stack_req.isSuccess ? stack_req.data : []}
            getOptionLabel={(option) =>
              `${option.section.section_title} section : ${option.stack_title}`
            }
            onChange={(evnt, value) => {
              setSelectedStack(value);
            }}
            getOptionKey={(option) => option.id}
            renderInput={(params) => (
              <TextField {...params} fullWidth label="Stack" />
            )}
          />
          <Field name="shelf_title">
            {(props) => <TextField label="Title" {...props.field} />}
          </Field>
          <ErrorMessage name="shelf_title" />

          <LoadingButton
            variant="contained"
            size="small"
            type="submit"
            loading={isLoading}
          >
            Confirm
          </LoadingButton>
        </Stack>
      </Form>
    </Formik>
  );
};
const CreateCell = ({ store }) => {
  const [selected_shelf, setSelectedShelf] = useState(null);
  const [addCell, { isLoading, isSuccess, data, error, isError, refetch }] =
    useAddStoreLocationMutation();
  const shelf_req = useGetStoreShelvesQuery(store.id, {
    pollingInterval: 20000,
    refetchOnFocus: true,
    refetchOnMountOrArgChange: true,
    refetchOnReconnect: true,
  });
  return (
    <Formik
      initialValues={{ cell: "" }}
      validationSchema={Yup.object({
        cell: Yup.string().required("* required"),
      })}
      onSubmit={(values) => {
        addCell({ shelf: selected_shelf?.id, ...values });
      }}
    >
      <Form>
        <Stack rowGap={1} p={2}>
          <Typography>New Cell</Typography>
          <Autocomplete
            fullWidth
            disablePortal
            disabled={shelf_req.isLoading}
            value={selected_shelf}
            options={shelf_req.isSuccess ? shelf_req.data : []}
            getOptionLabel={(option) =>
              `Stack ${option.stack.stack_title} : ${option.shelf_title} `
            }
            onChange={(evnt, value) => {
              setSelectedShelf(value);
            }}
            getOptionKey={(option) => option.id}
            renderInput={(params) => (
              <TextField {...params} fullWidth label="Shelf" />
            )}
          />
          <Field name="cell">
            {(props) => <TextField label="Title" {...props.field} />}
          </Field>
          <ErrorMessage name="cell" />

          <LoadingButton
            variant="contained"
            size="small"
            type="submit"
            loading={isLoading}
          >
            Confirm
          </LoadingButton>
        </Stack>
      </Form>
    </Formik>
  );
};
const Stacks = ({ values }) => {
  const { store, EditFilters, filters } = values;
  const [anchorEl, setAnchorEl] = useState(null);
  const { isLoading, isSuccess, data, error, isError, refetch } =
    useGetStoreStacksQuery(store.id, {
      pollingInterval: 20000,
      refetchOnFocus: true,
      refetchOnMountOrArgChange: true,
      refetchOnReconnect: true,
    });

  const get_clean_data = () => {
    if (isSuccess && Object.entries(filters).length > 0) {
      return data.filter((stack) => stack.section.id == filters.section.id);
    }
    return data;
  };

  return (
    <Stack rowGap={1}>
      <Box display={"flex"} justifyContent={"flex-end"} px={2}>
        <Button
          startIcon={<Add />}
          variant="contained"
          size="small"
          onClick={(e) => {
            setAnchorEl(e.target);
          }}
        >
          stack
        </Button>
      </Box>
      {isLoading && <Typography> Loading ...</Typography>}
      {isSuccess && (
        <Grid container spacing={1}>
          {Boolean(data.length) ? (
            get_clean_data().map((stack) => (
              <Grid item xs={3} key={stack.id}>
                <ListItemButton onClick={() => EditFilters({ stack })}>
                  <ListItemIcon>
                    <ViewColumn />
                  </ListItemIcon>
                  <ListItemText
                    primary={`Stack ${stack.stack_title}`}
                    secondary={`${stack.section.section_title} section`}
                  />
                </ListItemButton>
              </Grid>
            ))
          ) : (
            <Box display={"flex"} justifyContent={"center"} py={2}>
              <Typography>No stacks available</Typography>
            </Box>
          )}
        </Grid>
      )}
      <Popover
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        open={Boolean(anchorEl)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <CreateStack store={store} />
      </Popover>
    </Stack>
  );
};
const Shelves = ({ values }) => {
  const { store, EditFilters, filters } = values;
  const [anchorEl, setAnchorEl] = useState(null);
  const { isLoading, isSuccess, data, error, isError, refetch } =
    useGetStoreShelvesQuery(store.id, {
      pollingInterval: 20000,
      refetchOnFocus: true,
      refetchOnMountOrArgChange: true,
      refetchOnReconnect: true,
    });
  const get_clean_data = () => {
    if (isSuccess && Object.entries(filters).length > 0) {
      return data.filter((shelf) => shelf.stack.id == filters.stack.id);
    }
    return data;
  };
  return (
    <Stack rowGap={1}>
      <Box display={"flex"} justifyContent={"flex-end"} px={2}>
        <Button
          startIcon={<Add />}
          variant="contained"
          size="small"
          onClick={(e) => {
            setAnchorEl(e.target);
          }}
        >
          shelf
        </Button>
      </Box>
      {isLoading && <Typography> Loading ...</Typography>}
      {isSuccess && (
        <Grid container spacing={1}>
          {Boolean(data.length) ? (
            get_clean_data().map((shelf) => (
              <Grid item xs={3} key={shelf.id}>
                <ListItemButton onClick={() => EditFilters({ shelf })}>
                  <ListItemIcon>
                    <ViewDay />
                  </ListItemIcon>
                  <ListItemText
                    primary={shelf.shelf_title}
                    secondary={`stack ${shelf.stack.stack_title}`}
                  />
                </ListItemButton>
              </Grid>
            ))
          ) : (
            <Box display={"flex"} justifyContent={"center"} py={2}>
              <Typography>No shelves available</Typography>
            </Box>
          )}
        </Grid>
      )}
      <Popover
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        open={Boolean(anchorEl)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <CreateShelf store={store} />
      </Popover>
    </Stack>
  );
};
const Cells = ({ values }) => {
  const { store, EditFilters, filters } = values;
  const [anchorEl, setAnchorEl] = useState(null);
  const { isLoading, isSuccess, data, error, isError, refetch } =
    useGetStoreLocationsQuery(store.id, {
      pollingInterval: 20000,
      refetchOnFocus: true,
      refetchOnMountOrArgChange: true,
      refetchOnReconnect: true,
    });

  const get_clean_data = () => {
    if (isSuccess && Object.entries(filters).length > 0) {
      return data.filter((cell) => cell.shelf.id == filters.shelf.id);
    }
    return data;
  };
  return (
    <Stack rowGap={1}>
      <Box display={"flex"} justifyContent={"flex-end"} px={2}>
        <Button
          startIcon={<Add />}
          variant="contained"
          size="small"
          onClick={(e) => {
            setAnchorEl(e.target);
          }}
        >
          cell
        </Button>
      </Box>
      {isLoading && <Typography> Loading ...</Typography>}
      {isSuccess && (
        <Grid container spacing={1}>
          {Boolean(data.length) ? (
            get_clean_data().map((cell) => (
              <Grid item xs={3} key={cell.id}>
                <ListItemButton>
                  <ListItemIcon>
                    <ViewCompactAltRounded
                      color={cell.is_empty ? "secondary" : "primary"}
                    />
                  </ListItemIcon>
                  <ListItemText
                    primary={`${cell.shelf.shelf_title} - Cell ${cell.cell}`}
                    secondary={cell.is_empty ? "Vacant" : "Occupied"}
                  />
                </ListItemButton>
              </Grid>
            ))
          ) : (
            <Box display={"flex"} justifyContent={"center"} py={2}>
              <Typography>No locations available</Typography>
            </Box>
          )}
        </Grid>
      )}
      <Popover
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        open={Boolean(anchorEl)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <CreateCell store={store} />
      </Popover>
    </Stack>
  );
};
function Transfers({ values }) {
  const [value, setValue] = useState(0);

  return (
    <Stack rowGap={1}>
      <Box display={"flex"} justifyContent={"flex-end"}>
        <Tabs
          style={{ padding: 0, margin: 0 }}
          value={value}
          onChange={(event, newValue) => {
            setValue(newValue);
          }}
        >
          <Tab label="Products" {...a11yProps(0)} />
          <Tab label="Items" {...a11yProps(1)} />
          <Tab
            label={
              <Badge
                color="secondary"
                badgeContent={2}
                max={5}
                overlap="rectangular"
              >
                Requests{" "}
              </Badge>
            }
            {...a11yProps(1)}
          />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        <SingleProductTransfer values={values} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <BatchProductTransfer />
      </CustomTabPanel>
    </Stack>
  );
}

const ProductInstance = ({ name, products_data, update, store_id }) => {
  const [product, setProduct] = useState(null);
  const [batch, setBatch] = useState(null);
  const [quantity, setQuantity] = useState(0);

  const product_store_products = useGetProductStoreProductsQuery({
    store: store_id,
    product: product?.product_id,
  });

  const handleProductChange = (event, value) => {
    setProduct(value);
    update(name, {
      product: value.product_id,
    });
  };
  const handleBatchChange = (event, value) => {
    setBatch(value);
    update(name, {
      batch: value.batch_id,
    });
  };

  const handleQuantityChange = (e) => {
    if (Boolean(e.target.value)) {
      setQuantity(parseInt(e.target.value));
      update(name, {
        quantity: parseInt(e.target.value),
      });
    }
  };

  return (
    <Grid container spacing={0.5}>
      <Grid item xs={4}>
        <Autocomplete
          fullWidth
          disablePortal
          value={product}
          onChange={handleProductChange}
          disabled={!Boolean(products_data.length)}
          options={products_data}
          getOptionKey={(option) => option.id}
          getOptionLabel={(product) => product.product_name}
          renderInput={(params) => (
            <TextField {...params} fullWidth label="Product" />
          )}
        />
      </Grid>
      <Grid item xs={4}>
        <Autocomplete
          fullWidth
          disablePortal
          onChange={handleBatchChange}
          disabled={product_store_products.isLoading || !Boolean(product)}
          options={
            product_store_products.isSuccess ? product_store_products.data : []
          }
          getOptionKey={(option) => option.id}
          getOptionLabel={(batchItem) => `Batch ${batchItem.batch_id}`}
          renderInput={(params) => (
            <TextField {...params} fullWidth label="Batch" />
          )}
        />
      </Grid>
      <Grid item xs={2}>
        <TextField
          value={batch ? `Stock ${batch.stock}` : ""}
          contentEditable={false}
        />
      </Grid>
      <Grid item xs={2}>
        <TextField
          fullWidth
          type="number"
          disabled={!Boolean(batch)}
          onChange={handleQuantityChange}
          value={quantity}
          error={quantity > batch?.stock}
          label={"Quantity"}
        />
      </Grid>
    </Grid>
  );
};

function SingleProductTransfer({ values }) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const [value, setValue] = useState(0);
  const { rtk_params } = useSelector((state) => state.commons);
  const { store } = values;
  const [current_product_id, setCurrentProductID] = useState(null);
  const [destination_store, setDestinationStore] = useState(null);
  const [batch_number, setBatchNumber] = useState(null);
  const { isLoading, isSuccess, data } = useGetStoreProductsQuery(
    store.id,
    rtk_params
  );

  //selected products from child component
  const [products, setProducts] = useState({});
  const [keyNames, setKeyNames] = useState(["item[0]"]);

  const keyNameGen = () => {
    const name = `item[${keyNames.length}]`;
    setKeyNames([...keyNames, name]);
    return name;
  };

  const handlePush = () => {};

  const handleRemove = () => {};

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
  const current_product = isSuccess
    ? data.find((stpro) => stpro.id == current_product_id)
    : null;
  const [performTransfer, transfer_req] = useTransferProductMutation();

  // filter current store
  const get_stores = () => {
    if (storeSuccess) {
      return stores.filter((store_obj) => store_obj.id !== store.id);
    }
    return [];
  };

  const onSubmit = () => {
    const refinedValues = Object.entries(products).map((entry) => entry[1]);
    performTransfer({
      source: store.id,
      destination: destination_store.id,
      products: refinedValues,
    })
      .unwrap()
      .then(
        () =>
          dispatch(
            updateMessage({ severity: "success", message: "Transfer success" })
          ),
        () =>
          dispatch(
            updateMessage({ severity: "error", message: "Transfer failed" })
          )
      );
  };

  const handleAddListItem = () => {
    keyNameGen();
  };

  const handleRemoveLastItem = () => {
    let kn = [...keyNames];
    kn.pop();
    setKeyNames(kn);
    const products_arr = Object.entries(products);
    products_arr.pop();
    setProducts(Object.fromEntries(products_arr));
  };

  const handleUpdateItem = (name, values) => {
    //proceed from here, update products object with the created object :
    // get the value with the name key
    // update the value, and override it in the products object, with the name key
    let old_data = products[name];
    if (old_data == undefined) {
      const new_products = { ...products };
      new_products[name] = values;
      setProducts(new_products);
    } else {
      let old_data = products[name];
      let new_data = { ...old_data, ...values };
      const updated_prods = { ...products };
      updated_prods[name] = new_data;
      setProducts(updated_prods);
    }
  };

  return (
    <Grid container spacing={1}>
      {isSuccess && Boolean(data.length) && (
        <Grid item xs={12} p={2} rowGap={1}>
          <Stack rowGap={1}>
            <Box display={"flex"} justifyContent={"end"}></Box>
            <Divider />
            <CustomTabPanel value={value} index={0}>
              <Stack rowGap={1}>
                <Autocomplete
                  fullWidth
                  disablePortal
                  disabled={storeLoading}
                  value={destination_store}
                  options={get_stores()}
                  getOptionKey={(option) => option.id}
                  onChange={(evnt, value) => {
                    setDestinationStore(value);
                  }}
                  getOptionLabel={(store) => store.store_name}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      fullWidth
                      label="Destination store"
                    />
                  )}
                />
                {keyNames.map((keyname, index) => {
                  return (
                    <Grid container spacing={0.5}>
                      <Grid item xs={9}>
                        <ProductInstance
                          store_id={store.id}
                          update={handleUpdateItem}
                          name={keyname}
                          products_data={isSuccess ? data : []}
                        />
                      </Grid>
                      <Grid item xs={3}>
                        {index + 1 == keyNames.length && (
                          <Grid
                            item
                            xs={2}
                            display="flex"
                            flexDirection={"row"}
                            alignItems={"center"}
                          >
                            {index > 0 && (
                              <IconButton
                                size="small"
                                onClick={handleRemoveLastItem}
                              >
                                <RemoveCircle />
                              </IconButton>
                            )}

                            <IconButton
                              size="small"
                              onClick={handleAddListItem}
                            >
                              <AddCircle />
                            </IconButton>
                          </Grid>
                        )}
                      </Grid>
                    </Grid>
                  );
                })}

                <Box
                  display={"flex"}
                  justifyContent={"center"}
                  width={"75%"}
                  mx={"auto"}
                >
                  <LoadingButton
                    fullWidth
                    variant="contained"
                    type="submit"
                    disabled={current_product?.stock == 0}
                    loading={transfer_req.isLoading}
                    onClick={onSubmit}
                  >
                    Confirm
                  </LoadingButton>
                </Box>
              </Stack>
            </CustomTabPanel>
            <CustomTabPanel value={value} index={1}>
              <Typography color={"textSecondary"}>Requests</Typography>
            </CustomTabPanel>
            <CustomTabPanel value={value} index={2}>
              <Box display={"flex"} justifyContent={"center"} py={3}>
                <Typography color={"textSecondary"}>
                  No transfer history found
                </Typography>
              </Box>
            </CustomTabPanel>
          </Stack>
        </Grid>
      )}
    </Grid>
  );
}
function BatchProductTransfer() {
  return <Box></Box>;
}

export function FoodViewer({ values }) {
  const { setValue, product } = values;

  //internal states
  const [tabValue, setTabvalue] = useState(0);

  const { isLoading, data, isError, isSuccess } = useGetProductVarietiesQuery(
    product.id
  );

  const handleBack = () => {
    setValue(0);
  };
  return (
    <Stack rowGap={1} mt={1}>
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Tooltip title="back">
          <IconButton size="small" onClick={handleBack} color="primary">
            <ArrowBack />
          </IconButton>
        </Tooltip>

        <Tabs
          value={tabValue}
          onChange={(event, newValue) => {
            setTabvalue(newValue);
          }}
        >
          <Tab label="Variants" {...a11yProps(0)} />
          <Tab label="Sales" {...a11yProps(1)} />
          <Tab label="Transfer" {...a11yProps(2)} />
          <Tab label="Logs" {...a11yProps(3)} />
        </Tabs>
      </Box>
      <Divider />
      <CustomTabPanel value={tabValue} index={0}>
        <Box
          display={"flex"}
          justifyContent={"end"}
          alignItems={"center"}
          my={1}
        >
          <Button
            variant="contained"
            size="small"
            startIcon={<Add />}
            onClick={() => {}}
          >
            Variant
          </Button>
        </Box>
        {isLoading && (
          <Stack rowGap={1}>
            {[1, 2, 3].map((val) => (
              <Stack key={val}>
                <Skeleton
                  variant="rectangular"
                  animation="pulse"
                  width={"100%"}
                  height={10}
                />
                <Skeleton variant="text" animation="pulse" width={"50%"} />
              </Stack>
            ))}
          </Stack>
        )}

        {isSuccess && (
          <Stack rowGap={1}>
            <Grid container spacing={1}>
              <Grid item xs={6}></Grid>
              <Grid
                item
                xs={2}
                display={"flex"}
                alignItems={"center"}
                justifyContent={"center"}
              >
                <Typography variant="body2" color={"textSecondary"}>
                  Sales
                </Typography>
              </Grid>
              <Grid
                item
                xs={2}
                display={"flex"}
                alignItems={"center"}
                justifyContent={"center"}
              >
                <Typography variant="body2" color={"textSecondary"}>
                  Transfers
                </Typography>
              </Grid>
              <Grid
                item
                xs={2}
                display={"flex"}
                alignItems={"center"}
                justifyContent={"center"}
              >
                <Typography variant="body2" color={"textSecondary"}>
                  Logs
                </Typography>
              </Grid>
            </Grid>
            {data.map((variant) => {
              return (
                <Grid container spacing={1} key={variant.id}>
                  <Grid item xs={6}>
                    <ListItemButton key={variant.id} onClick={() => {}}>
                      <ListItemIcon>
                        <Avatar src={variant.image} />
                      </ListItemIcon>
                      <ListItemText
                        primary={variant.variety}
                        secondary={`@ Ksh ${variant.price}`}
                      />
                    </ListItemButton>
                  </Grid>
                  <Grid
                    item
                    xs={2}
                    display={"flex"}
                    alignItems={"center"}
                    justifyContent={"center"}
                  >
                    <IconButton size="small">
                      <Timeline />
                    </IconButton>
                  </Grid>
                  <Grid
                    item
                    xs={2}
                    display={"flex"}
                    alignItems={"center"}
                    justifyContent={"center"}
                  >
                    <IconButton size="small">
                      <SwapHoriz />
                    </IconButton>
                  </Grid>
                  <Grid
                    item
                    xs={2}
                    display={"flex"}
                    alignItems={"center"}
                    justifyContent={"center"}
                  >
                    <IconButton size="small">
                      <Reorder />
                    </IconButton>
                  </Grid>
                </Grid>
              );
            })}
            {isSuccess && data.length == 0 && (
              <Box
                p={3}
                display={"flex"}
                justifyContent={"center"}
                alignItems={"center"}
              >
                <Typography variant="body1" color={"textSecondary"}>
                  No variants available
                </Typography>
              </Box>
            )}
          </Stack>
        )}
      </CustomTabPanel>
      <CustomTabPanel value={tabValue} index={1}>
        <Sales />
      </CustomTabPanel>
      <CustomTabPanel value={tabValue} index={2}>
        transfer to and request from other other sections
      </CustomTabPanel>
      <CustomTabPanel value={tabValue} index={3}>
        history of events on this item
      </CustomTabPanel>
    </Stack>
  );
}
const Sales = () => {
  return (
    <Stack rowGap={1}>
      <Box>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <MobileDatePicker
            disablePast
            label="Select date"
            format="DD MMM YYYY"
            value={dayjs()}
            onChange={(val) => {}}
          />
        </LocalizationProvider>
        <ResponsiveChartContainer height={100}>
          {/* <PieChart series={} dataset={}/> */}
        </ResponsiveChartContainer>
        Sales data and charts
      </Box>
    </Stack>
  );
};
const Products = ({ values }) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const { rtk_params } = useSelector((state) => state.commons);
  const [value, setValue] = useState(0);
  const [assignLocation, setAssignLocation] = useState(false);
  const { store } = values;
  const [current_product_id, setCurrentProductId] = useState(null);
  const [product_id, setProductId] = useState(null);
  const [stockButtonsValue, setStockButtonsValue] = useState(1);
  const [anchorEl, setAnchorEl] = useState(null);
  const [params, setParams] = useState(null);
  const { isLoading, isSuccess, data, error, isError, refetch } =
    useGetStoreProductsQuery(store.id, rtk_params);

  const product_store_products = useGetProductStoreProductsQuery(
    { store: store.id, product: product_id },
    { refetchOnMountOrArgChange: true }
  );

  const handleItemClick = (product_id, id) => {
    setCurrentProductId(id);
    setProductId(product_id);
    setValue(1);
  };

  const [edit, setEdit] = useState(false);

  const handleEditClick = () => {
    setEdit(!edit);
  };

  const current_product = isSuccess
    ? data.find((product) => product.id === current_product_id)
    : null;

  const handleCreateProduct = () => {
    setValue(2);
  };

  const handleGoHome = () => setValue(0);

  console.log(data);

  return (
    <Stack rowGap={1} mt={1}>
      <Popover
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        anchorEl={anchorEl}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Stack p={2} rowGap={2}>
          <Button endIcon={<ArrowDropDown />}>Sort by </Button>
          <Button>Import Products</Button>
          <Button>Export Products</Button>
        </Stack>
      </Popover>
      <Box
        display="flex"
        justifyContent={value == 0 ? "end" : "space-between"}
        px={1}
        alignItems={"center"}
      >
        <IconButton
          size="small"
          style={{ display: value == 0 && "none" }}
          onClick={() => setValue(0)}
        >
          <ArrowBack color="primary" />
        </IconButton>
        {store.is_admin_store && (
          <Box display="flex" columnGap={2} alignItems={"center"}>
            <Button
              variant="contained"
              size="small"
              onClick={handleCreateProduct}
            >
              Manage products
            </Button>
            <IconButton size="small" onClick={(e) => setAnchorEl(e.target)}>
              <MoreHoriz />
            </IconButton>
          </Box>
        )}
      </Box>
      <Divider />
      <CustomTabPanel value={value} index={0}>
        {isSuccess && (
          <Grid
            container
            spacing={1}
            columns={{ xs: 6, sm: 6, md: 9, lg: 12, xl: 12 }}
          >
            {data.map((store_product) => (
              <Grid item xs={3} key={store_product.id}>
                <CardActionArea
                  onClick={() =>
                    handleItemClick(store_product.product.id, store_product.id)
                  }
                  style={{ height: "100%" }}
                >
                  <Card
                    style={{
                      height: "100%",
                    }}
                  >
                    <CardMedia
                      component={"img"}
                      src={store_product.product.product_image}
                      alt={"product image"}
                      height={200}
                    />
                    <CardContent>
                      <Box display="flex" justifyContent={"center"}>
                        {Boolean(store_product.product.product_name) && (
                          <Typography variant="body1" mx={"auto"}>
                            {store_product.product.product_name}
                          </Typography>
                        )}
                      </Box>
                    </CardContent>
                  </Card>
                </CardActionArea>
              </Grid>
            ))}
          </Grid>
        )}
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        {current_product !== null && (
          <Stack rowGap={1}>
            <Typography variant="body1">
              {current_product?.product.product_name}
            </Typography>
            <Divider />
            <Grid container spacing={1}>
              <Grid item xs={12} sm={12} md={4} lg={4} xl={4}>
                <Stack rowGap={1}>
                  <Box display={"flex"} justifyContent={"center"} mx={"auto"}>
                    <img
                      src={current_product?.product.product_image}
                      alt={current_product?.product.product_name}
                      width={"80%"}
                      style={{ borderRadius: 10 }}
                    />
                  </Box>
                  <Card
                    style={{
                      width: "100%",
                      height: "fit-content",
                      backgroundColor: "inherit",
                    }}
                    elevation={5}
                  >
                    <CardHeader
                      subheader={
                        <Box
                          display={"flex"}
                          alignItems={"center"}
                          justifyContent={"space-between"}
                        >
                          Product Details
                          <LoadingButton
                            size="small"
                            variant="contained"
                            onClick={handleEditClick}
                            color={edit ? "warning" : "primary"}
                          >
                            {edit ? "Save" : "Edit"}
                          </LoadingButton>
                        </Box>
                      }
                    />
                    <Divider />
                    <Divider />
                    <CardContent>
                      <Grid container spacing={1}>
                        <Grid item xs={6}>
                          <ListItemText
                            primary={current_product?.product.product_name}
                            secondary={"Name"}
                          />
                        </Grid>
                        <Grid item xs={6}>
                          <ListItemText
                            primary={current_product?.product.product_code}
                            secondary={"Code"}
                          />
                        </Grid>
                        <Grid item xs={6}>
                          <ListItemText
                            primary={`${
                              current_product?.product.description
                                ? current_product?.product.description
                                : ""
                            }`}
                            secondary={"Description"}
                          />
                        </Grid>
                        <Grid item xs={6}>
                          <ListItemText primary={"N/A"} secondary={"Created"} />
                        </Grid>
                        <Grid item xs={6}>
                          <ListItemText
                            primary={"N/A"}
                            secondary={"Last edited"}
                          />
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                </Stack>
              </Grid>
              <Grid item xs={12} sm={12} md={8} lg={8} xl={8}>
                {product_store_products.isLoading && (
                  <Typography>Loading ...</Typography>
                )}
                {product_store_products.isSuccess && (
                  <List dense>
                    {product_store_products.data.map((store_product) => {
                      return (
                        <ListItem key={store_product.id}>
                          <ProductBatch
                            store_product={store_product}
                            store={store}
                          />
                        </ListItem>
                      );
                    })}
                  </List>
                )}

                <Divider />
                <ProductProcessing />
              </Grid>
            </Grid>
          </Stack>
        )}
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <CreateProduct goBack={handleGoHome} />
      </CustomTabPanel>
    </Stack>
  );
};

function ProductProcessing() {
  const initialValues = {
    process_name: "",
    requirements: [""],
    procedure: [""],
    fuel_approximate: "",
    output_unit: "",
    tolerance: "",
    expiry_date: "",
    mimimum_selling_price: "",
    maximum_seling_price: "",
    process_manager: "",
  };
  return (
    <Stack>
      <Box display={"flex"}>
        <Typography>Processing </Typography>
      </Box>
    </Stack>
  );
}

function ProductBatch({ store_product, store }) {
  const { current_user } = useSelector((state) => state.commons);
  const theme = useTheme();
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [assignLocation, setAssignLocation] = useState(false);
  const [value, setValue] = useState(0);
  const [editPricing, setEditPricing] = useState(false);

  const [updateProduct, product_update_response] = useUpdateProductMutation();
  const [updateProductBatch, product_batch_update_response] =
    useUpdateProductBatchMutation();

  const handleActivation = () => {
    if (store_product.active) {
      updateProduct({
        id: store_product.id,
        body: { active: false },
      })
        .unwrap()
        .then(
          () =>
            dispatch(
              updateMessage({
                severity: "success",
                message: "Batch update success",
              })
            ),
          () =>
            dispatch(
              updateMessage({
                severity: "error",
                message: "Batch update failed",
              })
            )
        );
    } else {
      updateProduct({
        id: store_product.id,
        body: { active: true },
      })
        .unwrap()
        .then(
          () =>
            dispatch(
              updateMessage({
                severity: "success",
                message: "Batch update success",
              })
            ),
          () =>
            dispatch(
              updateMessage({
                severity: "error",
                message: "Batch update failed",
              })
            )
        );
    }
  };

  const handleBatchActivation = () => {
    let data = null;
    if (store_product.batch.active) {
      data = {
        id: store_product.batch.id,
        body: { active: false },
      };
    } else {
      data = {
        id: store_product.batch.id,
        body: { active: true },
      };
    }
    updateProductBatch(data)
      .unwrap()
      .then(
        () =>
          dispatch(
            updateMessage({
              severity: "success",
              message: "Batch update success",
            })
          ),
        () =>
          dispatch(
            updateMessage({
              severity: "error",
              message: "Batch update failed",
            })
          )
      );
  };

  const submitNewPrices = (values, helpers) => {
    console.log(values);

    helpers.resetForm();
    setEditPricing(false);
  };
  return (
    <Stack
      width={"100%"}
      rowGap={1}
      border={open && `1px solid ${theme.palette.primary.main}`}
      borderRadius={theme.shape.borderRadius}
      p={1}
    >
      <ListItemButton
        onClick={() => setOpen(!open)}
        style={{
          backgroundColor: theme.palette.warning.light,
          borderRadius: theme.shape.borderRadius,
        }}
      >
        <Grid container spacing={1}>
          <Grid item xs={3} display={"flex"} alignItems={"center"}>
            <Typography variant="body2">
              Batch {store_product.batch.id}
            </Typography>
          </Grid>
          <Grid item xs={3} display={"flex"} alignItems={"center"}>
            <Typography variant="body2">
              Exp{" "}
              {dayjs(store_product.batch.expiry_date, "YYYY-MM-DD").format(
                "DD MMM YYYY"
              )}
            </Typography>
          </Grid>
          <Grid item xs={3} display={"flex"} alignItems={"center"}>
            <Typography variant="body2">
              {" "}
              Qty {store_product.batch.quantity}
            </Typography>
          </Grid>
          {!open && (
            <Grid item xs={3}>
              {store_product?.active ? (
                <Chip size="small" label={"Active"} color="success" />
              ) : (
                <Chip size="small" label={"Inactive"} color="primary" />
              )}
            </Grid>
          )}
        </Grid>
      </ListItemButton>
      <Collapse in={open}>
        <Stack>
          <Box display={"flex"} justifyContent={"flex-end"} columnGap={1}>
            {store_product?.active ? (
              <Stack display={"flex"} alignItems={"start"}>
                <LoadingButton
                  size="small"
                  disabled={!store_product?.batch.active}
                  color="error"
                  onClick={handleActivation}
                  loading={product_update_response.isLoading}
                >
                  Deactivate
                </LoadingButton>
              </Stack>
            ) : (
              <Stack display={"flex"} alignItems={"start"}>
                <LoadingButton
                  size="small"
                  onClick={handleActivation}
                  disabled={!store_product?.batch.active}
                  loading={product_update_response.isLoading}
                >
                  Activate
                </LoadingButton>
              </Stack>
            )}
            {current_user.is_superuser && store.is_admin_store && (
              <Stack display={"flex"} alignItems={"start"}>
                {store_product?.batch_active ? (
                  <LoadingButton
                    size="small"
                    color="error"
                    onClick={handleBatchActivation}
                    loading={product_batch_update_response.isLoading}
                  >
                    Deactivate batch
                  </LoadingButton>
                ) : (
                  <LoadingButton
                    size="small"
                    onClick={handleBatchActivation}
                    loading={product_batch_update_response.isLoading}
                  >
                    Activate batch
                  </LoadingButton>
                )}
              </Stack>
            )}
          </Box>
          <Tabs
            style={{ padding: 0, margin: 0 }}
            value={value}
            onChange={(event, newValue) => {
              setValue(newValue);
            }}
          >
            <Tab
              label="Pricing"
              icon={<MonetizationOn fontSize="small" />}
              {...a11yProps(0)}
            />
            <Tab
              label="Location"
              icon={<LocationOn fontSize="small" />}
              {...a11yProps(1)}
            />
            <Tab
              label="Stock"
              icon={<Battery30 fontSize="small" />}
              {...a11yProps(2)}
            />
            <Tab
              label="Requests"
              icon={<MarkEmailUnread fontSize="small" />}
              {...a11yProps(3)}
            />
            <Tab
              label="Stats"
              icon={<ShowChart fontSize="small" />}
              {...a11yProps(4)}
            />
            <Tab
              label="Logs"
              icon={<Notes fontSize="small" />}
              {...a11yProps(5)}
            />
          </Tabs>
          <Divider />
          <CustomTabPanel value={value} index={0}>
            {store.is_admin_store ? (
              <Grid container>
                <Grid item xs={3}>
                  <ListItemText
                    primary={store_product.buying_price}
                    secondary="Buying price"
                  />
                </Grid>
                {!editPricing ? (
                  <>
                    <Grid item xs={3}>
                      <ListItemText
                        primary={store_product.maximum_selling_price}
                        secondary="Max price"
                      />
                    </Grid>
                    <Grid item xs={3}>
                      <ListItemText
                        primary={store_product.minimum_selling_price}
                        secondary="Min price"
                      />
                    </Grid>
                    <Grid
                      item
                      xs={3}
                      display={"flex"}
                      justifyContent={"center"}
                      alignItems={"center"}
                    >
                      <Button
                        variant="text"
                        onClick={() => setEditPricing(true)}
                      >
                        Edit
                      </Button>
                    </Grid>
                  </>
                ) : (
                  <Formik
                    initialValues={{
                      minimum_selling_price: "",
                      maximum_selling_price: "",
                    }}
                    validationSchema={Yup.object({
                      minimum_selling_price: Yup.string().required("required"),
                      maximum_selling_price: Yup.string().required("required"),
                    })}
                    onSubmit={submitNewPrices}
                  >
                    <Form>
                      <Stack rowGap={1}>
                        <Typography fontWeight={"bold"} color={"textSecondary"}>
                          Selling
                        </Typography>
                        <Divider />
                        <Grid container spacing={0.5}>
                          <Grid item xs={4}>
                            <Field name="minimum_selling_price">
                              {({ field, meta }) => {
                                return (
                                  <TextField
                                    label="Minimum price"
                                    type="number"
                                    {...field}
                                    error={meta.touched && meta.error}
                                  />
                                );
                              }}
                            </Field>
                          </Grid>
                          <Grid item xs={4}>
                            <Field name="maximum_selling_price">
                              {({ field, meta }) => {
                                return (
                                  <TextField
                                    label="Maximum price"
                                    type="number"
                                    {...field}
                                    error={meta.touched && meta.error}
                                  />
                                );
                              }}
                            </Field>
                          </Grid>
                          <Grid
                            item
                            xs={4}
                            display={"flex"}
                            justifyContent={"center"}
                            alignItems={"center"}
                            columnGap={1}
                          >
                            <LoadingButton
                              variant="contained"
                              size="small"
                              type="submit"
                            >
                              Update
                            </LoadingButton>
                            <Button
                              variant="text"
                              color="error"
                              onClick={() => setEditPricing(false)}
                            >
                              Cancel
                            </Button>
                          </Grid>
                        </Grid>
                      </Stack>
                    </Form>
                  </Formik>
                )}
              </Grid>
            ) : (
              <Stack rowGap={1}>
                <ListItemText
                  primary={store_product.maximum_selling_price}
                  secondary="Price"
                />
              </Stack>
            )}
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <CardContent style={{ rowGap: 1 }}>
              <Box display={"flex"} my={1}>
                {!assignLocation && (
                  <Button
                    onClick={() => setAssignLocation(true)}
                    startIcon={<Add />}
                  >
                    Location
                  </Button>
                )}
              </Box>

              <Collapse in={assignLocation}>
                <AssignLocation
                  store_product={store_product}
                  store_id={store.id}
                />
              </Collapse>
            </CardContent>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={2}>
            <Stocks store_product={store_product} store_id={store.id} />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={3}></CustomTabPanel>
          <CustomTabPanel value={value} index={4}></CustomTabPanel>
          <CustomTabPanel value={value} index={5}>
            <Logs store_product={store_product} />
          </CustomTabPanel>
        </Stack>
      </Collapse>
    </Stack>
  );
}
const Items = ({ values }) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const { rtk_params } = useSelector((state) => state.commons);
  const [value, setValue] = useState(0);
  const [assignLocation, setAssignLocation] = useState(false);
  const { store } = values;
  const [current_item_id, setCurrentItemId] = useState(null);
  const [stockButtonsValue, setStockButtonsValue] = useState(1);
  const [anchorEl, setAnchorEl] = useState(null);
  const { isLoading, isSuccess, data, error, isError, refetch } =
    useGetStoreItemsQuery(store.id, rtk_params);
  const handleItemClick = (item_id) => {
    setCurrentItemId(item_id);
    setValue(1);
  };

  const similarItems = [];

  const [updateItem, item_update_response] = useUpdateStoreItemMutation();

  const [edit, setEdit] = useState(false);
  const handleEditClick = () => {
    setEdit(!edit);
  };
  const handleActivation = () => {
    if (current_product.active) {
      updateItem({
        id: current_product_id,
        body: { active: false },
      });
    } else {
      updateItem({
        id: current_product_id,
        body: { active: true },
      });
    }
  };

  const store_item = isSuccess
    ? data.find((item) => item.id === current_item_id)
    : null;

  const handleCreateItem = () => {
    setValue(2);
  };

  return (
    <Stack rowGap={1} mt={1}>
      <Popover
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        anchorEl={anchorEl}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Stack p={2} rowGap={2}>
          <Button endIcon={<ArrowDropDown />}>Sort by </Button>
          <Button>Import Items</Button>
          <Button>Export Items</Button>
        </Stack>
      </Popover>
      <Box
        display="flex"
        justifyContent={value == 0 ? "end" : "space-between"}
        px={1}
        alignItems={"center"}
      >
        <IconButton
          size="small"
          style={{ display: value == 0 && "none" }}
          onClick={() => setValue(0)}
        >
          <ArrowBack color="primary" />
        </IconButton>
        {store.is_admin_store && (
          <Box display="flex" columnGap={2} alignItems={"center"}>
            <Button variant="contained" size="small" onClick={handleCreateItem}>
              Manage Items
            </Button>
            <IconButton size="small" onClick={(e) => setAnchorEl(e.target)}>
              <MoreHoriz />
            </IconButton>
          </Box>
        )}
      </Box>
      <Divider />
      <CustomTabPanel value={value} index={0}>
        {isSuccess && (
          <Grid
            container
            spacing={1}
            columns={{ xs: 6, sm: 6, md: 9, lg: 12, xl: 12 }}
          >
            {data.map((store_item) => (
              <Grid item xs={3} key={store_item.id}>
                <CardActionArea
                  onClick={() => handleItemClick(store_item.id)}
                  style={{ height: "100%" }}
                >
                  <Card
                    style={{
                      height: "100%",
                    }}
                  >
                    <CardMedia
                      component={"img"}
                      alt={"item_image"}
                      src={store_item.item_image}
                      height={200}
                    />
                    <CardContent>
                      {Boolean(store_item.item_name) && (
                        <Typography variant="body1">
                          {store_item.item_name}
                        </Typography>
                      )}
                      {Boolean(store_item.item_code) && (
                        <Typography variant="body2">
                          {`Code : ${store_item.item_code}`}
                        </Typography>
                      )}
                      {Boolean(store_item.description) && (
                        <Typography variant="body2">
                          {store_item.description}
                        </Typography>
                      )}
                    </CardContent>
                  </Card>
                </CardActionArea>
              </Grid>
            ))}
          </Grid>
        )}
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        {store_item !== null && (
          <Stack rowGap={1}>
            <Typography variant="h6">{store_item?.item_name}</Typography>
            <Divider />
            <Grid container spacing={1}>
              <Grid item col xs={12} sm={12} md={4} lg={4} xl={4}>
                <Stack rowGap={1}>
                  <Box display={"flex"} justifyContent={"center"} mx={"auto"}>
                    <img
                      src={store_item?.item_image}
                      alt={store_item?.item_name}
                      width={"80%"}
                      style={{ borderRadius: 10 }}
                    />
                  </Box>
                  <Card
                    style={{
                      width: "100%",
                      height: "fit-content",
                      backgroundColor: "inherit",
                    }}
                    elevation={5}
                  >
                    <CardHeader
                      subheader={
                        <Box
                          display={"flex"}
                          alignItems={"center"}
                          justifyContent={"space-between"}
                        >
                          Item Details
                          <LoadingButton
                            size="small"
                            variant="contained"
                            onClick={handleEditClick}
                            color={edit ? "warning" : "primary"}
                          >
                            {edit ? "Save" : "Edit"}
                          </LoadingButton>
                        </Box>
                      }
                    />
                    <Divider />
                    <Divider />
                    <CardContent>
                      <Grid container spacing={1}>
                        <Grid item xs={6}>
                          <ListItemText
                            primary={store_item?.item_name}
                            secondary={"Name"}
                          />
                        </Grid>
                        <Grid item xs={6}>
                          <ListItemText
                            primary={store_item?.item_code}
                            secondary={"Code"}
                          />
                        </Grid>
                        <Grid item xs={6}>
                          <ListItemText
                            primary={`Ksh. ${store_item?.current_price}`}
                            secondary={"Current value"}
                          />
                        </Grid>
                        <Grid item xs={6}>
                          <ListItemText primary={"N/A"} secondary={"Created"} />
                        </Grid>
                        <Grid item xs={6}>
                          <ListItemText
                            primary={"N/A"}
                            secondary={"Last edited"}
                          />
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                </Stack>
              </Grid>
              <Grid item xs={12} sm={12} md={8} lg={8} xl={8}>
                {similarItems.isLoading && (
                  <Typography variant="body2">Loading ...</Typography>
                )}
                {similarItems.isSuccess && (
                  <List dense>
                    {similarItems.data.map((store_product) => {
                      return (
                        <ListItem key={store_product.id}>
                          <ProductBatch
                            store_product={store_product}
                            store={store}
                          />
                        </ListItem>
                      );
                    })}
                  </List>
                )}
                {similarItems.isError && (
                  <Typography variant="body2">Error loading</Typography>
                )}
              </Grid>
            </Grid>
          </Stack>
        )}
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <CreateItem />
      </CustomTabPanel>
    </Stack>
  );
};
const Logs = ({ store_product }) => {
  const cols = [
    {
      field: "date",
      headerName: "Date",
      flex: 1,
      valueFormatter: (value) =>
        dayjs(value, "YYYY-MM-DD").format("DD MMM YYYY"),
    },
    {
      field: "time",
      headerName: "Time",
      flex: 2,
      valueFormatter: (value) => value.split(".").slice(0, 1).join(),
    },
    { field: "description", headerName: "Action", flex: 2 },
    { field: "quantity", headerName: "Quantity", flex: 1 },
  ];
  const { isLoading, isSuccess, isError, data, error } =
    useGetStoreProductLogsQuery(store_product.id);

  return (
    <DataGrid
      disableColumnFilter
      disableColumnSorting
      disableColumnMenu
      hideFooter
      loading={isLoading}
      rows={data}
      columns={cols}
      slotProps={{
        loadingOverlay: {
          variant: "skeleton",
          noRowsVariant: "skeleton",
        },
      }}
    />
  );
};
const ItemLogs = ({ store_item }) => {
  const cols = [
    {
      field: "date",
      headerName: "Date",
      flex: 1,
      // valueFormatter: (value) =>
      //   dayjs(value, "YYYY-MM-DD").format("DD MMM YYYY"),
    },
    {
      field: "time",
      headerName: "Time",
      flex: 2,
      valueFormatter: (value) => value?.split(".").slice(0, 1).join(),
    },
    { field: "description", headerName: "Action", flex: 2 },
    { field: "quantity", headerName: "Quantity", flex: 1 },
  ];
  const { isLoading, isSuccess, isError, data, error } =
    useGetStoreItemLogsQuery(store_item.id, {
      refetchOnFocus: true,
      pollingInterval: 30000,
      skipPollingIfUnfocused: true,
    });

  return (
    <DataGrid
      disableColumnFilter
      disableColumnSorting
      disableColumnMenu
      hideFooter
      loading={isLoading}
      rows={data}
      columns={cols}
      slotProps={{
        loadingOverlay: {
          variant: "skeleton",
          noRowsVariant: "skeleton",
        },
      }}
    />
  );
};
const AssignLocation = ({ store_product, store_id }) => {
  const [updateProduct, product_update_response] = useUpdateProductMutation();
  const [step, setStep] = useState(0);
  const [section, setSection] = useState(null);
  const [stack, setStack] = useState(null);
  const [shelf, setShelf] = useState(null);
  const [cell, setCell] = useState(null);

  const section_req = useGetStoreSectionsQuery(store_id, {
    pollingInterval: 20000,
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });

  const stack_req = useGetStoreStacksQuery(store_id, {
    pollingInterval: 20000,
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });

  const shelf_req = useGetStoreShelvesQuery(store_id, {
    pollingInterval: 20000,
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });

  const cell_req = useGetStoreLocationsQuery(store_id, {
    pollingInterval: 20000,
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });

  const clean_stacks =
    section && stack_req.isSuccess
      ? stack_req.data.filter(
          (stack_item) => stack_item.section.id == section.id
        )
      : [];

  const clean_shelves =
    stack && shelf_req.isSuccess
      ? shelf_req.data.filter((shelf_item) => shelf_item.stack.id == stack.id)
      : [];

  const clean_cells =
    shelf && cell_req.isSuccess
      ? cell_req.data.filter((cell_item) => cell_item.shelf.id == shelf.id)
      : [];

  const onCancelClick = () => {
    setSection(null);
    setStack(null);
    setShelf(null);
    setCell(null);
    setStep(0);
  };

  const assignLocation = () => {
    updateProduct({
      id: store_product.id,
      body: { location: cell?.id },
    });
  };
  return (
    <Stack rowGap={1} my={1}>
      <Box display={"flex"} columnGap={2}>
        {section && <Chip size="small" label={section.section_title} />}
        {stack && <ArrowRight />}
        {stack && <Chip size="small" label={stack.stack_title} />}
        {shelf && <ArrowRight />}
        {shelf && <Chip size="small" label={shelf.shelf_title} />}
        {cell && <ArrowRight />}
        {cell && <Chip size="small" label={cell.cell} />}
      </Box>
      <CustomTabPanel value={step} index={0}>
        <Typography variant="body2" color={"textSecondary"}>
          Section
        </Typography>
        {section_req.isLoading && <Typography> Loading ...</Typography>}
        <Grid container spacing={1}>
          {section_req.isSuccess && Boolean(section_req.data.length) ? (
            section_req.data.map((section) => (
              <Grid item xs={4} key={section.id}>
                <ListItemButton
                  onClick={() => {
                    setSection(section);
                    setStep(1);
                  }}
                >
                  <ListItemIcon>
                    <ViewQuilt />
                  </ListItemIcon>
                  <ListItemText primary={section.section_title} />
                </ListItemButton>
              </Grid>
            ))
          ) : (
            <Grid item>
              <Box display={"flex"} justifyContent={"center"} py={2}>
                <Typography>No sections available</Typography>
              </Box>
            </Grid>
          )}
        </Grid>
      </CustomTabPanel>

      <CustomTabPanel value={step} index={1}>
        <Typography variant="body2" color={"textSecondary"}>
          Stack
        </Typography>
        {stack_req.isLoading && <Typography> Loading ...</Typography>}
        <Grid container spacing={1}>
          {stack_req.isSuccess && Boolean(stack_req.data.length) ? (
            clean_stacks.map((stack) => (
              <Grid item xs={4} key={stack.id}>
                <ListItemButton
                  onClick={() => {
                    setStack(stack);
                    setStep(step + 1);
                  }}
                >
                  <ListItemIcon>
                    <ViewColumn />
                  </ListItemIcon>
                  <ListItemText primary={stack.stack_title} />
                </ListItemButton>
              </Grid>
            ))
          ) : (
            <Grid item>
              <Box display={"flex"} justifyContent={"center"} py={2}>
                <Typography>No shelves available</Typography>
              </Box>
            </Grid>
          )}
        </Grid>
      </CustomTabPanel>
      <CustomTabPanel value={step} index={2}>
        <Typography variant="body2" color={"textSecondary"}>
          Shelf
        </Typography>
        {shelf_req.isLoading && <Typography> Loading ...</Typography>}
        <Grid container spacing={1}>
          {shelf_req.isSuccess && Boolean(shelf_req.data.length) ? (
            clean_shelves.map((shelf) => (
              <Grid item xs={4} key={shelf.id}>
                <ListItemButton
                  onClick={() => {
                    setShelf(shelf);
                    setStep(step + 1);
                  }}
                >
                  <ListItemIcon>
                    <ViewDay />
                  </ListItemIcon>
                  <ListItemText primary={shelf.shelf_title} />
                </ListItemButton>
              </Grid>
            ))
          ) : (
            <Grid item>
              <Box display={"flex"} justifyContent={"center"} py={2}>
                <Typography>No shelves available</Typography>
              </Box>
            </Grid>
          )}
        </Grid>
      </CustomTabPanel>
      <CustomTabPanel value={step} index={3}>
        <Typography variant="body2" color={"textSecondary"}>
          Cells
        </Typography>
        {cell_req.isLoading && <Typography> Loading ...</Typography>}
        <Grid container spacing={1}>
          {cell_req.isSuccess && Boolean(cell_req.data.length) ? (
            clean_cells.map((cell) => (
              <Grid item xs={4} key={cell.id}>
                <ListItemButton
                  onClick={() => {
                    setCell(cell);
                  }}
                >
                  <ListItemIcon>
                    <ViewCompact />
                  </ListItemIcon>
                  <ListItemText primary={cell.cell} />
                </ListItemButton>
              </Grid>
            ))
          ) : (
            <Grid item>
              <Box display={"flex"} justifyContent={"center"} py={2}>
                <Typography>No cells available</Typography>
              </Box>
            </Grid>
          )}
        </Grid>
        <Box display={"flex"} justifyContent={"space-between"} px={3}>
          <Button onClick={onCancelClick} variant="contained" color="error">
            Cancel
          </Button>
          <LoadingButton
            loading={product_update_response.isLoading}
            disabled={!Boolean(cell)}
            onClick={assignLocation}
            variant="contained"
          >
            Assign location
          </LoadingButton>
        </Box>
      </CustomTabPanel>
      <Divider />
    </Stack>
  );
};
const Stocks = ({ store_product }) => {
  const [updateProduct, product_update_response] = useUpdateProductMutation();
  const [value, setValue] = useState(0);
  const [error, setError] = useState(null);
  const onSubmit = (values, helpers) => {
    updateProduct({
      id: store_product.id,
      body: values,
    })
      .unwrap()
      .then(
        () => {
          helpers.resetForm();
          alert("Restock success");
        },
        () => {
          alert("Bad request");
        }
      )
      .catch((error) => {
        alert("Network error");
        console.error(error);
      });
  };

  return (
    <Stack rowGap={1} pt={1}>
      <Typography variant="body1" fontWeight={"bold"} color={"primary"}>
        In stock : {store_product?.stock} {store_product.batch.units}
      </Typography>
      <Box display={"flex"} justifyContent={"start"}>
        <Tabs
          style={{ padding: 0, margin: 0 }}
          value={value}
          onChange={(event, newValue) => {
            setValue(newValue);
          }}
        >
          <Tab label="Restock" {...a11yProps(0)} />
          <Tab label="Reconcile" {...a11yProps(1)} />
        </Tabs>
      </Box>
      <Divider />
      <CustomTabPanel value={value} index={0}>
        <Formik
          initialValues={{
            quantity: "",
          }}
          onSubmit={onSubmit}
          validationSchema={Yup.object({
            quantity: Yup.string().required("* required"),
          })}
        >
          <Form>
            <Box display={"flex"} columnGap={2} alignItems={"center"}>
              <Field name="quantity">
                {({ field, meta }) => {
                  return (
                    <TextField
                      type="number"
                      style={{ width: "10em" }}
                      label="Quantity"
                      {...field}
                      helperText={meta.touched && meta.error}
                    />
                  );
                }}
              </Field>
              <LoadingButton
                type="submit"
                size="small"
                variant="contained"
                loading={product_update_response.isLoading}
              >
                Update
              </LoadingButton>
            </Box>
          </Form>
        </Formik>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Formik
          initialValues={{
            reconcilements: [{ reason: "", quantity: "" }],
          }}
          onSubmit={(values, helpers) => {
            let total = 0;
            const { reconcilements } = values;
            const filtered = reconcilements.filter((rec) => rec.quantity != 0);
            filtered.forEach((ele) => (total += Number(ele.quantity)));
            if (total == 0) {
              setError("Total quantity is 0");
            } else {
              setError(null);
              updateProduct({
                id: store_product.id,
                body: { reconcilements: filtered },
              })
                .unwrap()
                .then(
                  () => {
                    helpers.resetForm();
                    alert("Reconciliation success");
                  },
                  () => {
                    alert("Bad request");
                  }
                )
                .catch((error) => {
                  alert("Network error");
                  console.error(error);
                });
            }
          }}
          validationSchema={Yup.object({
            reconcilements: Yup.array(),
          })}
        >
          <Form>
            <Stack rowGap={1}>
              <Typography variant="body2" color="textSecondary">
                Positive values for gains while negative values for losses
              </Typography>
              <FieldArray name="reconcilements">
                {(props) => {
                  const { push, remove, form } = props;
                  const { reconcilements } = form.values;

                  return (
                    <Stack rowGap={1}>
                      {reconcilements.map((rec, index) => {
                        return (
                          <Grid container spacing={1} key={index}>
                            <Grid item xs={6}>
                              <Field name={`reconcilements[${index}].reason`}>
                                {({ field }) => (
                                  <TextField
                                    fullWidth
                                    label="Reason"
                                    {...field}
                                  />
                                )}
                              </Field>
                            </Grid>

                            <Grid item xs={4}>
                              <Field name={`reconcilements[${index}].quantity`}>
                                {({ field }) => (
                                  <TextField
                                    fullWidth
                                    label="Quantity"
                                    {...field}
                                  />
                                )}
                              </Field>
                            </Grid>

                            {index > 0 && (
                              <Grid
                                item
                                xs={1}
                                display={"flex"}
                                justifyContent={"center"}
                                alignItems={"center"}
                              >
                                <IconButton
                                  color="error"
                                  size="small"
                                  onClick={() => remove(index)}
                                >
                                  <RemoveCircle fontSize="small" />
                                </IconButton>
                              </Grid>
                            )}
                            <Grid
                              item
                              xs={1}
                              display={"flex"}
                              justifyContent={"center"}
                              alignItems={"center"}
                            >
                              <IconButton
                                size="small"
                                color="primary"
                                onClick={() =>
                                  push({ reason: "", quantity: 0 })
                                }
                              >
                                <AddCircle fontSize="small" />
                              </IconButton>
                            </Grid>
                          </Grid>
                        );
                      })}
                    </Stack>
                  );
                }}
              </FieldArray>
              {Boolean(error) && (
                <Typography variant="body2" color={"error"}>
                  {error}
                </Typography>
              )}
              <Box display={"flex"} justifyContent={"center"}>
                <LoadingButton
                  type="submit"
                  size="small"
                  variant="contained"
                  loading={product_update_response.isLoading}
                >
                  Submit
                </LoadingButton>
              </Box>
            </Stack>
          </Form>
        </Formik>
      </CustomTabPanel>
    </Stack>
  );
};
const ItemStocks = ({ store_item }) => {
  const [updateItem, item_update_response] = useUpdateStoreItemMutation();
  const [value, setValue] = useState(0);
  const [error, setError] = useState(null);
  const onSubmit = (values, helpers) => {
    updateItem({
      id: store_item.id,
      body: values,
    })
      .unwrap()
      .then(
        () => {
          helpers.resetForm();
          alert("Restock success");
        },
        () => {
          alert("Bad request");
        }
      )
      .catch((error) => {
        alert("Network error");
        console.error(error);
      });
  };

  return (
    <Stack rowGap={1}>
      <Typography variant="body1" fontWeight={"bold"} color={"textSecondary"}>
        Current stock : {store_item?.stock}
      </Typography>
      <Box display={"flex"} justifyContent={"start"}>
        <Tabs
          style={{ padding: 0, margin: 0 }}
          value={value}
          onChange={(event, newValue) => {
            setValue(newValue);
          }}
        >
          <Tab label="Restock" {...a11yProps(0)} />
          <Tab label="Reconcile" {...a11yProps(1)} />
        </Tabs>
      </Box>
      <Divider />
      <CustomTabPanel value={value} index={0}>
        <Formik
          initialValues={{
            quantity: "",
          }}
          onSubmit={onSubmit}
          validationSchema={Yup.object({
            quantity: Yup.string().required("* required"),
          })}
        >
          <Form>
            <Box display={"flex"} columnGap={2} alignItems={"center"}>
              <Field name="quantity">
                {({ field, meta }) => {
                  return (
                    <TextField
                      type="number"
                      style={{ width: "10em" }}
                      label="Quantity"
                      {...field}
                      helperText={meta.touched && meta.error}
                    />
                  );
                }}
              </Field>
              <LoadingButton
                type="submit"
                size="small"
                variant="contained"
                loading={item_update_response.isLoading}
              >
                Update
              </LoadingButton>
            </Box>
          </Form>
        </Formik>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Formik
          initialValues={{
            reconcilements: [{ reason: "", quantity: "" }],
          }}
          onSubmit={(values, helpers) => {
            let total = 0;
            const { reconcilements } = values;
            const filtered = reconcilements.filter((rec) => rec.quantity != 0);
            filtered.forEach((ele) => (total += Number(ele.quantity)));
            if (total == 0) {
              setError("Total quantity is 0");
            } else {
              setError(null);
              updateItem({
                id: store_item.id,
                body: { reconcilements: filtered },
              })
                .unwrap()
                .then(
                  () => {
                    helpers.resetForm();
                    alert("Reconciliation success");
                  },
                  () => {
                    alert("Bad request");
                  }
                )
                .catch((error) => {
                  alert("Network error");
                  console.error(error);
                });
            }
          }}
          validationSchema={Yup.object({
            reconcilements: Yup.array(),
          })}
        >
          <Form>
            <Stack rowGap={1}>
              <Typography variant="body2" color="textSecondary">
                Positive values for gains while negative values for losses
              </Typography>
              <FieldArray name="reconcilements">
                {(props) => {
                  const { push, remove, form } = props;
                  const { reconcilements } = form.values;

                  return (
                    <Stack rowGap={1}>
                      {reconcilements.map((rec, index) => {
                        return (
                          <Grid container spacing={1} key={index}>
                            <Grid item xs={6}>
                              <Field name={`reconcilements[${index}].reason`}>
                                {({ field }) => (
                                  <TextField
                                    fullWidth
                                    label="Reason"
                                    {...field}
                                  />
                                )}
                              </Field>
                            </Grid>

                            <Grid item xs={4}>
                              <Field name={`reconcilements[${index}].quantity`}>
                                {({ field }) => (
                                  <TextField
                                    fullWidth
                                    label="Quantity"
                                    {...field}
                                  />
                                )}
                              </Field>
                            </Grid>

                            {index > 0 && (
                              <Grid
                                item
                                xs={1}
                                display={"flex"}
                                justifyContent={"center"}
                                alignItems={"center"}
                              >
                                <IconButton
                                  color="error"
                                  size="small"
                                  onClick={() => remove(index)}
                                >
                                  <RemoveCircle fontSize="small" />
                                </IconButton>
                              </Grid>
                            )}
                            <Grid
                              item
                              xs={1}
                              display={"flex"}
                              justifyContent={"center"}
                              alignItems={"center"}
                            >
                              <IconButton
                                size="small"
                                color="primary"
                                onClick={() =>
                                  push({ reason: "", quantity: 0 })
                                }
                              >
                                <AddCircle fontSize="small" />
                              </IconButton>
                            </Grid>
                          </Grid>
                        );
                      })}
                    </Stack>
                  );
                }}
              </FieldArray>
              {Boolean(error) && (
                <Typography variant="body2" color={"error"}>
                  {error}
                </Typography>
              )}
              <Box display={"flex"} justifyContent={"center"}>
                <LoadingButton
                  type="submit"
                  size="small"
                  variant="contained"
                  loading={item_update_response.isLoading}
                >
                  Submit
                </LoadingButton>
              </Box>
            </Stack>
          </Form>
        </Formik>
      </CustomTabPanel>
    </Stack>
  );
};
export default StoreView;

export function CreateProduct({ goBack }) {
  const dispatch = useDispatch();
  const { data, isLoading, isSuccess, isError, error } =
    useGetProductCategoriesQuery(undefined, {
      refetchOnFocus: true,
      refetchOnMountOrArgChange: true,
    });
  const [
    addProduct,
    { isLoading: loading, isSuccess: success, isError: err, status },
  ] = useAddProductMutation();

  const [product_image, setProductImage] = useState(null);
  const [units, setUnits] = useState(null);
  const [category, setCategory] = useState(null);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [expiry_date, setExpiryDate] = useState(null);
  const vendor = useGetVendorsQuery();

  const initialValues = {
    product_name: "",
    minimum_selling_price: "",
    maximum_selling_price: "",
    processing_price: 0,
    product_bp: "",
    description: "",
    quantity: 0,
  };

  const validationSchema = Yup.object({
    product_name: Yup.string().required("* required"),
    minimum_selling_price: Yup.string().required("* required"),
    maximum_selling_price: Yup.string().required("* required"),
    product_bp: Yup.string().required("* required"),
  });

  const onSubmit = (values, helper) => {
    const basic = {
      product_name: values.product_name,
      product_code: "CODE",
      description: values.description,
    };

    const batch = {
      minimum_selling_price: values.minimum_selling_price,
      maximum_selling_price: values.maximum_selling_price,
      buying_price: values.product_bp,
      processing_price: values.processing_price,
      quantity: values.quantity,
    };

    if (product_image) {
      basic["product_image"] = product_image;
    }
    if (units) {
      batch["units"] = units;
    }
    if (category) {
      basic["category_id"] = category.id;
    }
    if (selectedVendor) {
      batch["vendor_id"] = selectedVendor.id;
    }
    if (expiry_date) {
      batch["expiry_date"] = expiry_date;
    }

    const vals = {
      ...basic,
      ...batch,
    };

    addProduct(vals)
      .unwrap()
      .then(
        () => {
          dispatch(
            updateMessage({
              severity: "success",
              message: "Item creation success",
            })
          );
          helper.resetForm();
        },
        () =>
          dispatch(
            updateMessage({
              severity: "error",
              message: "Item creation failed",
            })
          )
      )
      .catch((error) =>
        dispatch(updateMessage({ severity: "error", message: "Network error" }))
      );
  };

  if (isSuccess) {
    return (
      <Slide in={true} direction="left">
        <Stack rowGap={2} p={2}>
          <Box>
            <Typography
              variant="body1"
              fontWeight={"bold"}
              color={"primary"}
              mx={"auto"}
            >
              Create Product
            </Typography>
          </Box>

          <Divider />
          <Box display={"flex"} justifyContent={"center"} my={2}>
            <Stack rowGap={0.5}>
              <Avatar
                style={{ width: "10em", height: "10em", borderRadius: "10%" }}
                src={
                  product_image
                    ? URL.createObjectURL(product_image)
                    : "/assets/defaults/picture.png"
                }
              />
              <Button
                variant="contained"
                component="label"
                startIcon={<CloudUpload />}
              >
                Upload Image
                <VisuallyHiddenInput
                  type="file"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    setProductImage(file);
                  }}
                />
              </Button>
            </Stack>
          </Box>
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={onSubmit}
          >
            <Form>
              <Stack rowGap={1}>
                <Field name="product_name">
                  {(props) => {
                    const { field, meta } = props;

                    return (
                      <TextField
                        {...field}
                        label="Product name"
                        helperText={meta.touched && meta.error}
                      />
                    );
                  }}
                </Field>
                <Field name="product_category">
                  {({ field }) => (
                    <Autocomplete
                      fullWidth
                      disablePortal
                      disabled={isLoading}
                      value={category}
                      options={isSuccess ? data : []}
                      getOptionKey={(option) => option.id}
                      getOptionLabel={(option) => option.category}
                      onChange={(e, v) => setCategory(v.id)}
                      renderInput={(params) => (
                        <TextField {...params} fullWidth label="Category" />
                      )}
                    />
                  )}
                </Field>

                <Grid container spacing={1}>
                  <Grid
                    item
                    xs={6}
                    display="flex"
                    flexDirection={"column"}
                    rowGap={1}
                  >
                    <Field name="product_bp">
                      {(props) => {
                        const { field, meta } = props;
                        return (
                          <TextField
                            {...field}
                            label="Buying price"
                            helperText={meta.touched && meta.error}
                          />
                        );
                      }}
                    </Field>
                    <Field name="processing_price">
                      {(props) => {
                        const { field, meta } = props;
                        return (
                          <TextField
                            {...field}
                            label="Processing price"
                            helperText={meta.touched && meta.error}
                          />
                        );
                      }}
                    </Field>
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    display="flex"
                    flexDirection={"column"}
                    rowGap={1}
                  >
                    <Field name="minimum_selling_price">
                      {(props) => {
                        const { field, meta } = props;
                        return (
                          <TextField
                            {...field}
                            label="Minimum selling price"
                            helperText={meta.touched && meta.error}
                          />
                        );
                      }}
                    </Field>
                    <Field name="maximum_selling_price">
                      {(props) => {
                        const { field, meta } = props;
                        return (
                          <TextField
                            {...field}
                            label="Maximum selling price"
                            helperText={meta.touched && meta.error}
                          />
                        );
                      }}
                    </Field>
                  </Grid>
                </Grid>
                <Grid container spacing={1}>
                  <Grid item xs={6}>
                    <TextField
                      style={{ width: "10em" }}
                      label="Measurement"
                      select
                      onChange={(e) => setUnits(e.target.value)}
                    >
                      <MenuItem value="piece">Piece</MenuItem>
                      <MenuItem value="kg">Kilogram</MenuItem>
                      <MenuItem value="gram">Gram</MenuItem>
                      <MenuItem value="meter">Meter</MenuItem>
                      <MenuItem value="bar">Bar</MenuItem>
                      <MenuItem value="dozen">Dozen</MenuItem>
                      <MenuItem value="pair">Pair</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    display={"flex"}
                    flexDirection={"column"}
                    rowGap={1}
                  >
                    <Field name="description">
                      {(props) => {
                        const { field, meta } = props;
                        return (
                          <TextField
                            {...field}
                            label="Description"
                            helperText={meta.touched && meta.error}
                          />
                        );
                      }}
                    </Field>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker
                        value={
                          expiry_date
                            ? dayjs(expiry_date, "YYYY-MM-DD")
                            : dayjs()
                        }
                        onChange={(value) =>
                          setExpiryDate(value.format("YYYY-MM-DD"))
                        }
                        format="DD MMM YYYY"
                        label="Expiry date (optional)"
                      />
                    </LocalizationProvider>
                  </Grid>
                  <Grid item xs={6}>
                    <Field name="quantity">
                      {(props) => {
                        const { field, meta } = props;
                        return (
                          <TextField
                            {...field}
                            label="Quantity"
                            helperText={meta.touched && meta.error}
                          />
                        );
                      }}
                    </Field>
                  </Grid>
                  <Grid item xs={12}>
                    <Autocomplete
                      fullWidth
                      disablePortal
                      value={selectedVendor}
                      onChange={(e, v) => setSelectedVendor(v)}
                      disabled={vendor.isLoading || vendor.isError}
                      options={vendor.isSuccess ? vendor.data : []}
                      getOptionKey={(option) => option.id}
                      getOptionLabel={(option) =>
                        `${option.first_name} ${option.last_name}`
                      }
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          fullWidth
                          label={"Prefered vendor"}
                        />
                      )}
                    />
                  </Grid>
                </Grid>
                <Box display={"flex"} justifyContent={"space-between"} px={2}>
                  <LoadingButton
                    variant="contained"
                    color="error"
                    onClick={goBack}
                  >
                    Cancel
                  </LoadingButton>
                  <LoadingButton
                    variant="contained"
                    type="submit"
                    loading={loading}
                  >
                    Create
                  </LoadingButton>
                </Box>
              </Stack>
            </Form>
          </Formik>
        </Stack>
      </Slide>
    );
  } else if (isLoading || loading) {
    return (
      <CircularProgress
        variant="indeterminate"
        size={"large"}
        color="primary"
      />
    );
  } else {
    return <Stack>Server down</Stack>;
  }
}
function CreateItem() {
  //condition
  const [good, setGood] = useState(true);
  const [measurement, setMeasurement] = useState(null);
  const [expiry_date, setExpiryDate] = useState(null);
  const [is_consumable, setIsConsumable] = useState(false);
  const dispatch = useDispatch();

  const [
    addItem,
    { isLoading: loading, isSuccess: success, isError: err, status },
  ] = useAddItemMutation();

  const [item_image, setProductImage] = useState(null);
  const vendor = useGetVendorsQuery(undefined, { refetchOnFocus: true });

  const initialValues = {
    item_name: "",
    current_price: "",
    purchase_price: "",
    description: "",
    depreciation_rate: 0,
    quantity: "",
  };

  const validationSchema = Yup.object({
    item_name: Yup.string().required("* required"),
    current_price: Yup.string().required("* required"),
    purchase_price: Yup.string().required("* required"),
  });

  const onSubmit = (values, helper) => {
    let vals = {
      basic: {
        product_name: "",
        product_category: "",
        product_image: "",
        product_code: "",
        description: "",
        bar_code: "",
      },
      batch: {},
      ...values,
      condition: good ? "Good" : "Bad",
      is_consumable,
    };
    if (item_image) {
      vals = { ...vals, item_image };
    }
    if (expiry_date) {
      vals = { ...vals, expiry_date };
    }
    if (measurement) {
      vals = { ...vals, measurement_unit: measurement };
    }
    addItem(vals)
      .unwrap()
      .then(
        () => {
          dispatch(
            updateMessage({
              severity: "success",
              message: "Item creation success",
            })
          );
          helper.resetForm();
        },
        () =>
          dispatch(
            updateMessage({
              severity: "error",
              message: "Item creation failed",
            })
          )
      )
      .catch((error) =>
        dispatch(updateMessage({ severity: "error", message: "Network error" }))
      );
  };

  return (
    <Stack rowGap={2} p={2}>
      <Typography variant="h6" color={"primary"} mx={"auto"}>
        Create Item
      </Typography>
      <Divider />
      <Box display={"flex"} justifyContent={"center"} my={2}>
        <Stack rowGap={0.5}>
          <Avatar
            style={{ width: "10em", height: "10em", borderRadius: "10%" }}
            src={
              item_image
                ? URL.createObjectURL(item_image)
                : "/assets/defaults/picture.png"
            }
          />
          <Button
            variant="contained"
            component="label"
            startIcon={<CloudUpload />}
          >
            Upload Image
            <VisuallyHiddenInput
              type="file"
              onChange={(e) => {
                const file = e.target.files[0];
                setProductImage(file);
              }}
            />
          </Button>
        </Stack>
      </Box>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        <Form>
          <Stack rowGap={1}>
            <Field name="item_name">
              {(props) => {
                const { field, meta } = props;

                return (
                  <TextField
                    {...field}
                    label="Item name"
                    helperText={meta.touched && meta.error}
                  />
                );
              }}
            </Field>
            <Typography variant="body2" color={"textSecondary"}>
              Uncheck if item is fixed asset
            </Typography>
            <FormControlLabel
              label={"Consumable"}
              control={
                <Checkbox
                  size="small"
                  checked={is_consumable}
                  onClick={() => setIsConsumable(!is_consumable)}
                />
              }
            />
            <Typography color={"textSecondary"} variant="body2">
              Condition
            </Typography>
            <RadioGroup row>
              <FormControlLabel
                label="Good"
                control={
                  <Radio
                    size="small"
                    checked={good}
                    onClick={() => setGood(true)}
                  />
                }
              />
              <FormControlLabel
                label="Bad"
                control={
                  <Radio
                    size="small"
                    checked={!good}
                    onClick={() => setGood(false)}
                  />
                }
              />
            </RadioGroup>

            <Grid container spacing={1}>
              <Grid item xs={6}>
                <Field name="purchase_price">
                  {(props) => {
                    const { field, meta } = props;
                    return (
                      <TextField
                        {...field}
                        label="Cost"
                        helperText={meta.touched && meta.error}
                      />
                    );
                  }}
                </Field>
              </Grid>
              <Grid item xs={6}>
                <Field name="current_price">
                  {(props) => {
                    const { field, meta } = props;
                    return (
                      <TextField
                        {...field}
                        label="Current price"
                        helperText={meta.touched && meta.error}
                      />
                    );
                  }}
                </Field>
              </Grid>
            </Grid>
            <Grid container spacing={1}>
              <Grid item xs={6}>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    disablePast
                    value={
                      expiry_date ? dayjs(expiry_date, "YYYY-MM-DD") : dayjs()
                    }
                    onChange={(value) =>
                      setExpiryDate(value.format("YYYY-MM-DD"))
                    }
                    format="DD MMM YYYY"
                    label="Expiry date (optional)"
                  />
                </LocalizationProvider>
              </Grid>
              <Grid item xs={6}>
                <Field name="depreciation_rate">
                  {(props) => {
                    const { field, meta } = props;
                    return (
                      <TextField
                        {...field}
                        label="Depreciation rate(pa)"
                        helperText={meta.touched && meta.error}
                      />
                    );
                  }}
                </Field>
              </Grid>
            </Grid>

            <Grid container spacing={1}>
              <Grid item xs={6}>
                <TextField
                  style={{ width: "10em" }}
                  label="Measurement"
                  select
                  onChange={(e) => setMeasurement(e.target.value)}
                >
                  <MenuItem value="piece">Piece</MenuItem>
                  <MenuItem value="kg">Kilogram</MenuItem>
                  <MenuItem value="gram">Gram</MenuItem>
                  <MenuItem value="meter">Meter</MenuItem>
                  <MenuItem value="bar">Bar</MenuItem>
                  <MenuItem value="dozen">Dozen</MenuItem>
                  <MenuItem value="pair">Pair</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={6}>
                <Field name="quantity">
                  {(props) => {
                    const { field, meta } = props;
                    return (
                      <TextField
                        {...field}
                        label="Quantity"
                        helperText={meta.touched && meta.error}
                      />
                    );
                  }}
                </Field>
              </Grid>
              <Grid item xs={12}>
                <Field name="description">
                  {(props) => {
                    const { field, meta } = props;
                    return (
                      <TextField
                        {...field}
                        fullWidth
                        label="Description"
                        helperText={meta.touched && meta.error}
                      />
                    );
                  }}
                </Field>
              </Grid>
              <Grid item xs={12}>
                <Field name="prefered_vendor">
                  {({ field }) => (
                    <Autocomplete
                      fullWidth
                      disablePortal
                      {...field}
                      disabled={vendor.isLoading || vendor.isError}
                      options={vendor.isSuccess ? vendor.data : []}
                      getOptionKey={(option) => option.id}
                      getOptionLabel={(option) =>
                        `${option.first_name} ${option.last_name}`
                      }
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          fullWidth
                          label={"Prefered vendor"}
                        />
                      )}
                    />
                  )}
                </Field>
              </Grid>
            </Grid>
            <Box width={"50%"} mx={"auto"}>
              <LoadingButton
                fullWidth
                variant="contained"
                type="submit"
                loading={loading}
              >
                Submit
              </LoadingButton>
            </Box>
          </Stack>
        </Form>
      </Formik>
    </Stack>
  );
}
