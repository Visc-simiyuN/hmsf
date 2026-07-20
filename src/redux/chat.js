import { createSlice } from "@reduxjs/toolkit";
const init = {
  chats: [
    {
      id: 0,
      text: "hi",
      sender: { id: 1, first_name: "Lucy", last_name: "Karen" },
      sent: true,
      recipient: true,
      date: "02/13/2025",
      time: "12:23 AM",
      read: true,
    },
    {
      id: 1,
      text: "hi too",
      sender: { id: 1, first_name: "Lucy", last_name: "Karen" },
      sent: false,
      recipient: false,
      date: "02/13/2025",
      time: "12:23 AM",
      read: false,
    },
  ],
};
const chatSlice = createSlice({
  name: "chats",
  initialState: init,
  reducers: {
    sendMessage: (state, action) => {
      state.chats.push({ id: state.chats.length, ...action.payload });
    },
    deleteMessage: (state, action) => {},
    draftMessage: (state, action) => {},
  },
});

export default chatSlice.reducer;
export const { sendMessage, deleteMessage, draftMessage } = chatSlice.actions;
