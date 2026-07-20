import {
  Box,
  Button,
  Chip,
  Collapse,
  Divider,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  MenuItem,
  Select,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { a11yProps, CustomTabPanel } from "../globalComponents/tabset";
import { Add, Category, DeleteForever, Edit } from "@mui/icons-material";
import { useGetProductCategoriesQuery } from "../redux/api/datafetch";
import { Field, Form, Formik } from "formik";

export default function InventoryConfigs() {
  const [value, setValue] = useState(0);
  return (
    <Grid container spacing={1}>
      <Grid item xs={3}>
        <Tabs
          orientation="vertical"
          style={{ padding: 0, margin: 0 }}
          value={value}
          onChange={(event, newValue) => {
            setValue(newValue);
          }}
        >
          <Tab
            style={{ alignItems: "start" }}
            label="Product"
            {...a11yProps(0)}
          />
          <Tab
            style={{ alignItems: "start" }}
            label="Items"
            {...a11yProps(1)}
          />
          <Tab
            style={{ alignItems: "start" }}
            label="Transfers"
            {...a11yProps(2)}
          />
          <Tab
            style={{ alignItems: "start" }}
            label="Structure"
            {...a11yProps(3)}
          />
        </Tabs>
      </Grid>
      <Grid item xs={9}>
        <CustomTabPanel value={value} index={0}>
          <ProductConfigs />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}></CustomTabPanel>
        <CustomTabPanel value={value} index={2}></CustomTabPanel>
        <CustomTabPanel value={value} index={3}></CustomTabPanel>
      </Grid>
    </Grid>
  );
}

const ProductConfigs = () => {
  const [openCreate, setOpenCreate] = useState(false);
  const { data, isLoading, isSuccess, isError, error } =
    useGetProductCategoriesQuery(undefined, {
      pollingInterval: 30000,
      skipPollingIfUnfocused: true,
    });

  const Category = ({ category }) => {
    const [collapsed, setCollapsed] = useState(false);
    return (
      <ListItem>
        <Stack rowGap={1} width={"100%"} borderTop={"1px solid gray"} p={2}>
          <ListItemButton onClick={() => setCollapsed(!collapsed)}>
            <ListItemText
              primary={category.category}
              secondary={category.product_type}
            />
          </ListItemButton>
          {collapsed && (
            <Collapse in={collapsed}>
              <Stack rowGap={0.5} px={2}>
                <Typography
                  variant="body2"
                  color={"textSecondary"}
                  fontWeight={"bold"}
                >
                  Stores
                </Typography>
                <Box display={"flex"} columnGap={2}>
                  {category.stores.map((store) => (
                    <Chip
                      size="small"
                      key={store.id}
                      label={store.store_name}
                      onDelete={() => {}}
                    />
                  ))}
                </Box>
                <Box display={"flex"} px={2} justifyContent={"space-evenly"}>
                  <IconButton color="primary">
                    <Edit fontSize="small" />
                  </IconButton>
                  <IconButton color="error">
                    <DeleteForever fontSize="small" />
                  </IconButton>
                </Box>
              </Stack>
            </Collapse>
          )}
        </Stack>
      </ListItem>
    );
  };
  const CreateCategory = () => {
    const [product_type, setProductType] = useState("Good");
    const [stores, setStores] = useState([]);
    return (
      <Formik>
        <Form>
          <Stack rowGap={1}>
            <Field name="category">
              {(props) => {
                const { field, meta } = props;
                return (
                  <TextField
                    variant="outlined"
                    {...field}
                    label="Category"
                    helperText={meta.touched && meta.error}
                  />
                );
              }}
            </Field>
            <Select
              size="small"
              value={product_type}
              onChange={(e) => setProductType(e.target.value)}
            >
              <MenuItem value={"Good"}>GOOD</MenuItem>
              <MenuItem value={"Service"}>SERVICE</MenuItem>
            </Select>
          </Stack>
        </Form>
      </Formik>
    );
  };

  return (
    <Stack rowGap={2}>
      <Stack
        display={"flex"}
        borderRadius={4}
        border={"1px solid gray"}
        p={2}
        rowGap={2}
      >
        <Typography fontWeight={"bold"} variant="body1" color={"primary"}>
          Product Categories
        </Typography>
        <Divider />
        <Box display={"flex"}>
          <Button
            variant="contained"
            size="small"
            startIcon={<Add />}
            onClick={() => setOpenCreate(!openCreate)}
          >
            Category
          </Button>
        </Box>
        {openCreate && (
          <Collapse in={openCreate}>
            <CreateCategory />
          </Collapse>
        )}

        <List dense>
          {isSuccess &&
            data.map((cat) => <Category key={cat.id} category={cat} />)}
        </List>
      </Stack>
    </Stack>
  );
};
