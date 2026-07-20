import { Accordion, AccordionDetails, AccordionSummary, Box, Divider, Stack, Typography } from "@mui/material";
import { relativeTime } from "dayjs/locale/de";

export default function AccDash(){
    return(
        <Stack rowGap={1}>
            <Box display={'flex'} columnGap={2} flexDirection={'row'} alignItems={'start'}>
                <Accordion >
                    <AccordionSummary>
                        <Typography>Purchases</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography>Expenses</Typography>
                        <Typography>Orders</Typography>
                        <Typography>Bills</Typography>
                        <Typography>Payments made</Typography>
                        <Typography>Vendors</Typography>
                    </AccordionDetails>

                </Accordion>
                <Accordion >
                    <AccordionSummary>
                        <Typography>Sales</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography>Sales</Typography>
                        <Typography>Quotes</Typography>
                        <Typography>Invoicing</Typography>
                        <Typography>Payments received</Typography>
                        <Typography>Customers</Typography>
                    </AccordionDetails>
                </Accordion>
            </Box>
            <Divider />
        </Stack>
    )
}