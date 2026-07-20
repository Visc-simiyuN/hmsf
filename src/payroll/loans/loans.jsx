// loans list, disable, enable for a particular month
import { Box, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useGetLoansQuery } from "../../redux/api/datafetch";

// record mannual repayments, pause, delete loans
const Loans = () => {
  const { isLoading, isSuccess, data, isError, error } = useGetLoansQuery(
    null,
    { pollingInterval: 20000 }
  );

  const cols = [
    {
      field: "loan_number",
      headerName: "Loan #",
      flex: 1,
      valueGetter: (value, row) => value.toUpperCase(),
    },
    {
      field: "user",
      headerName: "User",
      flex: 2,
      valueGetter: (val, row) => {
        return `${row.user.first_name}  ${row.user.last_name}`;
      },
    },
    { field: "principle", headerName: "Principle", flex: 1 },
    {
      field: "loan_type",
      headerName: "Loan",
      flex: 1,
      valueGetter: (val, row) => {
        return val.loan_title;
      },
    },
    {
      field: "interest",
      headerName: "Interest",
      flex: 1,
      valueGetter: (val, row) => {
        return row.loan_type.interest;
      },
    },
    { field: "balance", headerName: "Balance", flex: 1 },

    {
      field: "status",
      headerName: "Status",
      flex: 1,
      valueGetter: (val, row) =>
        `${val[0].toUpperCase()}${val.substring(1).toLowerCase()}`,
    },
  ];

  return (
    <Box>
      {isError && (
        <Box
          display={"flex"}
          justifyContent={"center"}
          alignItems={"center"}
          p={4}
        >
          <Typography color={"textSecondary"}>{error}</Typography>
        </Box>
      )}
      {isSuccess && (
        <DataGrid
          disableColumnFilter
          disableColumnSorting
          disableColumnMenu
          getRowId={(row) => row.id}
          hideFooter
          loading={isLoading}
          rows={data}
          columns={cols}
          slotProps={{
            loadingOverlay: {
              variant: "skeleton",
              noRowsVariant: "skeleton",
            },
          }}
        />
      )}
    </Box>
  );
};
