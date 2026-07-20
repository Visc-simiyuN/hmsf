import {
  Avatar,
  Card,
  CardActionArea,
  CardHeader,
  Grid,
  Typography,
  useTheme,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { updateStation } from "../redux/restaurant";
import { TableRestaurant } from "@mui/icons-material";

const Tablelist = ({ values }) => {
  const theme = useTheme();
  const { setValue, tables, loadChairs } = values;
  const dispatch = useDispatch();
  const handleTableClick = (item) => {
    dispatch(updateStation(item));
    loadChairs(item.id);
    setValue(0);
  };

  return (
    <Grid
      container
      spacing={1}
      p={1}
      bgcolor={theme.palette.secondary.light}
      columns={{ xs: 9, sm: 9, md: 12, lg: 12, xl: 15 }}
    >
      {tables.map((item) => {
        return (
          <Grid item xs={3} key={item.id}>
            <CardActionArea
              onClick={() => {
                handleTableClick(item);
              }}
            >
              <Card>
                <CardHeader
                  title={
                    <Typography fontWeight={"bold"} color={"textSecondary"}>
                      {`Table ${item.station_title}`}
                    </Typography>
                  }
                  avatar={<TableRestaurant color="primary" fontSize="large" />}
                />
              </Card>
            </CardActionArea>
          </Grid>
        );
      })}
    </Grid>
  );
};

export default Tablelist;
