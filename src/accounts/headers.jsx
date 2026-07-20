import { Avatar, Box, Chip, Divider, Stack, Typography } from "@mui/material";
import { useGetCompanyQuery } from "../redux/api/datafetch";

const CommonHeaders = () => {
  const {
    isSuccess,
    isLoading,
    data: company,
    isError,
    error,
  } = useGetCompanyQuery(1);

  if (isSuccess && Boolean(Object.entries(company).length)) {
    return (
      <Stack display={"flex"} alignItems={"center"} rowGap={0.5}>
        <Box display={"flex"} justifyContent={"center"}>
          <Avatar
            style={{ borderRadius: 10, height: 100, width: 100 }}
            src={company?.profile_image}
            alt="image"
          />
        </Box>
        <Typography color="primary" fontWeight={"bold"} fontSize={"large"}>
          {company?.company_name}
        </Typography>
        <Typography fontWeight={"bold"} color="primary" variant="body2">
          P.O Box {company?.postal_code}
        </Typography>
        <Typography fontWeight={"bold"} color="primary" variant="body2">
          Tel : {company?.primary_contact}
        </Typography>
        <Typography fontWeight={"bold"} color="primary" variant="body2">
          {company?.email}
        </Typography>
        <Divider />
      </Stack>
    );
  } else {
    return (
      <Typography>
        You are missing headers. Configure company details!
      </Typography>
    );
  }
};

export default CommonHeaders;
