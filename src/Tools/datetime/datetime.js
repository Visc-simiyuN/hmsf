import {
  getDay,
  format,
} from "date-fns";

export function getWeekDays(){
    const days = [];
    const today = new Date();
    const day = format(today,'EEEE')
    return day;

}