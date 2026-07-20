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
import { orange } from "@mui/material/colors";
import { Deck } from "@mui/icons-material";

const Shadelist = ({ values }) => {
  const theme = useTheme();
  const { setValue, loadChairs, shades } = values;
  const dispatch = useDispatch();
  const handleShadeClick = (item) => {
    dispatch(updateStation(item));
    setValue(0);
    loadChairs(item.id);
  };

  return (
    <Grid
      bgcolor={theme.palette.secondary.light}
      container
      spacing={2}
      p={2}
      columns={{ xs: 6, sm: 6, md: 9, lg: 12, xl: 12 }}
    >
      {shades.map((item) => {
        return (
          <Grid item xs={3} key={item.id}>
            <CardActionArea
              onClick={() => {
                handleShadeClick(item);
              }}
            >
              <Card>
                <CardHeader
                  title={
                    <Typography color={"textSecondary"}>
                      {`Shade ${item.station_title}`}
                    </Typography>
                  }
                  avatar={<Deck fontSize="large" color="primary" />}
                />
              </Card>
            </CardActionArea>
          </Grid>
        );
      })}
    </Grid>
  );
};

export default Shadelist;
