import { styled } from "@mui/material";

export default function UploadButton(props) {
  const { multiple, allowed_extensions } = props.values;
  return <VisuallyHiddenInput type="file" />;
}

export const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(10%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
  border: "2px solid grey",
});
