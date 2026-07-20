import {
  Box,
  CardActionArea,
  Divider,
  Grid,
  Stack,
  Tab,
  Tabs,
  Typography,
  useTheme,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { orange } from "@mui/material/colors";
import { ItemCard, ServiceItemCard } from "./components";
import { ProductView } from "./productview";
import { a11yProps, CustomTabPanel } from "../globalComponents/tabset";
import {
  useGetPosProductsQuery,
  useGetPosQuery,
  useLazyGetPosProductsQuery,
} from "../redux/api/datafetch";
import { StyledMessageBox } from "../globalComponents/components";
import { updateMessage } from "../redux/commons";

const Foodlist = () => {
  const {
    isLoading: pos_loading,
    isSuccess: pos_success,
    data: pos,
    isError: pos_error,
  } = useGetPosQuery(null, {
    refetchOnFocus: true,
    refetchOnMountOrArgChange: true,
  });

  const { currentPOS } = useSelector((state) => state.commons);

  const theme = useTheme();
  const dispatch = useDispatch();
  const [current_product, setCurrentProduct] = useState(null);
  const [val, setVal] = useState(0);
  const [tab_no, setTabNo] = useState(0);
  const [pos_value, setPosValue] = useState(currentPOS);

  const handleTabChange = (event, newValue) => {
    setTabNo(newValue);
    setPosValue(pos[newValue]);
  };

  const handleProductClick = (product) => {
    setCurrentProduct(product);
    setVal(1);
  };

  const [getProduct, { data, isSuccess, isLoading, isError, error }] =
    useLazyGetPosProductsQuery();

  // const [current_pos, setCurrentPos] = useState(
  //   pos_success && pos.length ? pos[0] : null
  // );

  useEffect(() => {
    if (pos_value !== null) {
      getProduct(pos_value.id);
    } else if (currentPOS != null) {
      getProduct(currentPOS.id);
    }
  }, [pos_value, pos_success]);

  useEffect(() => {
    if (pos_success && pos.length == 0) {
      dispatch(
        updateMessage({
          severity: "error",
          message: "No POS were found!",
        })
      );
    }
  }, [pos_success]);

  const handlePOSClick = (pos) => {
    setPosValue(pos);
    getProduct(pos.id);
  };
  return (
    <Stack
      p={1}
      rowGap={1}
      bgcolor={theme.palette.secondary.light}
      height={"fit-content"}
    >
      {pos_success && (
        <Tabs value={tab_no} onChange={handleTabChange}>
          {pos
            .filter((p) => p.is_active)
            .map((pos_item, index) => (
              <Tab
                onClick={() => handlePOSClick(pos_item)}
                key={pos_item.id}
                label={pos_item.pos_name}
                {...a11yProps(index)}
              />
            ))}
        </Tabs>
      )}
      {isLoading && <StyledMessageBox text={"Loading ..."} />}
      {isError && <StyledMessageBox text={"Error loading data!"} />}
      {isSuccess && pos_success && (
        <>
          <CustomTabPanel value={val} index={0}>
            <Divider />
            <Grid
              container
              p={1}
              spacing={2}
              columns={{ xs: 6, sm: 6, md: 9, lg: 12, xl: 12 }}
            >
              {Boolean(data.length) ? (
                data.map((item) => {
                  return (
                    <Grid item xs={3} key={item.id}>
                      <CardActionArea
                        onClick={() => {
                          handleProductClick(item);
                        }}
                        style={{
                          height: "100%",
                        }}
                      >
                        <ItemCard item={item} />
                      </CardActionArea>
                    </Grid>
                  );
                })
              ) : (
                <StyledMessageBox text={"No products"} />
              )}
            </Grid>
          </CustomTabPanel>
          <CustomTabPanel value={val} index={1}>
            <ProductView store_product={current_product} setValue={setVal} />
          </CustomTabPanel>
        </>
      )}
    </Stack>
  );
};

export default Foodlist;
