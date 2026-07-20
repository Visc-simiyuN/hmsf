// rembursement and salary revision waiting rejection or approval

import { Tab, Tabs, Grid, Stack, Box, Typography } from "@mui/material";
import { a11yProps, CustomTabPanel } from "../../globalComponents/tabset";
import { useState } from "react";
import {
  useGetLoanRequestsQuery,
  useGetReimbursementClaimQuery,
  useGetSalaryReviewsQuery,
} from "../../redux/api/datafetch";
import { DataGrid } from "@mui/x-data-grid";
import { StyledMessageBox } from "../../globalComponents/components";

const Approvals = () => {
  const [value, setValue] = useState(0);

  const handleChange = (e, v) => {
    setValue(v);
  };
  return (
    <Stack rowGap={1} mt={2}>
      <Tabs value={value} onChange={handleChange}>
        <Tab label="Loans" {...a11yProps(0)} />
        <Tab label="Reimbursement" {...a11yProps(1)} />
        <Tab label="Salary review" {...a11yProps(2)} />
      </Tabs>
      <CustomTabPanel value={value} index={0}>
        <LoanRequests />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Reimbursement />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <SalaryReview />
      </CustomTabPanel>
    </Stack>
  );
};

const LoanRequests = () => {
  const { isLoading, isSuccess, data, isError, error } =
    useGetLoanRequestsQuery(null, { pollingInterval: 20000 });

  const cols = [
    {
      field: "req_number",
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

    {
      field: "status",
      headerName: "Status",
      flex: 1,
      valueGetter: (val, row) =>
        `${val[0].toUpperCase()}${val.substring(1).toLowerCase()}`,
    },
  ];

  if (isLoading) {
    return <StyledMessageBox text={"Loading ..."} />;
  } else if (isError) {
    return <StyledMessageBox text={"Error loading resources"} />;
  } else if (isSuccess) {
    return Boolean(data.length) ? (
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
    ) : (
      <StyledMessageBox text={"Loan requests will appear here"} />
    );
  }
};

const Reimbursement = () => {
  const { isLoading, isSuccess, data, isError, error } =
    useGetReimbursementClaimQuery(null, { pollingInterval: 20000 });

  const cols = [
    {
      field: "employee",
      headerName: "Employee",
      flex: 1,
      valueGetter: (val, row) => {
        return `${val.first_name}  ${val.last_name}`;
      },
    },
    {
      field: "component",
      headerName: "Type",
      flex: 1,
      valueGetter: (val, row) => val.component_title,
    },
    {
      field: "message",
      headerName: "Message",
      flex: 2,
    },
    {
      field: "status",
      headerName: "Status",
    },
  ];

  if (isLoading) {
    return <StyledMessageBox text={"Loading ..."} />;
  } else if (isError) {
    return <StyledMessageBox text={"Error loading resources"} />;
  } else if (isSuccess) {
    return Boolean(data.length) ? (
      <DataGrid
        disableColumnFilter
        disableColumnSorting
        disableColumnMenu
        showCellVerticalBorder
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
    ) : (
      <StyledMessageBox text={"Reimbursement requests will appear here"} />
    );
  }
};
const SalaryReview = () => {
  const { isLoading, isSuccess, data, isError, error } =
    useGetSalaryReviewsQuery(null, { pollingInterval: 20000 });

  const cols = [
    {
      field: "employee",
      headerName: "Employee",
      flex: 2,
      valueGetter: (val, row) => {
        return `${val.first_name}  ${val.last_name}`;
      },
    },
    {
      field: "message",
      headerName: "Message",
      flex: 1,
    },
    {
      field: "review_date",
      headerName: "Review date",
      flex: 1,
    },
    {
      field: "review_message",
      headerName: "Reply",
      flex: 1,
    },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
      valueGetter: (val, row) => {
        if (row.reviewed && !row.approved) {
          return "Rejected";
        } else if (!row.reviewed && !row.approved) {
          return "Pending";
        } else if (row.reviewed && row.approved) {
          return "Approved";
        } else {
          return "Pending";
        }
      },
    },
  ];
  if (isLoading) {
    return <StyledMessageBox text={"Loading ..."} />;
  } else if (isError) {
    return <StyledMessageBox text={"Error loading resources"} />;
  } else if (isSuccess) {
    return Boolean(data.length) ? (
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
    ) : (
      <StyledMessageBox text={"Salary review requests will appear here"} />
    );
  }
};

export default Approvals;
