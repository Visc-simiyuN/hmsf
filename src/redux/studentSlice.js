import { createSlice } from "@reduxjs/toolkit";
const init = {
  students: [
    {
      id: 21,
      first_name: "Lavign",
      middle_name: "Lesely",
      other_name: "Mwaura",
      last_name: "Patterson",
      date_of_birth: "",
      religion: "",
      profile_image: "/src/assets/prof2.jpg",
      former_institution: "",
      former_institution_level: "",
      recent_results: "",
      recommendation_letter: "",
      primary_phone: "",
      secondary_phone: "",
      email: "",
      county: "",
      subcounty: "",
      ward: "",
      location: "",
      library_attendance: { isLoggedin: true },
      estate: "",
      attendance: {
        status: "absent",
        active: 2,
        days: [
          {
            day: "Mon",
            present: "0",
          },
          {
            day: "Tue",
            present: "1",
          },
          {
            day: "Wed",
            present: "1",
          },
          {
            day: "Thu",
            present: "0",
          },
          {
            day: "Fri",
            present: "-1",
          },
        ],
      },
      courses: [
        {
          id: 1,
          course_title: "Computer Science",
          course_code: "COM",
          course_entry: "A",
          course_years: "4",
          course_terms: "3",
          course_fees: [
            {
              id: 1,
              fee_title: "Basic",
              amount: 10500,
            },
          ],
        },
      ],
      admission_number: "SH-5158",
    },
    {
      id: 804,
      first_name: "Amos",
      middle_name: "",
      other_name: "",
      last_name: "Liverpool",
      date_of_birth: "",
      religion: "",
      profile_image: "/src/assets/prof1.jpg",
      former_institution: "",
      former_institution_level: "",
      recent_results: "",
      recommendation_letter: "",
      primary_phone: "",
      secondary_phone: "",
      email: "",
      county: "",
      subcounty: "",
      ward: "",
      location: "",
      library_attendance: { isLoggedin: true },
      estate: "",
      attendance: {
        status: "absent",
        active: 2,
        days: [
          {
            day: "Mon",
            present: "0",
          },
          {
            day: "Tue",
            present: "1",
          },
          {
            day: "Wed",
            present: "1",
          },
          {
            day: "Thu",
            present: "0",
          },
          {
            day: "Fri",
            present: "-1",
          },
        ],
      },
      courses: [
        {
          id: 1,
          course_title: "Computer Science",
          course_code: "COM",
          course_entry: "A",
          course_years: "4",
          course_terms: "3",
          course_fees: [
            {
              id: 1,
              fee_title: "Basic",
              amount: 10500,
            },
          ],
        },
      ],
      admission_number: "SH-5159",
    },
  ],
  studentmodel: {
    first_name: "",
    middle_name: "",
    other_name: "",
    profile_image: "/src/assets/lion.jpg",
    last_name: "",
    courses: [],
    date_of_birth: "",
    religion: "",
    former_institution: "",
    former_institution_level: "",
    recent_results: "",
    recommendation_letter: "",
    primary_phone: "",
    secondary_phone: "",
    email: "",
    profile_image: "",
    county: "",
    subcounty: "",
    ward: "",
    location: "",
    estate: "",
    guard1_first_name: "",
    guard1_middle_name: "",
    guard1_last_name: "",
    guard2_first_name: "",
    guard2_middle_name: "",
    guard2_last_name: "",
    guard1_phone: "",
    guard1_email: "",
    guard1_id_number: "",
    guard2_phone: "",
    guard2_email: "",
    guard2_id_number: "",
    guard1_relationship: "",
    guard2_relationship: "",
    emergency_first_name: "",
    emergency_last_name: "",
    emergency_phone: "",
    emergency_email: "",
    physician_first_name: "",
    physician_last_name: "",
    physician_phone: "",
    physician_email: "",
    prefered_hospital: "",
    health_insurance: "",
    medical_description: "",
    attendance: {
      status: "absent",
      active: 2,
      days: [
        { day: "Mon", present: "0" },
        { day: "Tue", present: "0" },
        { day: "Wed", present: "0" },
        { day: "Thu", present: "0" },
        { day: "Fri", present: "0" },
      ],
    },
  },
  steps: [
    { id: 0, label: "Basic" },
    { id: 1, label: "Parenting" },
    { id: 2, label: "Health and Emergency" },
    { id: 3, label: "Placement" },
  ],
  activeStep: 0,
};
const studentSlice = createSlice({
  name: "students",
  initialState: init,
  reducers: {
    updateModel: (state, action) => {
      const model = {
        ...state.studentmodel,
        ...action.payload,
      };
      state.studentmodel = model;
      console.log(model);

      alert("saved");
    },
    addStudent: (state, action) => {
      state.students.push({
        ...state.studentmodel,
        id: state.students.length + 1,
      });
      state.activeStep = 0;
      alert("successful");
    },
    addStep: (state, action) => {
      state.activeStep += 1;
    },
    removeStep: (state, action) => {
      state.activeStep -= 1;
    },
    setActivestep: (state, action) => {
      state.activeStep = action.payload;
    },
    addCourse: (state, action) => {
      if (state.studentmodel.courses.length > 0) {
        state.studentmodel.courses = [
          ...state.studentmodel.courses,
          action.payload,
        ];
      } else {
        state.studentmodel.courses = [action.payload];
      }
    },
  },
});

export default studentSlice.reducer;
export const {
  updateModel,
  addStudent,
  addCourse,
  setActivestep,
  addStep,
  removeStep,
} = studentSlice.actions;

export const studentSelector = (state) => state.students.students;
