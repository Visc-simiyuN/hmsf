import {
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Divider,
  FormControlLabel,
  Grid,
  IconButton,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Popover,
  Radio,
  Stack,
  Tab,
  Tabs,
  TextField,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import { StyledModal } from "../components";
import { memo, useState } from "react";
import {
  Add,
  ArrowBack,
  DeleteForever,
  Edit,
  LocalOffer,
  Save,
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  createFood,
  deleteFood,
  updateFood,
  updateHotelAds,
  updateMessage,
} from "../../redux/restaurant";
import { LoadingButton } from "@mui/lab";
import ImageSelector from "./imageviewer";
import { a11yProps, CustomTabPanel } from "../../globalComponents/tabset";

function Food() {
  const theme = useTheme();
  const foodlist = useSelector((state) => state.restaurant.menu);
  const [value, setValue] = useState(0);
  const [food, setFood] = useState(null);
  const [variant, setVariant] = useState(null);
  const [topping, setTopping] = useState(null);
  const [foods, setFoods] = useState(foodlist);

  const handleSearch = (e) => {
    let value = e.target.value.toLowerCase();
    const found_foods = foodlist.filter((item) =>
      item.title.toLowerCase().startsWith(value)
    );
    setFoods(found_foods);
  };
  return (
    <Stack display={"flex"} rowGap={1}>
      <Tabs
        value={value}
        onChange={(event, newValue) => {
          setValue(newValue);
        }}
      >
        <Tab style={{ padding: 0 }} label="Food" {...a11yProps(0)} />
        <Tab style={{ padding: 0 }} label="Low Stock" {...a11yProps(1)} />
        <Tab style={{ padding: 0 }} label="Stats" {...a11yProps(2)} />
        <Tab
          style={{ display: value == 3 ? "flex" : "none" }}
          label="New Food"
          {...a11yProps(3)}
        />
        <Tab
          style={{ display: value == 4 ? "flex" : "none" }}
          label={variant?.title}
          {...a11yProps(4)}
        />
        <Tab
          style={{ display: value == 5 ? "flex" : "none" }}
          label="New Option"
          {...a11yProps(5)}
        />
        <Tab
          style={{ display: value == 6 ? "flex" : "none" }}
          label="New Topping"
          {...a11yProps(6)}
        />
        <Tab
          style={{ display: value == 7 ? "flex" : "none" }}
          label={topping?.title}
          {...a11yProps(7)}
        />
      </Tabs>
      <Divider />
      <CustomTabPanel value={value} index={0}>
        <Box
          display={"flex"}
          justifyContent={"space-between"}
          px={0.2}
          mb={2}
          alignItems={"center"}
        >
          <TextField
            variant="outlined"
            placeholder="Search"
            size="small"
            onChange={(e) => handleSearch(e)}
            style={{ fontSize: "0.1em" }}
          />
          <Button
            variant="contained"
            onClick={() => setValue(3)}
            startIcon={<Add />}
          >
            New Food
          </Button>
        </Box>
        <Stack rowGap={1}>
          {foods.length > 0 ? (
            foods.map((food, index) => {
              return (
                <Card
                  key={food.id}
                  elevation={2}
                  style={{
                    backgroundColor:
                      index % 2 == 0
                        ? theme.palette.secondary.light
                        : theme.palette.grey[200],
                  }}
                >
                  <FoodView
                    values={{ food, setVariant, setTopping, setFood, setValue }}
                  />
                </Card>
              );
            })
          ) : (
            <Box display="flex" justifyContent={"center"}>
              <Typography color={"primary"}>No Food</Typography>
            </Box>
          )}
        </Stack>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Box display="flex" justifyContent={"center"}>
          <Typography color={"primary"}>No items</Typography>
        </Box>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <Box display="flex" justifyContent={"center"}>
          <Typography color={"primary"}>No Stats</Typography>
        </Box>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        <NewFood />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={4}>
        <VariantView variant={variant} goBack={setValue} food={food} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={5}>
        <NewVariant goBack={setValue} food={food} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={6}>
        <NewTopping goBack={setValue} food={food} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={7}>
        <ToppingView goBack={setValue} food={food} topping={topping} />
      </CustomTabPanel>
    </Stack>
  );
}

const FoodView = ({ values }) => {
  const dispatch = useDispatch();
  const { food, setVariant, setTopping, setFood, setValue } = values;
  const [editFoodName, setEditFoodName] = useState(false);

  const handleDeleteFood = (id) => {
    dispatch(deleteFood(id));
  };
  const handleShow = (item) => {
    const updated_food = {
      ...item,
      display_on_menu: !item.display_on_menu,
    };

    dispatch(updateFood(updated_food));
  };

  const editFoodForm = useFormik({
    initialValues: { title: food?.title },
    onSubmit: (values) => {
      let editedFood = {
        ...food,
        title: values.title,
      };
      dispatch(updateFood(editedFood));
      setEditFoodName(false);
    },
    validationSchema: Yup.object({
      title: Yup.string().required("* required"),
    }),
  });
  return (
    <>
      <CardHeader
        title={
          <Stack>
            <Box display={"flex"} justifyContent={"end"} columnGap={1}>
              <FormControlLabel
                label="show"
                onClick={() => handleShow(food)}
                control={
                  <Radio
                    size="small"
                    color="primary"
                    checked={food.display_on_menu}
                  />
                }
              />

              {editFoodName ? (
                <Tooltip title="Save">
                  <IconButton
                    size="small"
                    type="submit"
                    onClick={() => editFoodForm.handleSubmit()}
                  >
                    <Save fontSize="small" color="primary" />
                  </IconButton>
                </Tooltip>
              ) : (
                <Tooltip title="Edit">
                  <IconButton
                    size="small"
                    onClick={() => setEditFoodName(true)}
                  >
                    <Edit fontSize="small" color="primary" />
                  </IconButton>
                </Tooltip>
              )}
              <Tooltip title="Delete">
                <IconButton
                  size="small"
                  onClick={() => handleDeleteFood(food.id)}
                >
                  <DeleteForever color="error" fontSize="small" />
                </IconButton>
              </Tooltip>
            </Box>
            <Box
              display={editFoodName ? "none" : "flex"}
              justifyContent={"center"}
            >
              <Typography variant="h6" fontWeight={"bold"}>
                {food.title}
              </Typography>
            </Box>
            <Box
              display={editFoodName ? "flex" : "none"}
              justifyContent={"center"}
            >
              <form
                onSubmit={(e) => {
                  e.preventDefault(), editFoodForm.handleSubmit(e);
                }}
              >
                <Box alignItems={"center"}>
                  <TextField
                    variant="standard"
                    name="title"
                    id="title"
                    label="Food Name"
                    {...editFoodForm.getFieldProps("title")}
                  />
                </Box>
              </form>
            </Box>
          </Stack>
        }
      />
      <CardContent>
        <Grid
          container
          spacing={2}
          columns={{ xs: 6, sm: 6, md: 12, lg: 12, xl: 12 }}
        >
          <Grid item xs={6} rowGap={1}>
            <Typography fontWeight={"bold"}>Options</Typography>
            <Divider />
            <Box display={"flex"} justifyContent={"end"} my={1}>
              <Button
                variant="contained"
                size="small"
                startIcon={<Add />}
                onClick={() => {
                  setFood(food);
                  setValue(5);
                }}
              >
                New option
              </Button>
            </Box>
            {food.variants?.map((variant) => {
              return (
                <ListItemButton
                  key={variant.id}
                  onClick={() => {
                    setVariant(variant);
                    setFood(food);
                    setValue(4);
                  }}
                >
                  <ListItemIcon>
                    <Avatar src={`/${variant.image}`} />
                  </ListItemIcon>
                  <ListItemText
                    primary={variant.title}
                    secondary={`stock ${variant.stock}`}
                  />
                </ListItemButton>
              );
            })}
          </Grid>
          <Grid item xs={6} rowGap={1}>
            <Typography fontWeight={"bold"}>Topping</Typography>
            <Divider />
            <Box display={"flex"} justifyContent={"end"} my={1}>
              <Button
                variant="contained"
                size="small"
                startIcon={<Add />}
                onClick={() => {
                  setFood(food);
                  setValue(6);
                }}
              >
                New Topping
              </Button>
            </Box>
            {food.topping?.map((top) => {
              return (
                <ListItemButton
                  key={top.id}
                  onClick={() => {
                    setTopping(top);
                    setFood(food);
                    setValue(7);
                  }}
                >
                  <ListItemIcon>
                    <Avatar src={`/${top.image}`} />
                  </ListItemIcon>
                  <ListItemText primary={top.title} />
                </ListItemButton>
              );
            })}
          </Grid>
        </Grid>
      </CardContent>
    </>
  );
};

function NewFood() {
  const theme = useTheme();
  const dispatch = useDispatch();

  //formik form
  const food = useFormik({
    initialValues: { title: "" },
    onSubmit: (values) => {
      dispatch(createFood(values));
      food.handleReset();
    },
    validationSchema: Yup.object({
      title: Yup.string().required("* required"),
    }),
  });

  return (
    <Box>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          food.handleSubmit(e);
        }}
      >
        <Stack rowGap={1}>
          <TextField
            variant="standard"
            label="Title"
            id="title"
            name="title"
            {...food.getFieldProps("title")}
            helperText={food.touched.title && food.errors.title}
          />
          <Box display={"flex"} justifyContent={"center"}>
            <Button
              variant="contained"
              size="small"
              color="primary"
              style={{ width: "66%" }}
              type="submit"
            >
              Submit
            </Button>
          </Box>
        </Stack>
      </form>
    </Box>
  );
}

