import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  current_employee: null,
};
const peopleSlice = createSlice({
  initialState: initialState,
  name: "people",
  reducers: {
    updateCurrentEmployee: (state, { payload }) => {
      state.current_employee = payload;
    },
    clearCurrentEmployee: (state) => {
      state.current_employee = null;
    },
  },
});

export const { updateCurrentEmployee, clearCurrentEmployee } =
  peopleSlice.actions;
export default peopleSlice.reducer;
