import { ArrowLeft, ArrowRight, Tune } from "@mui/icons-material";
import {
  Box,
  Card,
  CardContent,
  Divider,
  Grid,
  IconButton,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import {
  getDaysInMonth,
  sub,
  add,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  format,
  getDay,
  isToday,
  addMonths,
  subMonths,
} from "date-fns";

function Calendar(props) {


    const {getReminders, eventDates} = props;
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
 
  const [monthDays, setMonthDays] = useState(null);
  const [month, setMonth] = useState(null);
  const [dOfWk, setDofWk] = useState(null);
  const [onDate, setOnDate] = useState(new Date());
  const [clicked, setClicked] = useState(onDate);
  

  
  useEffect(() => {
    if (!Boolean(onDate)) {
      setOnDate(new Date());
    }
    const today = onDate
    const month = format(onDate, "MMM yyyy");
    const dateFirst = startOfMonth(today);
    const dateLast = endOfMonth(today);

    const dayOfWk = getDay(dateFirst);
    const allDays = eachDayOfInterval({
      start: sub(dateFirst, { days: getDay(dateFirst) }),
      end: add(dateLast, { days: 6 - getDay(dateLast) }),
    });

    setMonth(month);
    setMonthDays(allDays);
    setDofWk(dayOfWk);
    setOnDate(dateFirst);
  }, [onDate]);

  const nextMonth = () => {
    const nextMonth = addMonths(onDate, 1);
    setOnDate(nextMonth);
  };
  const previousMonth = () => {
    const prevMonth = subMonths(onDate, 1);
    setOnDate(prevMonth);
  };

  const handleDateClick = (date)=>{
    const formdate = format(date, 'dd/MM/yyyy');   
    getReminders(formdate);

  }
  return (
    <Card elevation={2}>
      <CardContent>
        <Box
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
        >
          <IconButton onClick={previousMonth}>
            <ArrowLeft />
          </IconButton>
          <Typography>{month}</Typography>
          <IconButton onClick={nextMonth}>
            <ArrowRight />
          </IconButton>
        </Box>
        <Divider />
        <Grid container>
          {days.map((day) => {
            return (
              <Grid item sm={12 / 7}>
                <Typography fontWeight={"bold"} variant="body1">
                  {day}
                </Typography>
              </Grid>
            );
          })}
        </Grid>
        <Grid container>
          {monthDays
            ? monthDays.map((monthDay) => {
                return (
                  <Grid item sm={12 / 7}>
                    <IconButton color={isToday(monthDay) || format(clicked, 'dd/mm/yyyy')===format(monthDay,'dd/mm/yyyy') ? "info" : ""} onClick={()=>{handleDateClick(monthDay); setClicked(monthDay)}}>
                      <Typography
                        variant="body2"
                        fontWeight={isToday(monthDay) || eventDates.includes(format(monthDay, 'dd/MM/yyyy')) ? "bold" : ""}
                      >
                        {format(monthDay, "dd")}
                      </Typography>
                    </IconButton>
                  </Grid>
                );
              })
            : null}
        </Grid>
      </CardContent>
    </Card>
  );
}

export default Calendar;
