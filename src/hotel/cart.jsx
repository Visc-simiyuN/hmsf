import {
  Box,
  Card,
  CardContent,
  CardHeader,
  IconButton,
  Stack,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  TableBody,
  Badge,
  useTheme,
  Table,
  Button,
  Grid,
  Avatar,
  Tooltip,
} from "@mui/material";
import {
  Cancel,
  AddCircleOutline,
  DoNotDisturbOnOutlined,
  CancelOutlined,
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { LoadingButton } from "@mui/lab";
import { useState } from "react";
import { useAddSalesOrderMutation } from "../redux/api/datafetch";
import { emptyCart, updateCart } from "../redux/restaurant";
import { StyledMessageBox } from "../globalComponents/components";
import { updateMessage } from "../redux/commons";

const Cartview = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [addOrder, { data, isSuccess, isLoading, isError, error }] =
    useAddSalesOrderMutation();
  const { cart, suspended_carts } = useSelector((state) => state.restaurant);

  const chairs = Array.from(
    new Set(
      cart.map((listItem) => {
        return listItem.chair;
      })
    )
  );
  //states
  const get_cart_total = () => {
    let total = 0;
    cart.forEach((element) => {
      total +=
        element.store_product.batch.maximum_selling_price * element.quantity;
    });
    return total;
  };

  const handlePlaceOrder = () => {
    addOrder(cart)
      .unwrap()
      .then(
        (res) => {
          dispatch(
            updateMessage({
              severity: "success",
              message: "Order placement success",
            })
          );
          dispatch(emptyCart());
          navigate(-1, { replace: false });
        },
        (err) =>
          dispatch(
            updateMessage({ severity: "error", message: "Error placing order" })
          )
      )
      .catch((error) => console.log("network error"));
  };

  const handleRemove = (id) => {
    const remaining = cart.filter((cart_item) => cart_item.id != id);
    dispatch(updateCart(remaining));
  };
  const handleIncreament = (id) => {
    const updated = cart.map((cart_item) => {
      if (cart_item.id == id) {
        const limit = cart_item.store_product.stock;
        return cart_item.quantity == limit
          ? cart_item
          : { ...cart_item, quantity: cart_item.quantity + 1 };
      }
      return cart_item;
    });
    dispatch(updateCart(updated));
  };

  const handleDecreament = ({ id, quantity }) => {
    if (quantity == 1) {
      handleRemove(id);
    } else {
      const updated = cart.map((cart_item) => {
        if (cart_item.id == id) {
          return { ...cart_item, quantity: cart_item.quantity - 1 };
        }
        return cart_item;
      });
      dispatch(updateCart(updated));
    }
  };
  if (Boolean(cart.length)) {
    return (
      <Stack display={"flex"} rowGap={1} mt={2}>
        <Box display={"flex"} justifyContent={"space-between"} px={2}>
          <Box>
            <Typography
              display={!Boolean(cart.length) && "none"}
              fontWeight={"bold"}
              color={"textSecondary"}
            >
              Total : Ksh. {get_cart_total()}
            </Typography>
          </Box>
          <Badge
            badgeContent={suspended_carts.length}
            overlap="rectangular"
            color="secondary"
          >
            <Button variant="contained" size="small">
              Suspended
            </Button>
          </Badge>
        </Box>
        {chairs.map((chair) => {
          return (
            <Card key={chair.id}>
              <CardHeader
                subheader={
                  <Box display="flex" justifyContent={"start"}>
                    <Typography>Chair {chair.chair}</Typography>
                  </Box>
                }
                sx={{ backgroundColor: "aliceblue" }}
              />
              <CardContent>
                <ChairOrder
                  remove={handleRemove}
                  increament={handleIncreament}
                  decreament={handleDecreament}
                  order={cart.filter((citem) => citem.chair.id === chair.id)}
                />
              </CardContent>
            </Card>
          );
        })}
        <Grid container spacing={1} display={!Boolean(cart.length) && "none"}>
          <Grid
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            item
            xs={12}
          >
            {" "}
            <LoadingButton
              size="small"
              loading={isLoading}
              variant="contained"
              onClick={handlePlaceOrder}
            >
              Order
            </LoadingButton>
          </Grid>
        </Grid>
        <Box
          p={2}
          display={"flex"}
          mx={"auto"}
          justifyContent={"center"}
          width={"75%"}
        ></Box>
        <Box p={2} mx={"auto"} justifyContent={"center"} width={"75%"}></Box>
      </Stack>
    );
  } else {
    return <StyledMessageBox text={"Cart is empty"} />;
  }
};
export default Cartview;

export const ChairOrder = ({ order, remove, decreament, increament }) => {
  const theme = useTheme();
  const getTotal = () => {
    let total = 0;
    order.forEach((element) => {
      total +=
        element.store_product.batch.maximum_selling_price * element.quantity;
    });
    return total;
  };
  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell></TableCell>
            <TableCell>
              <Typography color="primary" fontWeight={"bold"}>
                Product
              </Typography>
            </TableCell>
            <TableCell>
              <Typography color="primary" fontWeight={"bold"}>
                Price
              </Typography>
            </TableCell>
            <TableCell>
              <Typography color="primary" fontWeight={"bold"}>
                Quantity
              </Typography>
            </TableCell>
            <TableCell>
              <Typography color="primary" fontWeight={"bold"}>
                Amount
              </Typography>
            </TableCell>
            <TableCell></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {order.map((ord, index) => {
            return (
              <TableRow key={index} style={{}}>
                <TableCell>
                  <Typography>{index + 1}</Typography>
                </TableCell>
                <TableCell>
                  <Box display={"flex"} columnGap={1} alignItems={"center"}>
                    <Avatar
                      src={ord.store_product.product.product_image}
                      alt={"img"}
                    />
                    <Typography>
                      {ord.store_product.product.product_name}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography>
                    {ord.store_product.batch.maximum_selling_price}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Box display={"flex"} columnGap={0.5} alignItems={"center"}>
                    <IconButton
                      size="small"
                      onClick={() => {
                        decreament({ id: ord.id, quantity: ord.quantity });
                      }}
                    >
                      <DoNotDisturbOnOutlined
                        color="primary"
                        fontSize="small"
                      />
                    </IconButton>
                    <Typography>{ord.quantity}</Typography>

                    <IconButton
                      size="small"
                      onClick={() => {
                        increament(ord.id);
                      }}
                    >
                      <AddCircleOutline color="primary" fontSize="small" />
                    </IconButton>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography>
                    {ord.quantity *
                      ord.store_product.batch.maximum_selling_price}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Tooltip title="remove">
                    <IconButton
                      size="small"
                      onClick={() => {
                        remove(ord.id);
                      }}
                    >
                      <CancelOutlined color="error" fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            );
          })}
          <TableRow>
            <TableCell></TableCell>
            <TableCell></TableCell>
            <TableCell></TableCell>
            <TableCell>
              <Typography fontWeight={"bold"} color={"textSecondary"}>
                Sub Total
              </Typography>
            </TableCell>
            <TableCell>
              <Typography fontWeight={"bold"} color={"textSecondary"}>
                {getTotal()}
              </Typography>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
};