function VariantView({ variant, food, goBack }) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const [title, setTitle] = useState(variant.title);
  const [image, setImage] = useState(variant.image);
  const [price, setPrice] = useState(variant.price);
  const [packing_fee, setPackingFee] = useState(variant.packing_fee);
  const [stock, setStock] = useState(variant.stock);
  const [editImage, setEdiImage] = useState(false);
  const [editTitle, setEditTitle] = useState(false);
  const [editPrice, setEditPrice] = useState(false);
  const [editPackingFee, seteditPackingFee] = useState(false);
  const [editStock, setEditStock] = useState(false);
  const [loading, setLoading] = useState(false);
  const [anchorEl, setAnchorElement] = useState(null);
  const [openImages, setOpenImages] = useState(false);

  const handleClose = () => {
    setOpenImages(false);
  };

  //formik form
  const offerForm = useFormik({
    initialValues: {
      price: "",
      units: "",
    },
    onSubmit: (values) => {
      setAnchorElement(null);
      const offered_variant = { ...variant, ...values };
      const offered_food = {
        ...food,
        offered_variant,
      };
      dispatch(updateHotelAds(offered_food));
    },
    validationSchema: Yup.object({
      price: Yup.string().required("* required"),
      units: Yup.string().required("* required"),
    }),
  });

  const handleSave = () => {
    const updated_variant = {
      id: variant.id,
      title,
      image,
      price,
      stock,
      packing_fee,
    };
    const updated_variants = food.variants.map((v) => {
      return v.id == variant.id ? updated_variant : v;
    });
    const updated_food = {
      ...food,
      variants: updated_variants,
    };

    dispatch(updateMessage({ level: 2, text: `${food.title} updated!` }));
    dispatch(updateFood(updated_food));

    goBack(0);
  };

  const handleDelete = () => {
    const updated_variants = food.variants.filter((v) => v.id !== variant.id);
    const updated_food = {
      ...food,
      variants: updated_variants,
    };

    dispatch(updateMessage({ level: 2, text: `${variant.title} deleted!` }));
    dispatch(updateFood(updated_food));

    goBack(0);
  };

  return (
    <Stack rowGap={1}>
      <Box display={"flex"} justifyContent={"start"} alignItems={"center"}>
        <Tooltip title="Back" placement="top-end">
          <IconButton size="small" onClick={() => goBack(0)}>
            <ArrowBack fontSize="small" />
          </IconButton>
        </Tooltip>
        <Typography mx={"auto"} color={"primary"} variant="subtitle1">
          {title}
        </Typography>
        <Box display={"flex"} rowGap={1}>
          <Tooltip title="Promote">
            <IconButton
              size="small"
              onClick={(e) => setAnchorElement(e.target)}
            >
              <LocalOffer fontSize="small" color="primary" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete" placement="top-end">
            <IconButton size="small" onClick={handleDelete}>
              <DeleteForever fontSize="small" color="error" />
            </IconButton>
          </Tooltip>
        </Box>
        <StyledModal open={openImages} onClose={handleClose}>
          <Box
            display={"flex"}
            maxHeight={"80%"}
            overflow={"auto"}
            bgcolor={theme.palette.common.white}
          >
            <ImageSelector values={{ setImage, handleClose }} />
          </Box>
        </StyledModal>
        <Popover
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorElement(null)}
          anchorOrigin={{ horizontal: "left", vertical: "bottom" }}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              offerForm.handleSubmit(e);
            }}
          >
            <Stack display={"flex"} rowGap={1} p={1} width={"fit-content"}>
              <Typography mx={"auto"} color={"primary"}>
                Promotion
              </Typography>
              <Divider />
              <TextField
                variant="outlined"
                label={"Offer price"}
                name="price"
                id="price"
                {...offerForm.getFieldProps("price")}
                helperText={offerForm.touched.price && offerForm.errors.price}
                inert={!Boolean(anchorEl)}
              />
              <TextField
                variant="outlined"
                label={"Units on offer"}
                name="units"
                id="units"
                {...offerForm.getFieldProps("units")}
                helperText={offerForm.touched.units && offerForm.errors.units}
                inert={!Boolean(anchorEl)}
              />
              <Button variant="contained" size="small" type="submit">
                Confirm
              </Button>
            </Stack>
          </form>
        </Popover>
      </Box>
      <Divider />
      <Stack rowGap={1} display={"flex"} alignItems={"center"}>
        <Badge
          overlap="circular"
          badgeContent={
            <Tooltip title="Edit" placement="top-end">
              <IconButton
                onClick={() => {
                  setEdiImage(true);
                  setOpenImages(true);
                }}
                size="small"
                style={{ border: `1px solid ${theme.palette.primary.dark}` }}
              >
                <Edit fontSize="small" color="primary" />
              </IconButton>
            </Tooltip>
          }
        >
          <Avatar
            src={`/${image}`}
            style={{ height: 200, width: 200, borderRadius: 10 }}
          />
        </Badge>
        {editTitle ? (
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            columnGap={2}
          >
            <TextField
              variant="standard"
              value={title}
              label="Title"
              onChange={(e) => setTitle(e.target.value)}
            />
          </Box>
        ) : (
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            columnGap={2}
          >
            <Typography variant="body1" color={"primary"}>
              {title.toUpperCase()}
            </Typography>
            <Tooltip title="Edit" placement="top-end">
              <IconButton
                onClick={() => {
                  setEditTitle(true);
                }}
                size="small"
                style={{ border: `1px solid ${theme.palette.primary.dark}` }}
              >
                <Edit fontSize="small" color="primary" />
              </IconButton>
            </Tooltip>
          </Box>
        )}
        {editPrice ? (
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            columnGap={2}
          >
            <TextField
              variant="standard"
              value={price}
              label="Price"
              onChange={(e) => setPrice(e.target.value)}
            />
          </Box>
        ) : (
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            columnGap={2}
          >
            <Typography
              variant="body1"
              fontWeight={"bold"}
              color={"textSecondary"}
            >
              Ksh. {price}
            </Typography>
            <Tooltip title="Edit" placement="top-end">
              <IconButton
                onClick={() => {
                  setEditPrice(true);
                }}
                size="small"
                style={{ border: `1px solid ${theme.palette.primary.dark}` }}
              >
                <Edit fontSize="small" color="primary" />
              </IconButton>
            </Tooltip>
          </Box>
        )}
        {editPackingFee ? (
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            columnGap={2}
          >
            <TextField
              variant="standard"
              type="number"
              value={packing_fee}
              label="Packaging Price"
              onChange={(e) => setPackingFee(e.target.value)}
            />
          </Box>
        ) : (
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            columnGap={2}
          >
            <Typography variant="body1" color={"textSecondary"}>
              Packaging : Ksh. {packing_fee}
            </Typography>
            <Tooltip title="Edit" placement="top-end">
              <IconButton
                onClick={() => {
                  seteditPackingFee(true);
                }}
                size="small"
                style={{ border: `1px solid ${theme.palette.primary.dark}` }}
              >
                <Edit fontSize="small" color="primary" />
              </IconButton>
            </Tooltip>
          </Box>
        )}

        {editStock ? (
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            columnGap={2}
          >
            <TextField
              variant="standard"
              value={stock}
              label="Stock"
              onChange={(e) => setStock(e.target.value)}
            />
          </Box>
        ) : (
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            columnGap={2}
          >
            <Typography variant="body1" color={"textSecondary"}>
              In stock : {stock}
            </Typography>
            <Tooltip title="Edit" placement="top-end">
              <IconButton
                onClick={() => {
                  setEditStock(true);
                }}
                size="small"
                style={{ border: `1px solid ${theme.palette.primary.dark}` }}
              >
                <Edit fontSize="small" color="primary" />
              </IconButton>
            </Tooltip>
          </Box>
        )}
        {editImage | editTitle | editPrice | editStock | editPackingFee ? (
          <Box
            display={"flex"}
            width={"100%"}
            justifyContent={"center"}
            alignItems={"center"}
            columnGap={2}
          >
            <LoadingButton
              loading={loading}
              variant="contained"
              style={{ width: "66%" }}
              onClick={handleSave}
            >
              Save
            </LoadingButton>
          </Box>
        ) : null}
      </Stack>
    </Stack>
  );
}
function NewVariant({ food, goBack }) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const [openImages, setOpenImages] = useState(false);

  const [image, setImage] = useState("");

  const variantForm = useFormik({
    initialValues: {
      title: "",
      price: 0,
      stock: 0,
      packing_fee: 0,
    },
    onSubmit: (values) => {
      const updated_variants = [
        ...food.variants,

        { ...values, image, id: food.variants.length },
      ];
      console.log(updated_variants);

      const updated_food = {
        ...food,
        variants: updated_variants,
      };

      dispatch(updateMessage({ level: 2, text: `${food.title} updated!` }));
      dispatch(updateFood(updated_food));
      goBack(0);
    },
    validationSchema: Yup.object({
      title: Yup.string().required("* required"),
      price: Yup.string().required("* required"),
      stock: Yup.string().required("* required"),
    }),
  });

  const handleClose = () => {
    setOpenImages(false);
  };
  return (
    <Stack rowGap={1}>
      <StyledModal open={openImages} onClose={handleClose}>
        <Box
          display={"flex"}
          maxHeight={"80%"}
          overflow={"auto"}
          bgcolor={theme.palette.common.white}
        >
          <ImageSelector values={{ setImage, handleClose }} />
        </Box>
      </StyledModal>
      <Box display={"flex"} justifyContent={"start"} alignItems={"center"}>
        <Tooltip title="Back" placement="top-end">
          <IconButton size="small" onClick={() => goBack(0)}>
            <ArrowBack fontSize="small" />
          </IconButton>
        </Tooltip>
        <Typography mx={"auto"} color={"primary"} variant="subtitle1">
          {"New Option"}
        </Typography>
      </Box>
      <Divider />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          variantForm.handleSubmit(e);
        }}
      >
        <Stack rowGap={1} display={"flex"} alignItems={"center"}>
          <Badge
            overlap="circular"
            badgeContent={
              <Tooltip title="Edit" placement="top-end">
                <IconButton
                  onClick={() => {
                    setOpenImages(true);
                  }}
                  size="small"
                  style={{ border: `1px solid ${theme.palette.primary.dark}` }}
                >
                  <Edit fontSize="small" color="primary" />
                </IconButton>
              </Tooltip>
            }
          >
            <Avatar
              src={image ? `/${image}` : null}
              style={{ height: 200, width: 200, borderRadius: 10 }}
            ></Avatar>
          </Badge>
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            columnGap={2}
          >
            <TextField
              variant="standard"
              {...variantForm.getFieldProps("title")}
              label="Title"
              helperText={variantForm.touched.title && variantForm.errors.title}
            />
          </Box>
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            columnGap={2}
          >
            <TextField
              variant="standard"
              {...variantForm.getFieldProps("price")}
              label="Price"
              helperText={variantForm.touched.price && variantForm.errors.price}
            />
          </Box>
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            columnGap={2}
          >
            <TextField
              variant="standard"
              {...variantForm.getFieldProps("packing_fee")}
              label="Packaging / Take away fee"
              helperText={
                variantForm.touched.packing_fee &&
                variantForm.errors.packing_fee
              }
            />
          </Box>
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            columnGap={2}
          >
            <TextField
              variant="standard"
              {...variantForm.getFieldProps("stock")}
              label="Stock"
              helperText={variantForm.touched.stock && variantForm.errors.stock}
            />
          </Box>
          <Box
            display={"flex"}
            width={"100%"}
            justifyContent={"center"}
            alignItems={"center"}
            columnGap={2}
          >
            <LoadingButton
              loading={variantForm.isSubmitting}
              variant="contained"
              type="submit"
              style={{ width: "66%" }}
            >
              Save
            </LoadingButton>
          </Box>
        </Stack>
      </form>
    </Stack>
  );
}

