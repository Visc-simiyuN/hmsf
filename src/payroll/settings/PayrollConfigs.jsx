import { Stack, Tab, Tabs } from "@mui/material";
import { useState } from "react";
import { a11yProps, CustomTabPanel } from "../../globalComponents/tabset";
import Banking from "./banking";
import { RightDrawer } from "../../globalComponents/rightdrawer";
import SalaryComponents from "./salary_components";
import StatutoryComponents from "./statutory";
import Taxes from "./taxes";
import Deductions from "./deductions";

export default function PayrollConfigs() {
  const [value, setValue] = useState(0);
  return (
    <Stack rowGap={2}>
      <RightDrawer />
      <Stack rowGap={1} mt={2}>
        <Tabs value={value} onChange={(e, v) => setValue(v)}>
          <Tab label="Banking" {...a11yProps(0)} />
          <Tab label="Salary" {...a11yProps(1)} />
          <Tab label="Statutory" {...a11yProps(2)} />
          <Tab label="Deductions" {...a11yProps(3)} />
          <Tab label="Taxes" {...a11yProps(4)} />
        </Tabs>
        <CustomTabPanel value={value} index={0}>
          <Banking />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          <SalaryComponents />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={2}>
          <StatutoryComponents />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={3}>
          <Deductions />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={4}>
          <Taxes />
        </CustomTabPanel>
      </Stack>
    </Stack>
  );
}
