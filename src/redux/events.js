import { createSlice } from "@reduxjs/toolkit";

const eventsSlice = createSlice({
  initialState: {
    events: [],
  },
  name: "events",
  reducers: {
    addEvent: (state, { payload }) => {
      if (state.events.length === 0) {
        state.events = [payload];
      } else {
        state.events = [...state.events, payload];
      }
    },
    removeEvent: (state, { payload }) => {
      const events = state.events.filter((ev) => ev.id !== payload);
      state.events = events;
    },
  },
});

export default eventsSlice.reducer;
export const { addEvent, removeEvent } = eventsSlice.actions;

export const eventsSelector = (state) => state.events.events;
