import {
  Avatar,
  Box,
  Button,
  Card,
  CardHeader,
  Chip,
  Divider,
  Grid,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Skeleton,
  Stack,
  Tab,
  Tabs,
  Typography,
  useTheme,
} from "@mui/material";
import { StyledModal } from "../components";
import { useEffect, useRef, useState } from "react";
import {
  ArrowBack,
  Cancel,
  CancelOutlined,
  CheckCircle,
  CheckCircleOutlineOutlined,
  MoreVert,
  RemoveRedEye,
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { updateOrders, updateSelectedOrder } from "../../redux/restaurant";
import { a11yProps, CustomTabPanel } from "../../globalComponents/tabset";
import { DataGrid } from "@mui/x-data-grid";
import { ChairOrder } from "../cart";
import {
  useGetSalesOrderDetailsQuery,
  useGetSalesOrderItemsQuery,
  useGetSalesOrdersQuery,
  useUpdateSalesOrderMutation,
} from "../../redux/api/datafetch";
import { openSecondaryDrawer } from "../../redux/commons";
import { RightDrawer } from "../../globalComponents/rightdrawer";
import { StyledMessageBox } from "../../globalComponents/components";
import { updatePurchaseDrawer } from "../../redux/accounts";
import { LoadingButton } from "@mui/lab";
import { getFullUrl } from "../../globalComponents/functools";
import dayjs from "dayjs";

export default function Orders() {
  const [sort, setSort] = useState("all");
  const { current_user } = useSelector((state) => state.commons);
  const theme = useTheme();
  const dispatch = useDispatch();
  const [value, setValue] = useState(0);
  const [page, setPage] = useState(0);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const cols = [
    {
      field: "date",
      headerName: "Date",
      flex: 0.5,
      valueFormatter: (value) =>
        dayjs(value, "YYYY-MM-DD").format("DD MMM YYYY"),
    },
    {
      field: "time",
      headerName: "Time",
      flex: 0.5,
      valueFormatter: (value) => value.split(".")[0],
    },
    {
      field: "order_ref",
      headerName: "Order",
      flex: 0.5,
      valueFormatter: (value) => value?.toUpperCase(),
    },
    {
      field: "section",
      headerName: "Section",
      flex: 0.5,
      valueGetter: (value, row) =>
        row.items ? row.items[0]?.chair?.station?.section?.section_name : "",
    },
    {
      field: "table",
      headerName: "Table",
      flex: 0.5,
      valueGetter: (value, row) =>
        row.items ? row.items[0]?.chair?.station?.station_title : "",
    },
    {
      field: "employee",
      headerName: "Employee",
      valueGetter: (value, row) =>
        Boolean(value) ? `${value?.first_name}  ${value?.last_name}` : "",
      flex: 1,
    },
    {
      field: "is_served",
      headerName: "Served",
      flex: 0.3,
      renderCell: ({ value }) => {
        return (
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            height={"100%"}
            width={"100%"}
          >
            {value ? (
              <CheckCircle
                fontSize="small"
                style={{ color: theme.palette.success.dark }}
              />
            ) : (
              <CancelOutlined
                fontSize="small"
                style={{
                  color: theme.palette.error.dark,
                }}
              />
            )}
          </Box>
        );
      },
    },
    {
      field: "payment_status",
      headerName: "Payment",
      flex: 0.3,
    },
  ];

  const { isSuccess, isLoading, isError, data, error } = useGetSalesOrdersQuery(
    undefined,
    {
      refetchOnFocus: true,
      skipPollingIfUnfocused: true,
      pollingInterval: 20000,
    }
  );
  console.log(data);

  const get_sorted_orders = () => {
    if (isSuccess) {
      if (sort == "all") {
        return data;
      } else if (sort == "Pending") {
        return data.filter((order) => order.payment_status == "Pending");
      } else if (sort == "Complete") {
        return data.filter((order) => order.payment_status == "Complete");
      } else {
        return data;
      }
    } else {
      return [];
    }
  };

  const handleRowClick = (row) => {
    // dispatch(updateSelectedOrder(row));
    // dispatch(updatePurchaseDrawer("sales_order"));
    // dispatch(openSecondaryDrawer(true));
    setSelectedOrder(row);
    setPage(1);
  };

  const handleBack = () => setPage(0);

  return (
    <Stack display={"flex"}>
      <RightDrawer />
      <CustomTabPanel value={page} index={0}>
        <Tabs
          value={value}
          onChange={(event, newValue) => {
            setValue(newValue);
            switch (newValue) {
              case 0:
                setSort("all");
                return;
              case 1:
                setSort("Pending");
                return;
              case 2:
                setSort("Complete");
                return;
              default:
                setSort("all");
                return;
            }
          }}
          scrollButtons
        >
          <Tab label="All" {...a11yProps(0)} />
          <Tab label="Pending" {...a11yProps(1)} />
          <Tab label="Complete" {...a11yProps(2)} />
        </Tabs>
        <Divider />

        {Boolean(get_sorted_orders().length) ? (
          <DataGrid
            disableColumnFilter
            disableColumnSorting
            disableColumnMenu
            disableRowSelectionOnClick
            hideFooter={get_sorted_orders().length < 10}
            rows={get_sorted_orders()}
            loading={isLoading}
            columns={cols}
            getRowId={(row) => row.id || Math.random() * 5}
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
        ) : (
          <StyledMessageBox text={`${sort} orders will show up here`} />
        )}
      </CustomTabPanel>
      <CustomTabPanel value={page} index={1}>
        {selectedOrder && (
          <OrderViewer current_order={selectedOrder} goBack={handleBack} />
        )}
      </CustomTabPanel>
    </Stack>
  );
}

export const OrderViewer = ({ current_order, goBack }) => {
  const theme = useTheme();
  const { current_user } = useSelector((state) => state.commons);
  const store_order = useSelector((state) => state.restaurant.selected_order);
  const order = store_order || current_order;
  const order_details = useGetSalesOrderDetailsQuery(order.id, {
    refetchOnFocus: true,
    refetchOnReconnect: true,
    refetchOnMountOrArgChange: true,
  });
  const currentButton = useRef(null);
  const order_items = order?.items;
  const order_id = order?.id;
  const [updateOrder, { isLoading, isSuccess, data, isError, error }] =
    useUpdateSalesOrderMutation();

  const booked = order ? Boolean(order.employee) : false;
  const served = order ? order.is_served : false;
  console.log(order);
  const cols = [
    {
      field: "chair",
      headerName: "Chair",
      flex: 1,
      valueGetter: (value, row) => value.chair,
    },
    {
      field: "store_product",
      headerName: "Product",
      flex: 2,
      renderCell: ({ value, row }) => (
        <Box
          display={"flex"}
          columnGap={1}
          justifyContent={"start"}
          height={"100%"}
          alignItems={"center"}
        >
          <Avatar
            style={{ height: 25, width: 25 }}
            src={row.product.product_image}
          />
          <Typography variant="body2">{row.product.product_name}</Typography>
        </Box>
      ),
    },

    { field: "quantity", headerName: "Quantity", flex: 1 },
  ];

  const handleServe = (btn) => {
    currentButton.current = btn;
    updateOrder({ id: order_id, body: { is_served: true } });
  };
  const handleBook = (btn) => {
    currentButton.current = btn;
    updateOrder({ id: order_id, body: { employee: current_user.id } });
  };

  return (
    <Stack display={"flex"} rowGap={1} mt={5}>
      {Boolean(current_order) && (
        <Box display={"flex"} justifyContent={"space-between"}>
          <IconButton size="small" onClick={() => goBack()}>
            <ArrowBack />
          </IconButton>
        </Box>
      )}
      <Box display={"flex"} justifyContent={"space-between"} p={2}>
        <Box width={"30%"}>
          {order_details.isSuccess && order_details.data?.is_served ? (
            <Chip size="small" label="Served" color="success" />
          ) : (
            <LoadingButton
              variant="contained"
              disabled={served}
              loading={currentButton.current == "serve" && isLoading}
              fullWidth
              onClick={() => handleServe("serve")}
            >
              Serve
            </LoadingButton>
          )}
        </Box>
        <Box width={"30%"}>
          {order_details.isSuccess && order_details.data?.employee ? (
            <Chip size="small" label="Booked" color="success" />
          ) : (
            <LoadingButton
              variant="contained"
              disabled={booked}
              loading={currentButton.current == "book" && isLoading}
              fullWidth
              onClick={() => handleBook("book")}
            >
              Book
            </LoadingButton>
          )}
        </Box>
      </Box>
      <DataGrid
        disableColumnFilter
        disableColumnSorting
        disableColumnMenu
        rows={order_items}
        columns={cols}
        slotProps={{
          loadingOverlay: {
            variant: "skeleton",
            noRowsVariant: "skeleton",
          },
        }}
      />
    </Stack>
  );
};
