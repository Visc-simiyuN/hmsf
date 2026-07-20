import { Typography, Box, useTheme, Zoom } from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateMessage } from "../redux/main";

const MainAlertComponent = () => {
  const theme = useTheme();
  const dispatch = useDispatch();

  const message = useSelector((state) => state.main.message);
  const [z, setZ] = useState(theme.zIndex.modal + 1);

  const closeMessage = () => {
    dispatch(updateMessage(null));
  };

  useEffect(() => {
    setTimeout(() => {
      dispatch(updateMessage(null));
    }, 5000);
  }, [message]);

  return (
    <Box
      display={message ? "flex" : "none"}
      bgcolor={
        message?.level == 0
          ? theme.palette.error.light
          : message?.level == 1
          ? theme.palette.warning.light
          : theme.palette.success.light
      }
      width={"50%"}
      minWidth={"20%"}
      position={"absolute"}
      top={"10%"}
      p={1}
      left={"25%"}
      mx={"auto"}
      alignItems={"center"}
      justifyContent={"space-between"}
      borderRadius={theme.shape.borderRadius - 2}
      zIndex={z}
    >
      <Zoom in={true}>
        <Typography
          color={theme.palette.common.white}
          variant="subtitle2"
          mx={"auto"}
        >
          {message?.text}
        </Typography>
      </Zoom>
    </Box>
  );
};

export { MainAlertComponent };
