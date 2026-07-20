import { styled, useTheme, Drawer as MuiDrawer } from "@mui/material";

const DRAWER_FULL_WIDTH = 240;
const DRAWER_COLLAPSED_WIDTH = 64;

const openedMixin = (theme) => ({
  width: DRAWER_FULL_WIDTH,
  transition: theme.transition.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme) => ({
  width: DRAWER_COLLAPSED_WIDTH,
  transition: theme.transition.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
});

export const StyledDrawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  width: DRAWER_FULL_WIDTH,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  ...(open && {
    ...openedMixin(theme),
    "& .MuiDrawer-Paper": closedMixin(theme),
  }),
}));
