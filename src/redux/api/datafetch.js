import { Api } from "@mui/icons-material";
import { argsEqual } from "@mui/x-data-grid/hooks/utils/useGridSelector";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const enhancedBaseQuery = async (args, api, extras) => {
  const domain_obj = api.getState().commons.currentDomain;
  const baseUrl = Boolean(domain_obj)
    ? `http://${domain_obj}:8000`
    : "http://localhost:8000";

  const enhancedBQ = fetchBaseQuery({
    baseUrl,
    prepareHeaders: (headers) => {
      return headers;
    },
  });

  return enhancedBQ(args, api, extras);
};

export const peopleApi = createApi({
  reducerPath: "people",
  refetchOnFocus: true,
  baseQuery: enhancedBaseQuery,
  tagTypes: [
    "users",
    "profile",
    "account",
    "account_type",
    "company",
    "payrun",
    "payroll",
    "loan",
    "bills",
    "loan_request",
    "salary_review",
    "reimbursement",
    "payment_modes",
    "payment_mode",
    "transaction",
    "salary_components",
    "department",
    "designation",
    "term",
    "leave",
    "leave_category",
    "leave_type",
    "applicant",
    "store",
    "pos",
    "section",
    "station",
    "chairs",
    "product",
    "floor",
    "section",
    "stack",
    "shelf",
    "location",
    "stock",
    "sale_order",
    "sale_order_items",
    "vendor",
    "customers",
    "invoice",
    "order_invoice",
    "order_payments",
    "company_preference",
    "product_category",
    "store_product_logs",
    "store_item_logs",
    "attendance",
    "income",
    "purchase_orders",
    "store_items",
    "items",
    "store_product",
    "product_store_products",
    "product_batch",
    "work_calendar",
    "product_store_batch",
    "leave_configs",
    "holiday",
    "shift",
    "leave_balances",
    "payroll_preferences",
    "statutory_components",
    "deductions",
    "tax",
    "payroll_departments",
  ],
  endpoints: (build) => ({
    //GETTERS

    //people
    getPeople: build.query({
      query: () => "people/users",
      providesTags: ["users"],
    }),
    updatePeople: build.mutation({
      query: (data) => ({
        url: `/people/users/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["users", "profile"],
    }),
    getProfile: build.query({
      query: (id) => `people/profiles/${id}/`,
      providesTags: ["profile"],
    }),
    updateProfile: build.mutation({
      query: (data) => {
        const formData = new FormData();
        Object.entries(data.body).forEach((ele) =>
          formData.append(ele[0], ele[1])
        );

        return {
          url: `/people/profiles/${data.id}/`,
          method: "PATCH",
          body: formData,
        };
      },
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["users", "profile"],
    }),
    getApplicants: build.query({
      query: () => "people/applicants/",
      providesTags: ["applicant"],
    }),
    getVendors: build.query({
      query: () => "people/vendors/",
      providesTags: ["vendor"],
    }),
    addVendor: build.mutation({
      query: (data) => ({
        url: "/people/vendors/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["vendor"],
    }),
    updateVendorProfile: build.mutation({
      query: (data) => ({
        url: `/people/vendors/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["vendor"],
    }),
    getCustomers: build.query({
      query: () => "people/customers/",
      providesTags: ["customers"],
    }),
    addCustomer: build.mutation({
      query: (data) => ({
        url: "/people/customers/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["customers"],
    }),
    updateCustomerProfile: build.mutation({
      query: (data) => ({
        url: `/people/customers/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["customers"],
    }),
    getGroups: build.query({
      query: () => "people/groups",
    }),
    getLeaveTypes: build.query({
      query: () => "/people/leave_types/",
      providesTags: ["leave_type"],
    }),
    getWeekDays: build.query({
      query: () => "/people/week_days/",
    }),
    getMonths: build.query({
      query: () => "/people/months/",
    }),
    getLeaveBalancePolicy: build.query({
      query: () => "/people/leave_balance_policy/",
      providesTags: ["balance_policy"],
    }),
    getLeaveBalance: build.query({
      query: (data) => ({
        url: "/people/leave_balance/",
        params: data,
      }),
      providesTags: ["leave_balances"],
    }),
    updateLeaveBalance: build.mutation({
      query: (data) => ({
        url: `/people/leave_balance/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["leave_balances"],
    }),
    addBalancePolicy: build.mutation({
      query: (data) => ({
        url: "/people/leave_balance_policy/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["balance_policy"],
    }),
    getWorkCalendar: build.query({
      query: () => "/people/work_calendar/",
      providesTags: ["work_calendar"],
    }),
    updateWorkCalendar: build.mutation({
      query: (data) => ({
        url: `/people/work_calendar/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["work_calendar"],
    }),
    getShifts: build.query({
      query: () => "/people/shifts/",
      providesTags: ["shift"],
    }),
    getHolidays: build.query({
      query: () => "/people/holidays/",
      providesTags: ["holiday"],
    }),
    addHoliday: build.mutation({
      query: (data) => ({
        url: "/people/holidays/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["holiday"],
    }),
    getAttendance: build.query({
      query: (date) => ({
        url: "/people/attendance/",
        params: { date: date },
      }),
      providesTags: ["attendance"],
    }),
    getPersonalAttendance: build.query({
      query: (user_id) => `/people/personal_attendance/${user_id}`,
      providesTags: ["attendance"],
    }),
    addPersonalAttendance: build.mutation({
      query: (data) => ({
        url: "/people/personal_attendance/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["attendance"],
    }),
    addAttendance: build.mutation({
      query: (data) => ({
        url: "/people/attendance/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["attendance"],
    }),

    getEmploymentTerms: build.query({
      query: () => "people/terms/",
      providesTags: ["term"],
    }),
    getLeaves: build.query({
      query: () => "people/leaves/",
      providesTags: ["leave"],
    }),
    addLeave: build.mutation({
      query: (data) => ({
        url: "people/leaves/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["leave"],
    }),
    getLeaveCategories: build.query({
      query: () => "people/leave_categories/",
      providesTags: ["leave_category"],
    }),
    getLeaveConfigs: build.query({
      query: () => "people/leave_configs/",
      providesTags: ["leave_configs"],
    }),
    updateLeaveConfigs: build.mutation({
      query: (data) => ({
        url: `people/leave_configs/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["leave_configs"],
    }),
    addLeaveCategory: build.mutation({
      query: (data) => ({
        url: "people/leave_categories/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["leave_category"],
    }),
    getPeopleConfigs: build.query({
      query: () => "people/people_configs",
      providesTags: ["people_configs"],
    }),
    updatePeopleConfigs: build.mutation({
      query: (data) => ({
        url: `people/people_configs/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["people_configs"],
    }),
    // accounts
    getAccounts: build.query({
      query: () => "/accounts/accounts/",
      providesTags: ["account"],
    }),
    getAccountTypes: build.query({
      query: () => "/accounts/account_types/",
      providesTags: ["account_type"],
    }),
    addAccount: build.mutation({
      query: (data) => ({
        url: "/accounts/accounts/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["account"],
    }),
    getPaymentModes: build.query({
      query: () => "/accounts/payment_modes/",
      providesTags: ["payment_mode"],
    }),
    updatePaymentMode: build.mutation({
      query: (data) => ({
        url: `/accounts/payment_modes/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["payment_mode"],
    }),
    getInvoices: build.query({
      query: () => "/accounts/invoices/",
      providesTags: ["invoice"],
    }),
    addInvoice: build.mutation({
      query: (data) => ({
        url: "/accounts/invoices/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["invoice"],
    }),
    updateInvoice: build.mutation({
      query: (data) => ({
        url: `/accounts/invoices/${data.id}`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["invoice"],
    }),
    getQuotes: build.query({
      query: () => "/accounts/quotes/",
      providesTags: ["quote"],
    }),
    addQuote: build.mutation({
      query: (data) => ({
        url: "/accounts/quotes/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["quote"],
    }),
    updateQuote: build.mutation({
      query: (data) => ({
        url: `/accounts/quotes/${data.id}`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["quote"],
    }),
    getSales: build.query({
      query: () => "/accounts/sales",
    }),
    getAcountTransactions: build.query({
      query: (id) => `/accounts/account_transactions/${id}/`,
      providesTags: ["account_transaction"],
    }),
    getTransactions: build.query({
      query: () => "/accounts/transactions/",
      providesTags: ["transaction"],
    }),
    addTransaction: build.mutation({
      query: (data) => ({
        url: "/accounts/transactions/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["transaction", "order_payments", "account_transaction"],
    }),
    getBills: build.query({
      query: () => "/accounts/bills/",
      providesTags: ["bills"],
    }),
    addBill: build.mutation({
      query: (data) => ({
        url: "/accounts/bills/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["bills"],
    }),
    updateBill: build.mutation({
      query: (data) => ({
        url: `/accounts/bills/${data.id}`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["bills"],
    }),
    getOtherIncome: build.query({
      query: () => "/accounts/income/",
      providesTags: ["income"],
    }),
    updateOtherIncome: build.mutation({
      query: (data) => ({
        url: `/accounts/income/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["income"],
    }),
    addOtherIncome: build.mutation({
      query: (data) => ({
        url: "/accounts/income/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["income"],
    }),
    getOtherExpense: build.query({
      query: () => "/accounts/expense/",
      providesTags: ["expense"],
    }),
    updateOtherExpense: build.mutation({
      query: (data) => ({
        url: `/accounts/expense/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["expense"],
    }),
    addOtherExpense: build.mutation({
      query: (data) => ({
        url: "/accounts/expense/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["expense"],
    }),
    getSalesOrders: build.query({
      query: () => "/accounts/sales_orders/",
      providesTags: ["sale_order"],
    }),
    getSalesOrderDetails: build.query({
      query: (id) => ({
        url: "/accounts/order_details/",
        params: { order_id: id },
      }),
      providesTags: ["sale_order"],
    }),
    getSalesOrderInvoice: build.query({
      query: (order_id) => `/accounts/order_invoice/${order_id}/`,
      providesTags: ["order_invoice"],
    }),
    getSalesOrderPayments: build.query({
      query: (order_id) => `/accounts/order_payments/${order_id}/`,
      providesTags: ["order_payments"],
    }),
    addSalesOrder: build.mutation({
      query: (data) => ({
        url: "/accounts/sales_orders/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["sale_order"],
    }),
    updateSalesOrder: build.mutation({
      query: (data) => ({
        url: `/accounts/sales_orders/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["sale_order", "order_invoice", "invoice"],
    }),
    getSalesOrderItems: build.query({
      query: (order_id) => `/accounts/order_items/${order_id}/`,
      providesTags: ["sale_order_items"],
    }),
    getPurchaseOrders: build.query({
      query: () => "/accounts/purchase_orders/",
      providesTags: ["purchase_orders"],
    }),
    updatePurchaseOrder: build.mutation({
      query: (data) => ({
        url: `/accounts/purchase_orders/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["purchase_orders"],
    }),
    addPurchaseOrder: build.mutation({
      query: (data) => ({
        url: "/accounts/purchase_orders/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["purchase_orders"],
    }),
    getPurchaseOrderItems: build.query({
      query: (order_id) => `/accounts/purchase_orders/${order_id}`,
    }),
    addPurchasOrderReceipt: build.mutation({
      query: (data) => ({
        url: "/accounts/purchase_order_receipt/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: [
        "purchase_orders",
        "store_product_logs",
        "store_product",
      ],
    }),
    getPurchases: build.query({
      query: () => "/accounts/purchases/",
    }),
    getPaymentsMade: build.query({
      query: () => "/accounts/payments_made/",
    }),
    getIncomeTransactionDescription: build.query({
      query: () => "/accounts/income_transaction_description/",
      providesTags: ["description"],
    }),
    getExpenseTransactionDescription: build.query({
      query: () => "/accounts/expense_transaction_description/",
      providesTags: ["description"],
    }),
    getSettings: build.query({
      query: () => "/accounts/settings/",
    }),

    //Restaurant
    getPos: build.query({
      query: () => "/restaurant/pos/",
      providesTags: ["pos"],
    }),
    getPosProducts: build.query({
      query: (pos_id) => ({
        url: "/restaurant/pos_products/",
        params: { pos_id: pos_id },
      }),
      providesTags: ["product"],
    }),
    getHotelSections: build.query({
      query: () => "/restaurant/sections/",
      providesTags: ["section"],
    }),
    addHotelSection: build.mutation({
      query: (data) => ({
        url: `/restaurant/sections/`,
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["section"],
    }),
    updateHotelSection: build.mutation({
      query: (data) => ({
        url: `/restaurant/sections/${data.id}/`,
        method: "POST",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["section"],
    }),
    getHotelStations: build.query({
      query: () => "/restaurant/stations/",
      providesTags: ["station"],
    }),
    addHotelStation: build.mutation({
      query: (data) => ({
        url: "/restaurant/stations/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["station"],
    }),
    updateHotelStation: build.mutation({
      query: (data) => ({
        url: `/restaurant/stations/${data.id}`,
        method: "POST",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["station"],
    }),
    getStationChairs: build.query({
      query: (station_id) => `/restaurant/chairs/${station_id}/`,
      providesTags: ["chairs"],
    }),
    addHotelStationChair: build.mutation({
      query: (data) => ({
        url: `/restaurant/stations/`,
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["chairs"],
    }),
    updateHotelStationChair: build.mutation({
      query: (data) => ({
        url: `/restaurant/stations/${data.id}/`,
        method: "POST",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["chairs"],
    }),
    addPos: build.mutation({
      query: (data) => ({
        url: "/restaurant/pos/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["pos"],
    }),

    // company
    getCompany: build.query({
      query: () => "company/company/",
      providesTags: ["company"],
    }),
    getCompanyApps: build.query({
      query: (domain) => ({ url: "company/apps/", params: { domain: domain } }),
      providesTags: ["apps"],
    }),
    getCompanyPreferences: build.query({
      query: () => "company/preferences/1/",
      providesTags: ["company_preference"],
    }),
    updateCompanyPreferences: build.mutation({
      query: (data) => ({
        url: `company/preferences/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["company_preference"],
    }),
    updateCompanyProfile: build.mutation({
      query: (data) => ({
        url: `company/company/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["company"],
    }),
    getStores: build.query({
      query: () => "/company/stores/",
      providesTags: ["store"],
    }),
    updateStore: build.mutation({
      query: (data) => ({
        url: `company/stores/${data.store_id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["store"],
    }),
    getDepartments: build.query({
      query: () => "/company/departments/",
      providesTags: ["department"],
    }),
    getDesignations: build.query({
      query: (id) => ({
        url: `/company/designations/`,
        params: { department: id },
      }),
      providesTags: ["designation"],
    }),
    addDepartment: build.mutation({
      query: (data) => ({
        url: "company/departments/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["department"],
    }),
    addDesignation: build.mutation({
      query: (data) => ({
        url: "company/designations/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["designation", "department"],
    }),
    // inventory
    getProducts: build.query({
      query: () => "/inventory/products/",
      providesTags: ["product"],
    }),

    getItems: build.query({
      query: () => "/inventory/items/",
      providesTags: ["items"],
    }),
    getStoreItems: build.query({
      query: (store_id) => `/inventory/store_items/${store_id}/`,
      providesTags: ["store_items"],
    }),
    updateProduct: build.mutation({
      query: (data) => ({
        url: `/inventory/store_products/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["product_store_batch", "store_product_logs"],
    }),
    updateItem: build.mutation({
      query: (data) => ({
        url: `/inventory/items/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["items", "store_items"],
    }),
    updateStoreItem: build.mutation({
      query: (data) => ({
        url: `/inventory/store_items/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["items", "store_item_logs"],
    }),
    getProductCategories: build.query({
      query: () => "/inventory/product_categories/",
      providesTags: ["product_category"],
    }),
    addProduct: build.mutation({
      query: (data) => {
        const formData = new FormData();
        Object.entries(data).forEach((ele) => formData.append(ele[0], ele[1]));
        return {
          url: "inventory/products/",
          method: "POST",
          body: formData,
          formData: true,
        };
      },
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["product"],
    }),
    addItem: build.mutation({
      query: (data) => {
        const formData = new FormData();
        Object.entries(data).forEach((entry) =>
          formData.append(entry[0], entry[1])
        );

        return {
          url: "inventory/items/",
          method: "POST",
          body: formData,
          formData: true,
        };
      },
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["items"],
    }),
    updateProductCategory: build.mutation({
      query: (data) => ({
        url: `/inventory/product_categories/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["product_category"],
    }),
    getStoreProducts: build.query({
      query: (id) => {
        return {
          url: `/inventory/store_products/${id}/`,
        };
      },
      providesTags: ["store_product"],
    }),
    // store products for different batches
    getProductStoreProducts: build.query({
      query: (data) => ({
        url: "/inventory/product_store_products/",
        params: data,
      }),
      providesTags: ["product_store_batch"],
    }),
    updateProductBatch: build.mutation({
      query: (data) => ({
        url: `/inventory/batches/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["product_batch", "product_store_products"],
    }),
    getStoreProductLogs: build.query({
      query: (id) => `/inventory/store_product_logs/${id}/`,
      providesTags: ["store_product_logs"],
    }),

    getStoreItemLogs: build.query({
      query: (id) => `/inventory/store_item_logs/${id}/`,
      providesTags: ["store_item_logs"],
    }),
    transferProduct: build.mutation({
      query: (data) => ({
        url: "inventory/transfer/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["product"],
    }),
    transferItem: build.mutation({
      query: (data) => ({
        url: "inventory/item_transfer/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["store_items"],
    }),
    getVarieties: build.query({
      query: () => "inventory/varieties/",
    }),
    getProductVarieties: build.query({
      query: (product_id) => `inventory/product_varieties/${product_id}/`,
    }),
    getAllStocks: build.query({
      query: () => "inventory/stock/",
    }),
    getStoreStocks: build.query({
      query: (id) => `inventory/stock/${id}/`,
      providesTags: ["stock"],
    }),

    getStoreSections: build.query({
      query: (id) => `inventory/sections/${id}/`,
      providesTags: ["section"],
    }),
    addSection: build.mutation({
      query: (data) => ({
        url: "inventory/sections/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["section"],
    }),
    getStoreStacks: build.query({
      query: (id) => `inventory/stacks/${id}/`,
      providesTags: ["stack"],
    }),
    addStack: build.mutation({
      query: (data) => ({
        url: "inventory/stacks/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["stack"],
    }),
    getStoreShelves: build.query({
      query: (id) => `inventory/shelves/${id}/`,
      providesTags: ["shelf"],
    }),
    addShelf: build.mutation({
      query: (data) => ({
        url: "inventory/shelves/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["shelf"],
    }),
    getStoreLocations: build.query({
      query: (id) => `inventory/locations/${id}/`,
      providesTags: ["location"],
    }),
    addStoreLocation: build.mutation({
      query: (data) => ({
        url: "inventory/locations/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["location"],
    }),

    // payroll
    getPayruns: build.query({
      query: () => "payroll/payrun/",
      providesTags: ["payrun"],
    }),
    addPayrun: build.mutation({
      query: (data) => ({
        url: "payroll/payrun/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["payrun"],
    }),
    getPayrolls: build.query({
      query: () => "payroll/payroll/",
      providesTags: ["payroll"],
    }),
    getLoans: build.query({
      query: () => "payroll/loans/",
      providesTags: ["loan"],
    }),
    getLoanRequests: build.query({
      query: () => "payroll/loan_requests/",
      providesTags: ["loan_request"],
    }),
    getSalaryReviews: build.query({
      query: () => "payroll/salary_revisions/",
      providesTags: ["salary_review"],
    }),
    getPayrollPrefences: build.query({
      query: () => "payroll/preferences/",
      providesTags: ["payroll_preferences"],
    }),
    updatePayrollPrefences: build.mutation({
      query: (data) => ({
        url: `/payroll/preferences/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["payroll_preferences"],
    }),
    getPayrollDepartments: build.query({
      query: () => "payroll/departments/",
      providesTags: ["payroll_departments"],
    }),
    updatePayrollDesignations: build.mutation({
      query: (data) => ({
        url: `/payroll/designations/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["payroll_departments"],
    }),
    getReimbursementClaim: build.query({
      query: () => "payroll/reimbursement_claims/",
      providesTags: ["reimbursement"],
    }),
    getSalaryComponents: build.query({
      query: (id) =>
        id != undefined
          ? `payroll/salary_components/${id}/`
          : "payroll/salary_components/",
      providesTags: ["salary_components"],
    }),
    addSalaryComponent: build.mutation({
      query: (data) => ({
        url: "payroll/salary_components/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["salary_components"],
    }),
    addSalaryComponentVersion: build.mutation({
      query: (data) => ({
        url: "payroll/salary_version/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["salary_components"],
    }),
    updateSalaryComponentVersion: build.mutation({
      query: (data) => ({
        url: `/payroll/salary_version/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["salary_components"],
    }),
    getStatutoryComponents: build.query({
      query: (id) =>
        id != undefined
          ? `payroll/statutory_components/${id}/`
          : "payroll/statutory_components/",
      providesTags: ["statutory_components"],
    }),
    addStatutoryComponent: build.mutation({
      query: (data) => ({
        url: "payroll/statutory_components/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["statutory_components"],
    }),
    addStatutoryComponentVersion: build.mutation({
      query: (data) => ({
        url: "payroll/statutory_version/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["statutory_components"],
    }),
    updateStatutoryComponentVersion: build.mutation({
      query: (data) => ({
        url: `/payroll/statutory_version/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["statutory_components"],
    }),
    getDeductionComponents: build.query({
      query: (id) =>
        id != undefined ? `payroll/deductions/${id}/` : "payroll/deductions/",
      providesTags: ["deductions"],
    }),
    addDeductionComponent: build.mutation({
      query: (data) => ({
        url: "payroll/deductions/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["deductions"],
    }),
    addDeductionVersion: build.mutation({
      query: (data) => ({
        url: "payroll/deduction_versions/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["deductions"],
    }),
    updateDeductionVersion: build.mutation({
      query: (data) => ({
        url: `/payroll/deduction_versions/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["deductions"],
    }),
    getTaxes: build.query({
      query: (id) =>
        id != undefined ? `payroll/taxes/${id}/` : "payroll/taxes/",
      providesTags: ["tax"],
    }),
    addTax: build.mutation({
      query: (data) => ({
        url: "payroll/taxes/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["tax"],
    }),
    addTaxVersion: build.mutation({
      query: (data) => ({
        url: "payroll/tax_versions/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["tax"],
    }),
    updateTaxVersion: build.mutation({
      query: (data) => ({
        url: `/payroll/tax_versions/${data.id}/`,
        method: "PATCH",
        body: data.body,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["tax"],
    }),
    addStore: build.mutation({
      query: (data) => ({
        url: "inventory/stores/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["store"],
    }),

    //MANIPULATIONS

    //people
    addTerm: build.mutation({
      query: (data) => ({
        url: "people/terms/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["term"],
    }),
    addLeaveType: build.mutation({
      query: (data) => ({
        url: "people/leave_types/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["leave_type"],
    }),
    addUser: build.mutation({
      query: (data) => ({
        url: "people/users/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["users"],
    }),
    addApplicant: build.mutation({
      query: (data) => ({
        url: "people/applicants/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["applicant"],
    }),

    //company
    createCompany: build.mutation({
      query: (data) => {
        const formData = new FormData();
        Object.entries(data).forEach((element) =>
          formData.append(element[0], element[1])
        );
        return {
          url: "company/company/",
          method: "POST",
          body: formData,
        };
      },
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["company"],
    }),

    //auth
    logIn: build.mutation({
      query: (data) => ({
        url: "auth/login/",
        method: "POST",
        body: data,
      }),
      transformResponse: (response, meta, arg) => response.data,
      transformErrorResponse: (response, meta, arg) => response.status,
      invalidatesTags: ["company"],
    }),
    searchDomain: build.query({
      query: (data) => ({
        url: "tenant/domains/",
        params: data,
      }),
      providesTags: ["domain"],
    }),
  }),
});

export const {
  useGetPeopleQuery,
  useGetProfileQuery,
  useUpdateProfileMutation,
  useUpdatePeopleMutation,
  useGetVendorsQuery,
  useAddVendorMutation,
  useUpdateVendorProfileMutation,
  useGetCustomersQuery,
  useAddCustomerMutation,
  useUpdateCustomerProfileMutation,
  useGetWeekDaysQuery,
  useGetMonthsQuery,
  useGetCompanyQuery,
  useGetLeaveTypesQuery,
  useGetLeaveConfigsQuery,
  useUpdateLeaveConfigsMutation,
  useGetLeaveBalancePolicyQuery,
  useGetLeaveBalanceQuery,
  useUpdateLeaveBalanceMutation,
  useAddBalancePolicyMutation,
  useGetShiftsQuery,
  useGetAttendanceQuery,
  useAddAttendanceMutation,
  useGetPersonalAttendanceQuery,
  useAddPersonalAttendanceMutation,
  useGetGroupsQuery,
  useGetHolidaysQuery,
  useAddHolidayMutation,
  useGetApplicantsQuery,
  useGetEmploymentTermsQuery,
  useAddTermMutation,
  useAddLeaveTypeMutation,
  useGetLeavesQuery,
  useAddLeaveMutation,
  useGetLeaveCategoriesQuery,
  useAddLeaveCategoryMutation,
  useAddUserMutation,
  useAddApplicantMutation,
  useGetPeopleConfigsQuery,
  useUpdatePeopleConfigsMutation,
  useGetWorkCalendarQuery,
  useUpdateWorkCalendarMutation,

  // accounts
  useGetAccountsQuery,
  useGetOtherExpenseQuery,
  useGetOtherIncomeQuery,
  useGetPurchaseOrderItemsQuery,
  useAddPurchaseOrderMutation,
  useUpdateOtherExpenseMutation,
  useUpdateOtherIncomeMutation,
  useAddOtherExpenseMutation,
  useAddOtherIncomeMutation,
  useGetAccountTypesQuery,
  useAddAccountMutation,
  useGetIncomeTransactionDescriptionQuery,
  useGetExpenseTransactionDescriptionQuery,
  useGetInvoicesQuery,
  useAddInvoiceMutation,
  useUpdateInvoiceMutation,
  useGetQuotesQuery,
  useAddQuoteMutation,
  useUpdateQuoteMutation,
  useGetSalesQuery,
  useGetBillsQuery,
  useAddBillMutation,
  useUpdateBillMutation,
  useGetPaymentsMadeQuery,
  useGetPurchaseOrdersQuery,
  useGetPurchasesQuery,
  useGetSettingsQuery,
  useGetSalesOrdersQuery,
  useGetSalesOrderItemsQuery,
  useGetSalesOrderDetailsQuery,
  useAddSalesOrderMutation,
  useGetSalesOrderInvoiceQuery,
  useGetSalesOrderPaymentsQuery,
  useUpdateSalesOrderMutation,
  useUpdatePaymentModeMutation,
  useGetPaymentModesQuery,
  useGetTransactionsQuery,
  useGetAcountTransactionsQuery,
  useAddTransactionMutation,
  useAddPurchasOrderReceiptMutation,
  // Restaurant
  useGetPosQuery,
  useAddPosMutation,
  useGetHotelSectionsQuery,
  useGetHotelStationsQuery,
  useGetStationChairsQuery,
  useLazyGetStationChairsQuery,
  useGetPosProductsQuery,
  useLazyGetPosProductsQuery,
  useAddHotelSectionMutation,
  useAddHotelStationChairMutation,
  useAddHotelStationMutation,
  useUpdateHotelStationChairMutation,
  useUpdateHotelStationMutation,
  useUpdateHotelSectionMutation,
  //Company
  useGetStoresQuery,
  useGetCompanyPreferencesQuery,
  useUpdateCompanyPreferencesMutation,
  useGetDepartmentsQuery,
  useGetDesignationsQuery,
  useLazyGetDesignationsQuery,
  useAddDepartmentMutation,
  useAddDesignationMutation,
  useCreateCompanyMutation,
  useUpdateCompanyProfileMutation,
  useGetCompanyAppsQuery,
  // inventory
  useGetAllStocksQuery,
  useGetItemsQuery,
  useUpdateItemMutation,
  useAddItemMutation,
  useGetStoreItemsQuery,
  useUpdateStoreItemMutation,
  useUpdatePurchaseOrderMutation,
  useGetStoreStocksQuery,
  useGetProductsQuery,
  useGetStoreProductLogsQuery,
  useGetStoreItemLogsQuery,
  useTransferItemMutation,
  useGetStoreProductsQuery,
  useGetVarietiesQuery,
  useGetProductVarietiesQuery,
  useAddStoreMutation,
  useUpdateStoreMutation,
  useGetStoreSectionsQuery,
  useGetStoreStacksQuery,
  useGetStoreShelvesQuery,
  useGetStoreLocationsQuery,
  useUpdateProductMutation,
  useAddSectionMutation,
  useAddStackMutation,
  useAddShelfMutation,
  useAddStoreLocationMutation,
  useAddProductMutation,
  useTransferProductMutation,
  useGetProductCategoriesQuery,
  useUpdateProductCategoryMutation,
  useGetProductStoreProductsQuery,
  useUpdateProductBatchMutation,
  //payroll
  useGetPayrunsQuery,
  useAddPayrunMutation,
  useGetPayrollsQuery,
  useGetLoansQuery,
  useGetLoanRequestsQuery,
  useGetSalaryReviewsQuery,
  useGetReimbursementClaimQuery,
  useGetPayrollPrefencesQuery,
  useUpdatePayrollPrefencesMutation,
  useAddSalaryComponentVersionMutation,
  useUpdateSalaryComponentVersionMutation,
  useGetStatutoryComponentsQuery,
  useAddStatutoryComponentMutation,
  useAddStatutoryComponentVersionMutation,
  useUpdateStatutoryComponentVersionMutation,
  useGetDeductionComponentsQuery,
  useAddDeductionComponentMutation,
  useAddDeductionVersionMutation,
  useUpdateDeductionVersionMutation,
  useGetTaxesQuery,
  useAddTaxMutation,
  useAddTaxVersionMutation,
  useUpdateTaxVersionMutation,
  useGetPayrollDepartmentsQuery,
  useUpdatePayrollDesignationsMutation,

  useGetSalaryComponentsQuery,
  useAddSalaryComponentMutation,
  //login
  useLogInMutation,
  useSearchDomainQuery,
  useLazySearchDomainQuery,
} = peopleApi;
