import { createSlice } from "@reduxjs/toolkit";

const min = { xs: 2, sm: 2, md: 4, lg: 5, xl: 5 };
const max = { xs: 4, sm: 4, md: 8, lg: 15, xl: 15 };
const commonSlice = createSlice({
  initialState: {
    max_view: true,
    drawerWidth: max,
    grid_min_2: { xs: 6, sm: 6, md: 9, lg: 12, xl: 12 },
    grid_min_1: { xs: 3, sm: 6, md: 9, lg: 12, xl: 12 },
    genders: ["male", "female"],
    company: null,
    religions: [
      "Christian",
      "Islaam",
      "Judaism",
      "Budhaism",
      "Hinduism",
      "Other",
    ],
    meals: [
      { id: 1, meal_title: "Breakfast" },
      { id: 2, meal_title: "TeaBreak" },
      { id: 3, meal_title: "Lunch" },
      { id: 4, meal_title: "Supper" },
    ],
    appBarTitle: "",
    secondaryDrawer: false,
    currentStore: null,
    currentPOS: null,
    currentDomain: null,
    roles: [
      {
        id: 0,
        role: "Teacher",
      },
      {
        id: 1,
        role: "Cook",
      },
      {
        id: 2,
        role: "Gardener",
      },
      {
        id: 3,
        role: "Librarian",
      },
    ],
    message: null,
    current_user: null,
    rtk_params: {
      pollingInterval: 30000,
      skipPollingIfUnfocused: true,
      refetchOnFocus: true,
      refetchOnMountOrArgChange: true,
    },
  },
  name: "commons",

  reducers: {
    updateCompany: (state, { payload }) => {
      state.company = payload;
    },
    updateCurrentDomain: (state, { payload }) => {
      state.currentDomain = payload;
    },
    updateMessage: (state, { payload }) => {
      state.message = payload;
    },
    updateCurrentUser: (state, { payload }) => {
      state.current_user = payload;
    },
    updateNewEmployee: (state, action) => {
      state.newemployee = { ...state.newemployee, ...action.payload };
    },
    openSecondaryDrawer: (state, { payload }) => {
      state.secondaryDrawer = payload;
    },
    updateCurrentStore: (state, { payload }) => {
      state.currentStore = payload;
    },
    updateCurrentPOS: (state, { payload }) => {
      state.currentPOS = payload;
    },
    updateDrawerWidth: (state, { payload }) => {
      if (payload !== state.max_view) {
        state.max_view = payload;
        state.drawerWidth = payload ? max : min;
      }
    },
  },
});

export default commonSlice.reducer;
export const {
  updateNewEmployee,
  openSecondaryDrawer,
  updateCurrentStore,
  updateDrawerWidth,
  updateCurrentPOS,
  updateCurrentUser,
  updateMessage,
  updateCurrentDomain,
  updateCompany,
} = commonSlice.actions;

export const min_2_selector = (state) => state.commons.grid_min_2;
