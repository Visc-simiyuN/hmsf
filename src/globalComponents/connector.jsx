import { StepConnector, stepConnectorClasses, styled } from "@mui/material";

export const ColoredConnector = styled(StepConnector)(() => ({
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: "#3f51b5",
      borderTopWidth: 2,
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: "#3f51b5",
      borderTopWidth: 2,
    },
  },
}));
