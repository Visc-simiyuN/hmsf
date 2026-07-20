import { createSlice } from "@reduxjs/toolkit";
const init = {
  accounts: [
    {
      id: 0,
      account_type: "Bank Account",
      account_name: "KCB",
      account_number: "121545484",
      description: "Savings and tendering",
      account_balance: "305250",
    },
    {
      id: 1,
      account_type: "Mobile",
      account_name: "Mpesa Till",
      account_number: "121545484",
      description: "Savings and tendering",
      account_balance: "305250",
    },
  ],
  account_types: [
    "Cash Account",
    "Bank Account",
    "Credit card",
    "Mobile Money Account",
  ],
  expenses: [],
  expense_types: [
    "Expense",
    "Vendor advance",
    "Customer refund",
    "Vendor payment",
    "To another account",
    "Sales expenses",
    "Credit note refund",
    "Payment refund",
    "Employee reembursement",
  ],
  sales: [],
  invoices: [],
  bills: [],
  quotes: [],
  orders: [],
  vendors: [],
  customers: [],
  fees: [
    {
      id: 0,
      fee_title: "Transport fee",
      fee_amount: 32000,
      course: "",
      category: "General",
      fixed_amount: "",
      distribution_balance: 0,
    },
    {
      id: 1,
      fee_title: "Trip fee",
      fee_amount: 32000,
      course: "",
      category: "Course",
      fixed_amount: "",
      distribution_balance: 0,
    },
    {
      id: 2,
      fee_title: "Special Lunch fee",
      fee_amount: 32000,
      course: "",
      category: "Special",
      fixed_amount: "",
      distribution_balance: 0,
    },
  ],
  transactions: [
    {
      id: 1,
      date: "12 Jul 2024",
      time: "12:06",
      transaction_ref: "MKS458",
      paid_by: "Amos Osama",
      student: "Clinton Osama",
      mode: "type",
      amount: "10000",
      payment_ref: "sh-01",
      allocated: "0",
      comment: "cash payment",
    },
    {
      id: 2,
      date: "12 Jul 2024",
      time: "12:06",
      transaction_ref: "MCS458",
      paid_by: "Kagame Kipsalei",
      student: "Clinton Kwalia",
      mode: "type",
      amount: "10000",
      payment_ref: "sh-02",
      allocated: "0",
      comment: "cash payment",
    },
  ],
  vehicles: [],
  income_types: [
    "Customer advance",
    "Customer payment",
    "Sales without invoices",
    "From another account",
    "Interest income",
    "Other Income",
    "Expense refund",
    "Deposit from other account",
    "Owner contribution",
    "Vendor credit refund",
    "Vendor pay refund",
  ],
  expense_types: [
    "Expense",
    "Vendor advance",
    "Customer refund",
    "Vendor payment",
    "To another account",
    "Sales expenses",
    "Credit note refund",
    "Payment refund",
    "Employee reembursement",
  ],
  purchases_drawer: "purchase",

  //context
  account_types: [
    "Cash Account",
    "Bank Account",
    "Credit card",
    "Mobile Money Account",
  ],
  voteheaads: [
    "Games",
    "Tuition",
    "Construction",
    "Boarding",
    "Lunch",
    "Caution",
  ],
  employees: [],
  activeStep: 0,
  steps: ["Basic", "Emergency contact", "Previous employment", "Deployment"],
  sale_tab_number: 0,
  new_employee_template: {
    id: Math.floor(Math.random() * 1000),
    image: null,
    emp_number: "",
    first_name: "",
    middle_name: "",
    last_name: "",
    id_number: "",
    date_of_birth: "",
    gender: null,
    religion: null,
    email: "",
    primary_phone: "",
    secondary_phone: "",
    emergency_first_name: "",
    emergency_last_name: "",
    emergency_phone: "",
    previous_institution: "",
    remarks: "",
  },

  //customers
  current_customer: null,
  customers: [
    {
      first_name: "Victor",
      middle_name: "Alison",
      last_name: "Simiyu",
    },
  ],

  current_vendor: null,
  vendors: [],
  transactions: [],
  current_invoice: null,
};

const accountsSlice = createSlice({
  name: "accounts",
  initialState: init,
  reducers: {
    updateCurrentInvoice: (state, { payload }) => {
      state.current_invoice = payload;
    },
    updatePurchaseDrawer: (state, { payload }) => {
      state.purchases_drawer = payload;
    },
    updateSaleTabNumber: (state, { payload }) => {
      state.sale_tab_number = payload;
    },
    addExpense: (state, { payload }) => {
      state.expenses.length > 0
        ? (state.expenses = [...state.expenses, payload])
        : (state.expenses = [payload]);
    },
    addSale: (state, { payload }) => {
      state.sales.length > 0
        ? (state.sales = [...state.sales, payload])
        : (state.sales = [payload]);
    },
    addBill: (state, { payload }) => {
      state.bills.length > 0
        ? (state.bills = [...state.bills, payload])
        : (state.bills = [payload]);
    },
    addInvoice: (state, { payload }) => {
      state.invoices.length > 0
        ? (state.invoices = [...state.invoices, payload])
        : (state.invoices = [payload]);
    },
    addQuote: (state, { payload }) => {
      state.quotes.length > 0
        ? (state.quotes = [...state.quotes, payload])
        : (state.quotes = [payload]);
    },
    addOrder: (state, { payload }) => {
      state.orders.length > 0
        ? (state.orders = [...state.orders, payload])
        : (state.orders = [payload]);
    },
    addAccount: (state, { payload }) => {
      state.accounts.length > 0
        ? (state.accounts = [...state.accounts, payload])
        : (state.accounts = [payload]);
    },
    addTransaction: (state, { payload }) => {
      state.transactions = [...state.transactions, payload];
    },
    addFee: (state, { payload }) => {
      state.fees = [...state.fees, payload];
    },
    addVehicle: (state, { payload }) => {
      state.vehicles = [...state.vehicles, payload];
    },
    addVendor: (state, { payload }) => {
      state.vendors = [...state.vendors, payload];
    },
    addCustomer: (state, { payload }) => {
      state.customers.length > 0
        ? (state.customers = [...state.customers, payload])
        : (state.customers = [payload]);
    },
  },
});

export default accountsSlice.reducer;
export const {
  addAccount,
  addBill,
  addFee,
  addInvoice,
  addOrder,
  addExpense,
  addQuote,
  addSale,
  addTransaction,
  addVehicle,
  addVendor,
  addCustomer,
  updatePurchaseDrawer,
  updateSaleTabNumber,
  updateCurrentInvoice,
} = accountsSlice.actions;

export const transactionsSelector = (state) => state.accounts.transactions;
