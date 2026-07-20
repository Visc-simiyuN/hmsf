import { createSlice } from "@reduxjs/toolkit";
const init = {
  user: { first_name: "myname", username: "user name" },
  message: null,
};
const mainSlice = createSlice({
  name: "main",
  initialState: init,
  reducers: {
    updateMessage: (state, { payload }) => {
      state.message = payload;
    },
    logOut: (state) => {
      state.user = null;
    },
    logIn: (state, { payload }) => {
      state.user = payload;
    },
  },
});

export default mainSlice.reducer;
export const { updateMessage, logOut, logIn } = mainSlice.actions;
