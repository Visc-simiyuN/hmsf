import { configureStore, createListenerMiddleware } from "@reduxjs/toolkit";
import mainReducer from "./main";
import peopleReducer from "./people";
import emp_creation_red from "./stepSlice";
import commonsReducer from "./commons";
import studentRed from "./studentSlice";
import userReducer from "./userSlice";
import chatsReducer from "./chat";
import labsRed from "./main";
import globalsRed from "./navigation";
import eventsRed from "./events";
import accountReducer from "./accounts";
import restaurantReducer from "./restaurant";
import inventoryReducer from "./inventory";
import { peopleApi } from "./api/datafetch";
import { postApi } from "./api/data_manipulation";

const listener = createListenerMiddleware();

export const store = configureStore({
  reducer: {
    main: mainReducer,
    inventory: inventoryReducer,
    people: peopleReducer,
    empCreationSteps: emp_creation_red,
    commons: commonsReducer,
    students: studentRed,
    user: userReducer,
    chats: chatsReducer,
    globals: globalsRed,
    labs: labsRed,
    events: eventsRed,
    accounts: accountReducer,
    restaurant: restaurantReducer,
    [peopleApi.reducerPath]: peopleApi.reducer,
    [postApi.reducerPath]: postApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([peopleApi.middleware, postApi.middleware]),
});

listener.startListening({
  predicate: (action, prevState, currState) => {
    prevState.labs.selected_lab !== currState.labs.selected_lab;
  },
  effect: (action, listenerApi) => {
    alert("lab changed");
  },
});
export default store;