function NewTopping({ food, goBack }) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const [openImages, setOpenImages] = useState(false);

  const [image, setImage] = useState("");

  const toppingForm = useFormik({
    initialValues: { title: "" },
    onSubmit: (values) => {
      const updated_topping = [
        ...food.topping,
        { ...values, image, id: food.topping.length },
      ];

      const updated_food = {
        ...food,
        topping: updated_topping,
      };

      dispatch(updateMessage({ level: 2, text: `${food.title} updated!` }));
      dispatch(updateFood(updated_food));
      goBack(0);
    },
    validationSchema: Yup.object({
      title: Yup.string().required("* required"),
    }),
  });

  const handleClose = () => {
    setOpenImages(false);
  };

  return (
    <Stack rowGap={1}>
      <StyledModal open={openImages} onClose={handleClose}>
        <Box
          display={"flex"}
          maxHeight={"80%"}
          overflow={"auto"}
          bgcolor={theme.palette.common.white}
        >
          <ImageSelector values={{ setImage, handleClose }} />
        </Box>
      </StyledModal>
      <Box display={"flex"} justifyContent={"start"} alignItems={"center"}>
        <Tooltip title="Back" placement="top-end">
          <IconButton size="small" onClick={() => goBack(0)}>
            <ArrowBack fontSize="small" />
          </IconButton>
        </Tooltip>
        <Typography mx={"auto"} color={"primary"} variant="subtitle1">
          {"New Topping"}
        </Typography>
      </Box>
      <Divider />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          toppingForm.handleSubmit(e);
        }}
      >
        <Stack rowGap={1} display={"flex"} alignItems={"center"}>
          <Badge
            overlap="circular"
            badgeContent={
              <Tooltip title="Edit" placement="top-end">
                <IconButton
                  onClick={() => {
                    setOpenImages(true);
                  }}
                  size="small"
                  style={{ border: `1px solid ${theme.palette.primary.dark}` }}
                >
                  <Edit fontSize="small" color="primary" />
                </IconButton>
              </Tooltip>
            }
          >
            <Avatar
              src={`/${image}`}
              style={{ height: 300, width: 300, borderRadius: 10 }}
            ></Avatar>
          </Badge>
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            columnGap={2}
          >
            <TextField
              variant="standard"
              {...toppingForm.getFieldProps("title")}
              label="Title"
              helperText={toppingForm.touched.title && toppingForm.errors.title}
            />
          </Box>

          <Box
            display={"flex"}
            width={"100%"}
            justifyContent={"center"}
            alignItems={"center"}
            columnGap={2}
          >
            <LoadingButton
              loading={toppingForm.isSubmitting}
              variant="contained"
              type="submit"
              style={{ width: "50%" }}
            >
              Save
            </LoadingButton>
          </Box>
        </Stack>
      </form>
    </Stack>
  );
}
function ToppingView({ food, topping, goBack }) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const [openImages, setOpenImages] = useState(false);
  const [changed, setChanged] = useState(false);

  const [image, setImage] = useState(topping.image);

  const toppingForm = useFormik({
    initialValues: { title: topping.title },
    onSubmit: (values) => {
      let current_topping = { ...topping, image, ...values };
      const updated_topping = food.topping.map((t) =>
        t.id == current_topping.id ? current_topping : t
      );

      const updated_food = {
        ...food,
        topping: updated_topping,
      };

      dispatch(updateMessage({ level: 2, text: `${food.title} updated!` }));
      dispatch(updateFood(updated_food));
      goBack(0);
    },
    validationSchema: Yup.object({
      title: Yup.string().required("* required"),
    }),
  });

  const handleClose = () => {
    setOpenImages(false);
  };

  return (
    <Stack rowGap={1}>
      <StyledModal open={openImages} onClose={handleClose}>
        <Box
          display={"flex"}
          maxHeight={"80%"}
          overflow={"auto"}
          bgcolor={theme.palette.common.white}
        >
          <ImageSelector values={{ setImage, handleClose }} />
        </Box>
      </StyledModal>
      <Box display={"flex"} justifyContent={"start"} alignItems={"center"}>
        <Tooltip title="Back" placement="top-end">
          <IconButton size="small" onClick={() => goBack(0)}>
            <ArrowBack fontSize="small" />
          </IconButton>
        </Tooltip>
        <Typography mx={"auto"} color={"primary"} variant="subtitle1">
          {"New Topping"}
        </Typography>
      </Box>
      <Divider />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          toppingForm.handleSubmit(e);
        }}
      >
        <Stack rowGap={1} display={"flex"} alignItems={"center"}>
          <Badge
            overlap="circular"
            badgeContent={
              <Tooltip title="Edit" placement="top-end">
                <IconButton
                  onClick={() => {
                    setChanged(true);
                    setOpenImages(true);
                  }}
                  size="small"
                  style={{ border: `1px solid ${theme.palette.primary.dark}` }}
                >
                  <Edit fontSize="small" color="primary" />
                </IconButton>
              </Tooltip>
            }
          >
            <Avatar
              src={`/${image}`}
              style={{ height: 300, width: 300, borderRadius: 10 }}
            ></Avatar>
          </Badge>
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            columnGap={2}
          >
            <TextField
              variant="standard"
              {...toppingForm.getFieldProps("title")}
              label="Title"
              helperText={toppingForm.touched.title && toppingForm.errors.title}
            />
          </Box>

          <Box
            display={"flex"}
            width={"100%"}
            justifyContent={"center"}
            alignItems={"center"}
            columnGap={2}
          >
            <LoadingButton
              loading={toppingForm.isSubmitting}
              variant="contained"
              type="submit"
              style={{ width: "50%" }}
              disabled={!toppingForm.dirty && !changed}
            >
              Save
            </LoadingButton>
          </Box>
        </Stack>
      </form>
    </Stack>
  );
}

export default memo(Food);
