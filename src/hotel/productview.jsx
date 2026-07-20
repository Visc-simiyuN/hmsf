import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Checkbox,
  FormControlLabel,
  Grid,
  Input,
  Typography,
  useTheme,
} from "@mui/material";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTocart } from "../redux/restaurant";
import dayjs from "dayjs";
import { getFullUrl } from "../globalComponents/functools";
import { updateMessage } from "../redux/commons";

export const ProductView = ({ store_product, setValue }) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { product_name, product_image, maximum_selling_price } = store_product;
  const [take_away, setTakeAway] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const selected_chairs = useSelector(
    (state) => state.restaurant.selected_chairs
  );
  const get_id = () => {
    return dayjs().second() + Math.random() * 100000;
  };
  const handleAddtoCart = () => {
    let orders = [];
    selected_chairs.forEach((element) => {
      orders.push({
        id: get_id(),
        chair: element,
        store_product,
        quantity,
        amount: maximum_selling_price * Number(quantity),
      });
    });
    dispatch(addTocart(orders));
    setValue(0);
  };
  const handleIncreament = () => {
    if (quantity < store_product.stock) {
      setQuantity(Number(quantity) + 1);
    } else {
      dispatch(
        updateMessage({
          severity: "warning",
          message: "Maximum available quantity reached",
        })
      );
    }
  };

  const handleQuantityChange = (e) => {
    const value = Number(e.target.value.trim());
    if (value > 0) {
      if (value > store_product.stock) {
        dispatch(
          updateMessage({
            severity: "warning",
            message: "Maximum available quantity reached",
          })
        );
      } else {
        setQuantity(value);
      }
    } else {
      dispatch(
        updateMessage({ severity: "warning", message: "Invalid value" })
      );
    }
  };
  return (
    <Card
      style={{
        backgroundColor: theme.palette.secondary.light,
        height: "fit-content",
      }}
    >
      <Grid
        container
        spacing={1}
        columns={{ xs: 6, sm: 6, md: 12, lg: 12, xl: 12 }}
      >
        <Grid item xs={6}>
          <CardActionArea onClick={handleIncreament}>
            <CardMedia
              component={"img"}
              height={400}
              style={{ borderRadius: theme.shape.borderRadius }}
              src={store_product.product.product_image}
            />
          </CardActionArea>
        </Grid>
        <Grid item xs={6}>
          <CardContent>
            <Typography mx={"auto"} variant="h6" color={"textSecondary"}>
              {store_product.product.product_name}
            </Typography>
            <Typography mx={"auto"} variant="body" color={"textSecondary"}>
              {store_product.product.description}
            </Typography>

            <Box display={"flex"}>
              <Typography fontWeight={"bold"} color={"textSecondary"}>
                Price : Ksh {store_product.batch.maximum_selling_price}
              </Typography>
            </Box>
            <Box display={"flex"}>
              <Input
                placeholder="Quantity"
                type="number"
                fullWidth
                value={quantity}
                onChange={handleQuantityChange}
              />
            </Box>
            <Box display={"flex"}>
              <FormControlLabel
                label={`Take away @ Ksh 50`}
                control={
                  <Checkbox
                    size={"small"}
                    checked={take_away}
                    onClick={() => setTakeAway(!take_away)}
                  />
                }
              />
            </Box>
            <Box display={"flex"}>
              <Typography
                variant="subtitle1"
                color={"textSecondary"}
                fontWeight={"bold"}
                ml={"auto"}
              >
                Amount Ksh.{" "}
                {store_product.batch.maximum_selling_price * quantity}
              </Typography>
            </Box>
            <Box display={"flex"} justifyContent={"space-between"}>
              <Button
                variant="contained"
                color="error"
                onClick={() => {
                  setValue(0);
                }}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                color="primary"
                onClick={handleAddtoCart}
              >
                Add to cart
              </Button>
            </Box>
          </CardContent>
        </Grid>
      </Grid>
    </Card>
  );
};
