import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  // user:{
  //     date_of_birth: "12 Ju 1990",
  //     department: "Science",
  //     email: "email@gmail.com",
  //     emergency_email: "",
  //     emergency_first_name: "",
  //     emergency_last_name: "",
  //     emergency_phone: "",
  //     emp_number: "SH243",
  //     first_name: "Marry",
  //     gender: "female",
  //     health_insurance: "",
  //     id: 2,
  //     id_number: "2698458",
  //     in_class: "true",
  //     last_name: "Rampudia",
  //     log_status: false,
  //     medical_description: "",
  //     middle_name: "Jane",
  //     password: "1",
  //     physician_email: "",
  //     physician_first_name: "",
  //     physician_last_name: "",
  //     physician_phone: "",
  //     prefered_hospital: "",
  //     previous_institution: "",
  //     primary_phone: "0721545652",
  //     profile_image: "/src/assets/lion.jpg",
  //     reason: "",
  //     religion: "Christian",
  //     remarks: "",
  //     secondary_phone: "0712365480",
  //   },
  user: null,
  institution: {
    direction: "opposite nakumatt or copy location and search in maps",
    email: "trialmail@mail.com",
    institute_name: "myschool",
    mission_statement: "my mission",
    motto: "togetherness",
    other_phone: "",
    postal_code: "30200",
    primary_phone: "072838",
    secondary_phone: "",
    vision_statement: "my vission",
  },
  plan: {
    title: "30-Day Free Trial",
    rate: "Free",
    features: [
      "Full access to all features",
      "No credit card required",
      "Cancel anytime",
    ],
  },
  page: 1,
  users: [
    {
      date_of_birth: "12 Ju 1990",
      department: "Science",
      email: "email@gmail.com",
      emergency_email: "",
      emergency_first_name: "",
      emergency_last_name: "",
      emergency_phone: "",
      emp_number: "SH243",
      first_name: "Marry",
      gender: "female",
      health_insurance: "",
      id: 2,
      id_number: "2698458",
      in_class: "true",
      last_name: "Rampudia",
      log_status: false,
      medical_description: "",
      middle_name: "Jane",
      password: "1",
      physician_email: "",
      physician_first_name: "",
      physician_last_name: "",
      physician_phone: "",
      prefered_hospital: "",
      previous_institution: "",
      primary_phone: "0721545652",
      profile_image: "/src/assets/lion.jpg",
      reason: "",
      religion: "Christian",
      remarks: "",
      secondary_phone: "0712365480",
    },
  ],
  user_types: [],
};
const userSlice = createSlice({
  initialState: initialState,
  name: "user",
  reducers: {
    login: (state, action) => {
      if ([...state.users].length > 0) {
        const validUser = [...state.users].filter((usr) => {
          return (usr.email === action.payload.email) &
            (usr.password === action.payload.password)
            ? true
            : false;
        });
        if (validUser.length > 0) {
          state.user = validUser[0];
          alert("Welcome");
        } else {
          alert("Invalid email or password");
        }
      } else {
        alert("Invalid email or password");
      }
    },
    logout: (state, action) => {
      state.user = null;
    },
    signup: (state, action) => {
      state.users = [action.payload];
    },
    navigator: (state, action) => {
      state.page = action.payload;
    },
    addUsertype: (state, action) => {},
  },
});

export const {
  login,
  logout,
  navigator,
  signup,
  saveInstitution,
  addUsertype,
} = userSlice.actions;
export default userSlice.reducer;
