import { Box, Drawer, styled } from "@mui/material";

export const StyledDrawer = styled(Drawer)(({ theme }) => ({
  flexShrink: 0,
  minWidth: "50%",
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  zIndex: theme.zIndex.appBar - 1,
}));

export const StyledBox = styled(Box)(({ theme }) => ({
  display: "flex",
  position: "relative",
  padding: 2,
  top: theme.mixins.toolbar.minHeight,
}));
