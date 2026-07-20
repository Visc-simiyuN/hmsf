import {
  ChairOutlined,
  Menu as MenuIcon,
  Home,
  ArrowBack,
} from "@mui/icons-material";
import {
  Badge,
  Box,
  Button,
  Divider,
  FormControl,
  FormControlLabel,
  Grid,
  IconButton,
  InputLabel,
  ListItemButton,
  ListItemText,
  MenuItem,
  Select,
  Slide,
  Stack,
  Switch,
  Tab,
  Tabs,
  Typography,
  useTheme,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import {
  updateSection,
  updateSelectedChairs,
  updateMessage,
  updateStation,
} from "../redux/restaurant";
import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import Tablelist from "./tableview";
import Shadelist from "./shadeview";
import AccommodationHeader from "./Administrator/accommodation";
import { a11yProps, CustomTabPanel } from "../globalComponents/tabset";
import { StyledMessageBox } from "../globalComponents/components";
import {
  useGetHotelStationsQuery,
  useGetHotelSectionsQuery,
  useLazyGetStationChairsQuery,
  useLazyGetPosProductsQuery,
  useGetStationChairsQuery,
} from "../redux/api/datafetch";
import Foodlist from "./foodlist";

const MainMenu = ({ station, goBack, goHome }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const current_user = useSelector((state) => state.restaurant.user);
  const { selected_section: section, selected_chairs } = useSelector(
    (state) => state.restaurant
  );
  const pos = location.state;
  const [multi, setMulti] = useState(false);
  const [value, setValue] = useState(0);
  const [lock, setLock] = useState(false);
  const { chairs } = station;

  const handleSeatClick = (chair) => {
    if (multi) {
      const chair_exists = selected_chairs.some(
        (selected_chair) => selected_chair.id == chair.id
      );
      if (chair_exists) {
        const newSeats = selected_chairs.filter((ch) => ch.id != chair.id);
        dispatch(updateSelectedChairs(newSeats));
      } else {
        dispatch(updateSelectedChairs([...selected_chairs, chair]));
      }
    } else {
      dispatch(updateSelectedChairs([chair]));
    }
  };

  return (
    <Stack rowGap={1}>
      <Stack>
        <Box
          display={"flex"}
          justifyContent={"space-between"}
          alignItems={"start"}
        >
          <Box display={"flex"} columnGap={2}>
            <Button onClick={() => goHome()}>
              <Typography
                variant="button"
                color={"primary"}
                fontWeight={"bold"}
                style={{ textDecoration: "underline" }}
              >
                SECTIONS
              </Typography>
            </Button>
            <Button onClick={() => goBack()}>
              <Typography
                variant="button"
                color={"primary"}
                fontWeight={"bold"}
                style={{ textDecoration: "underline" }}
              >
                STATIONS
              </Typography>
            </Button>
          </Box>
          <Stack display={"flex"} rowGap={0.5}>
            <Box
              display={"flex"}
              justifyContent={"flex-end"}
              alignItems={"center"}
            >
              <Typography
                variant="button"
                color={"primary"}
                fontWeight={"bold"}
              >
                {lock
                  ? `${station.station_category} ${station.station_title}`
                  : `${section.section_name} : ${station.station_category} ${station.station_title}`}
              </Typography>
            </Box>
            <Box
              display={"flex"}
              width={"fit-content"}
              ml={"auto"}
              my={1}
              justifyContent={"end"}
              columnGap={2}
            >
              {chairs.map((chair) => {
                const is_selected = selected_chairs.some(
                  (sel_chair) => sel_chair.id == chair.id
                );
                return (
                  <Badge
                    badgeContent={chair.chair}
                    key={chair.id}
                    color={is_selected ? "secondary" : "primary"}
                  >
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={() => handleSeatClick(chair)}
                    >
                      <ChairOutlined
                        fontSize="small"
                        color={is_selected ? "secondary" : "primary"}
                      />
                    </IconButton>
                  </Badge>
                );
              })}
              <FormControlLabel
                style={{
                  color: theme.palette.primary.dark,
                  fontWeight: "bold",
                }}
                value={multi}
                onChange={(e) => setMulti(e.target.checked)}
                control={<Switch size="small" />}
              />
            </Box>
          </Stack>
        </Box>
      </Stack>
      <Divider />
      <Foodlist />
    </Stack>
  );
};

export default function RestaurantMenu() {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { rtk_params } = useSelector((state) => state.commons);
  const section = useSelector((state) => state.restaurant.selected_section);
  const [value, setValue] = useState(0);
  const [selectedSection, setSelectedSection] = useState(null);

  const { data, isSuccess, isLoading, isError, error } =
    useGetHotelSectionsQuery(undefined, rtk_params);

  const handleSectionClick = (section) => {
    dispatch(updateSection(section));
    setSelectedSection(section);
    setValue(1);
  };

  const handleBack = () => setValue(0);

  return (
    <Stack rowGap={1} mt={1} px={1}>
      <Box
        display={"flex"}
        p={2}
        borderRadius={theme.shape.borderRadius}
        justifyContent={"center"}
        bgcolor={theme.palette.secondary.light}
      >
        <Typography fontWeight={"bold"} color={"primary"}>
          RESTAURANT
        </Typography>
      </Box>
      <Divider />
      <CustomTabPanel value={value} index={0}>
        <Typography fontWeight={"bold"} color={"primary"}>
          Sections
        </Typography>
        {isSuccess && Boolean(data.length) ? (
          <Grid container spacing={1}>
            {data.map((section) => {
              return (
                <Grid item xs={4} key={section.id}>
                  <ListItemButton
                    onClick={() => handleSectionClick(section)}
                    style={{
                      backgroundColor: theme.palette.secondary.main,
                      borderRadius: theme.shape.borderRadius,
                    }}
                  >
                    <ListItemText
                      primary={section.section_name}
                      secondary={"section name"}
                    />
                  </ListItemButton>
                </Grid>
              );
            })}
          </Grid>
        ) : (
          <StyledMessageBox text="Sections will appear here" />
        )}
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        {Boolean(selectedSection) && (
          <Stations section={selectedSection} goBack={handleBack} />
        )}
      </CustomTabPanel>
    </Stack>
  );
}

const Stations = ({ section, goBack }) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const [value, setValue] = useState(0);
  const [direction, setDirection] = useState("left");
  const [selectedStation, setSelectedStation] = useState(null);
  const { stations } = section;
  const tables = [];
  const shades = [];

  stations.forEach((station) => {
    if (station.station_category == "Table") {
      tables.push(station);
    } else {
      shades.push(station);
    }
  });

  const handleStationClick = (station) => {
    setSelectedStation(station);
    dispatch(updateStation(station));
    setValue(1);
  };

  const handleGoBack = () => {
    setDirection("right");
    setValue(0);
  };

  return (
    <Box>
      <CustomTabPanel value={value} index={0}>
        <Slide direction={direction} in={true}>
          <Stack rowGap={1}>
            <Box
              display={"flex"}
              alignItems={"center"}
              justifyContent={"start"}
              columnGap={2}
            >
              <IconButton size="small" onClick={() => goBack()}>
                <ArrowBack />
              </IconButton>
              <Typography color={"primary"} fontWeight={"bold"}>
                STATIONS
              </Typography>
            </Box>
            <Divider />
            <Typography color={"primary"} fontWeight={"bold"}>
              Tables
            </Typography>
            {Boolean(tables.length) ? (
              <Grid container spacing={1}>
                {tables.map((table) => {
                  return (
                    <Grid item xs={4} key={table.id}>
                      <ListItemButton
                        onClick={() => {
                          handleStationClick(table);
                        }}
                        style={{
                          backgroundColor: theme.palette.secondary.main,
                          borderRadius: theme.shape.borderRadius,
                        }}
                      >
                        <ListItemText
                          primary={table.station_title}
                          secondary={"table name"}
                        />
                      </ListItemButton>
                    </Grid>
                  );
                })}
              </Grid>
            ) : (
              <StyledMessageBox
                text={"There are no tables under this section"}
              />
            )}
            <Typography color={"primary"} fontWeight={"bold"}>
              Shades
            </Typography>
            {Boolean(shades.length) ? (
              <Grid container spacing={1}>
                {shades.map((shade) => {
                  return (
                    <Grid item xs={4} key={shade.id}>
                      <ListItemButton
                        onClick={() => {
                          handleStationClick(shade);
                        }}
                        style={{
                          backgroundColor: theme.palette.secondary.main,
                          borderRadius: theme.shape.borderRadius,
                        }}
                      >
                        <ListItemText
                          primary={shade.station_title}
                          secondary={"shade name"}
                        />
                      </ListItemButton>
                    </Grid>
                  );
                })}
              </Grid>
            ) : (
              <StyledMessageBox
                text={"There are no shades under this section"}
              />
            )}
          </Stack>
        </Slide>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        {Boolean(selectedStation) && (
          <MainMenu
            station={selectedStation}
            goBack={handleGoBack}
            goHome={goBack}
          />
        )}
      </CustomTabPanel>
    </Box>
  );
};
