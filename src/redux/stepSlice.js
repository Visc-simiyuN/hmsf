import { createSlice } from "@reduxjs/toolkit";

const stepSlice = createSlice({
  initialState: {
    steps:[{id:0, label:'Basic'}, {id:1, label:'Emergency contact'}, {id:2, label:'Previous employment'}, {id:3, label:'Deployment'}],
    activeStep:0,
  },
  name: "emp_creation",
  reducers: {
    addStep: (state, action) => {
      state.activeStep= state.activeStep+1;
    },
    removeStep: (state, action) => {
      state.activeStep= state.activeStep-1
    },
    setStep: (state, action) => {
      state.activeStep = action.payload;
    },
  },
});


export default stepSlice.reducer;
export const {addStep, removeStep, setStep} = stepSlice.actions;