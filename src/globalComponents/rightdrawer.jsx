import { Box, Divider, Grow, IconButton, TextField } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { openSecondaryDrawer } from "../redux/commons";
import { StyledBox, StyledDrawer } from "../accounts/components";
import {
  NewBill,
  NewExpense,
  NewOrder,
  NewVendor,
} from "../accounts/purchases";
import {
  InvoiceView,
  NewCustomer,
  NewInvoice,
  NewQuote,
  NewSale,
} from "../accounts/sales";
import { ArrowForward, ArrowRight } from "@mui/icons-material";
import { NewApplicant, NewEmployee } from "../people/people";
import { CreatePOS, CreateStore } from "../inventory/home";
import {
  CreateDepartment,
  CreateDesignation,
  CreateTerm,
} from "../initializer/home";
import { CreateSalaryComponent } from "../payroll/settings/salary_components";
import { CreateLeaveType, NewLeave } from "../people/leave";
import { OrderViewer } from "../hotel/Administrator/orders";
import { updatePurchaseDrawer } from "../redux/accounts";
import { useState } from "react";
import { useLocation } from "react-router";
import { AccountsOrderViewer } from "../accounts/orders";
import { CreateAccount } from "../accounts/accounts";
import { CreateProduct } from "../inventory/storeview";

export const RightDrawer = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const { secondaryDrawer } = useSelector((state) => state.commons);
  const content = useSelector((state) => state.accounts.purchases_drawer);

  const handleClose = () => {
    dispatch(updatePurchaseDrawer(""));
    dispatch(openSecondaryDrawer(false));
  };

  const is_accounts = location.pathname.includes("accounts");
  const is_restaurant = location.pathname.includes("hotel");
  return (
    <StyledDrawer
      variant="persistent"
      onClose={handleClose}
      open={secondaryDrawer}
      anchor="right"
    >
      <StyledBox
        display="flex"
        flexDirection={"column"}
        mt={1}
        role="presentation"
        width={"50vw"}
        minWidth={"50vw%"}
        rowGap={1}
      >
        <Box display={"flex"}>
          <IconButton size="small" onClick={handleClose}>
            <ArrowForward color="primary" />
          </IconButton>
        </Box>
        <Divider />

        <Grow in={true}>
          <Box>
            {content == "create_account" && <CreateAccount />}
            {content == "purchase" && <NewExpense />}
            {content == "order" && <NewOrder />}
            {content == "bill" && <NewBill />}
            {content == "sale" && <NewSale />}
            {content == "quote" && <NewQuote />}
            {content == "invoice" && <NewInvoice />}
            {content == "invoice_view" && <InvoiceView />}
            {content == "customer" && <NewCustomer />}
            {content == "employee" && <NewEmployee />}
            {content == "vendor" && <NewVendor />}
            {content == "applicant" && <NewApplicant />}
            {content == "createStore" && <CreateStore />}
            {content == "createPOS" && <CreatePOS />}
            {content == "createProduct" && <CreateProduct />}
            {content == "department" && <CreateDepartment />}
            {content == "designation" && <CreateDesignation />}
            {content == "createsalarycomponent" && <CreateSalaryComponent />}
            {content == "terms" && <CreateTerm />}
            {content == "leavetype" && <CreateLeaveType />}
            {content == "newleave" && <NewLeave />}
            {content == "sales_order" && is_accounts && <AccountsOrderViewer />}
            {content == "sales_order" && is_restaurant && <OrderViewer />}
          </Box>
        </Grow>
      </StyledBox>
    </StyledDrawer>
  );
};
