import { Box, Typography, useTheme, styled, Modal } from "@mui/material";
export const StyledMessageBox = ({ text }) => {
  return (
    <Box display={"flex"} justifyContent={"center"} py={3}>
      <Typography color={"textSecondary"} variant="body2">
        {text}
      </Typography>
    </Box>
  );
};

export const StyledBasicModal = styled(Modal)(({ theme }) => ({
  zIndex: theme.zIndex.appBar - 1,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
}));
