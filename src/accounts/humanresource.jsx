import {
  AppBar,
  Divider,
  Stack,
  Step,
  StepLabel,
  Stepper,
  Tab,
  Tabs,
  Toolbar,
} from "@mui/material";
import CustomTabPanel, { a11yProps } from "../Components/TabsComponent";
import { useEffect, useState } from "react";
import EmployeeAccounts from "./employee";
import Leave from "./leave";
import Payroll, { CreatePayroll } from "./payroll";
import { ColoredConnector } from "../dashboard/Sidebars";
import {
  BasicEmpInf,
  Deploy,
  EmergencyContact,
  PreviousEmployment,
} from "./empcreationform";
import { useDispatch, useSelector } from "react-redux";
import { setStep } from "../redux/stepSlice";
import { useFormik } from "formik";
import { addEmployee } from "../redux/employeeSlice";

export default function Human() {
  const dispatch = useDispatch();
  const [value, setValue] = useState(0);
  const { steps, activeStep } = useSelector((state) => {
    return state.empCreationSteps;
  });
  const initVals = {
    department: "",
    profile_image: "./src/assets/lion.jpg",
    emp_number: "",
    first_name: "",
    middle_name: "",
    last_name: "",
    id_number: "",
    date_of_birth: "",
    gender: "",
    religion: "",
    email: "",
    primary_phone: "",
    secondary_phone: "",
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
    previous_institution: "",
    reason: "",
    remarks: "",
    in_class: "",
    role: "",
  };
  const [empForm, setEmpform] = useState({
    department: "",
    profile_image: "./src/assets/lion.jpg",
    emp_number: "",
    first_name: "",
    middle_name: "",
    last_name: "",
    id_number: "",
    date_of_birth: "",
    gender: "",
    religion: "",
    email: "",
    primary_phone: "",
    secondary_phone: "",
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
    previous_institution: "",
    reason: "",
    remarks: "",
    in_class: "",
    role: "",
  });
  const submitForm = (role) => {
    dispatch(addEmployee({ ...empForm, role }));
    setEmpform(initVals);
    setValue(0);
    dispatch(setStep(0));
  };
  const [creationPage, setCreationpage] = useState(
    <BasicEmpInf values={{ employeeForm: empForm, setEmpform }} />
  );

  useEffect(() => {
    switch (activeStep) {
      case 0:
        setCreationpage(
          <BasicEmpInf values={{ employeeForm: empForm, setEmpform }} />
        );
        break;
      case 1:
        setCreationpage(
          <EmergencyContact values={{ employeeForm: empForm, setEmpform }} />
        );
        break;
      case 2:
        setCreationpage(
          <PreviousEmployment values={{ employeeForm: empForm, setEmpform }} />
        );
        break;
      case 3:
        setCreationpage(
          <Deploy values={{ employeeForm: empForm, setEmpform, submitForm }} />
        );
        break;
      default:
        setCreationpage(
          <BasicEmpInf values={{ employeeForm: empForm, setEmpform }} />
        );
        break;
    }
  }, [activeStep]);

  return (
    <Stack mt={5} width={"100%"}>
      <AppBar
        position="fixed"
        sx={{ bgcolor: "white", top: "4rem" }}
        elevation={1}
      >
        <Toolbar sx={{ display: "flex", columnGap: 1 }}>
          <Tabs
            value={value}
            onChange={(event, newValue) => {
              setValue(newValue);
            }}
          >
            <Tab label="Employees" {...a11yProps(0)} />
            <Tab label="Attendance" {...a11yProps(1)} />
            <Tab label="Departments" {...a11yProps(2)} />
            <Tab label="Leave" {...a11yProps(3)} />
            <Tab label="Payroll" {...a11yProps(4)} />
            <Tab label="New Employee" {...a11yProps(5)} />
            <Tab label="Create Payroll" {...a11yProps(6)} />
          </Tabs>
        </Toolbar>
      </AppBar>

      <Divider />
      <Stack display={"flex"}>
        <CustomTabPanel value={value} index={0}>
          <EmployeeAccounts />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}></CustomTabPanel>
        <CustomTabPanel value={value} index={2}></CustomTabPanel>
        <CustomTabPanel value={value} index={3}>
          <Leave />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={4}>
          <Payroll />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={5}>
          <Stack display={"flex"} rowGap={1}>
            <Stepper
              activeStep={activeStep}
              alternativeLabel
              sx={{ mt: 2 }}
              connector={<ColoredConnector />}
            >
              {steps.map((step) => (
                <Step key={step.id}>
                  <StepLabel
                    onClick={() => {
                      dispatch(setStep(step.id));
                    }}
                  >
                    {step.label}
                  </StepLabel>
                </Step>
              ))}
            </Stepper>
            <Divider />
            <Stack display={"flex"} overflow={"auto"}>
              {creationPage}
            </Stack>
          </Stack>
        </CustomTabPanel>
        <CustomTabPanel value={value} index={6}>
          <CreatePayroll />
        </CustomTabPanel>
      </Stack>
    </Stack>
  );
}
