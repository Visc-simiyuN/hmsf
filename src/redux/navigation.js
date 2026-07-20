import { createSlice } from "@reduxjs/toolkit";

const globalsSlice = createSlice({
  initialState: {
    location: "admin",
    title: "Dashboard",
    branch:'',
    previous: [],
  },
  name: "globals",
  reducers: {
    upDateLocation: (state, { payload }) => {
      state.location = payload;
    },
    upDateTitle: (state, { payload }) => {
      state.branch = '',
      state.title = `${payload} > ${state.branch}`;
    },
    appendTitle: (state, { payload }) => {
      state.branch = payload;
    },
    goBack: (state, { payload }) => {},
  },
});

export default globalsSlice.reducer;
export const { upDateLocation, upDateTitle, appendTitle } = globalsSlice.actions;
