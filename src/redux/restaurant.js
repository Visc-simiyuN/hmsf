import { createSlice } from "@reduxjs/toolkit";
import dayjs from "dayjs";
const init = {
  //alert data
  message: null,
  notifications: [],
  room_categories: [
    { id: 0, title: "Common", stock: 13, price: 2300 },
    { id: 1, title: "VIP", stock: 12, price: 2000 },
  ],
  rooms: [
    {
      id: 0,
      title: "Single unit",
      category: { id: 0, title: "Common", stock: 13, price: 2000 },
      services: [
        { id: 0, title: "No meal", stock: 13, price: 0 },
        { id: 1, title: "Breakfast", stock: 13, price: 600 },
        { id: 2, title: "Breakfast & Lunch", stock: 12, price: 1500 },
        { id: 3, title: "All meals", stock: 12, price: 2000 },
      ],
      image: "assets/bed_image.jpg",
    },
    {
      id: 1,
      title: "Single unit",
      category: { id: 1, title: "VIP", stock: 12, price: 2500 },
      services: [
        { id: 0, title: "No meal", stock: 13, price: 0 },
        { id: 1, title: "Breakfast", stock: 13, price: 1200 },
        { id: 2, title: "Breakfast & Lunch", stock: 12, price: 2000 },
        { id: 3, title: "All meals", stock: 12, price: 3000 },
      ],
      image: "assets/room1.jpg",
    },
  ],
  cart: [],
  accommodation_ads: [
    {
      id: 0,
      title: "Single unit",
      category: { id: 0, title: "Common", stock: 13, price: 2000 },
      services: [
        { id: 0, title: "No meal", stock: 13, price: 0 },
        { id: 1, title: "Breakfast", stock: 13, price: 600 },
        { id: 2, title: "Breakfast & Lunch", stock: 12, price: 1500 },
        { id: 3, title: "All meals", stock: 12, price: 2000 },
      ],
      image: "assets/room2.jpg",
    },
  ],
  accommodation_requests: [],
  hotel_ads: [],
  //selectables
  selected_order: null,
  suspended_carts: [],
  selected_section: [],
  selected_chairs: [],
  station: null,
  vehicles: [],
};
const restaurantSlice = createSlice({
  name: "restaurant",
  initialState: init,
  reducers: {
    updateMessage: (state, { payload }) => {
      state.message = payload;
    },
    updateSelectedOrder: (state, { payload }) => {
      state.selected_order = payload;
    },
    logOut: (state) => {
      state.user = null;
    },
    loginUser: (state, { payload }) => {
      const { username, pword } = payload;
      const employeelist = state.employees.filter(
        (employee) =>
          employee.username == username && employee.password == pword
      );
      if (employeelist.length > 0) {
        state.user = employeelist[0];
      }
    },
    createStation: (state, { payload }) => {
      state.stations = [
        ...state.stations,
        { id: state.stations.length, ...payload },
      ];
    },
    addTocart: (state, { payload }) => {
      state.cart = [...state.cart, ...payload];
    },
    emptyCart: (state) => {
      state.cart = [];
    },
    updateCart: (state, { payload }) => {
      state.cart = payload;
    },

    removeFromCart: (state, { payload }) => {
      state.cart = state.cart.filter((item) => item.id !== payload);
    },
    loginUnonimUser: (state) => {
      state.user = { usertype: "customer", username: "Customer" };
    },
    loginEmployee: (state, { payload }) => {
      state.user = payload;
    },
    updateStation: (state, { payload }) => {
      if (state.cart.length) {
        state.suspended_carts.push({ ...state.cart, station: state.station });
      }
      state.cart = [];
      state.selected_chairs = [];
      state.station = payload;
    },
    updateSection: (state, { payload }) => {
      if (state.cart.length) {
        state.suspended_carts.push({ ...state.cart, station: state.station });
      }
      state.selected_section = payload;

      state.selected_chairs = [];
      state.cart = [];
    },
    createSection: (state, { payload }) => {
      state.section = [
        ...state.section,
        { id: state.section.length, ...payload },
      ];
    },
    deleteSection: (state, { payload }) => {
      state.section = state.section.filter((sect) => sect.id !== payload);
    },
    updateSections: (state, { payload }) => {
      state.section = state.section.map((sect) =>
        sect.id == payload.id ? payload : sect
      );
    },
    updateSelectedChairs: (state, { payload }) => {
      state.selected_chairs = payload;
    },
    placeOrder: (state) => {
      // reduce stock

      const order = {
        id: state.orders.length,
        station: state.station,
        order_no: state.orders.length + 200,
        order: state.cart,
        date: dayjs(new Date()).format("DD/MM/YYYY"),
        time: dayjs(new Date()).format("HH:mm:ss"),
        status: { place: true, book: false, serve: false, paid: false },
        waiter: null,
      };
      const curr_orders = [...state.orders];
      curr_orders.unshift(order);
      state.orders = curr_orders;
      state.cart = [];
    },
    updateOrders: (state, { payload }) => {
      state.orders = state.orders.map((order) => {
        return order.id == payload.id ? payload : order;
      });
    },
    createFood: (state, { payload }) => {
      const newfood = {
        id: state.menu.length,
        display_on_menu: false,
        ...payload,
        variants: [],
        topping: [],
      };
      state.menu = [...state.menu, newfood];
    },
    deleteFood: (state, { payload }) => {
      state.menu = state.menu.filter((food) => food.id !== payload);
    },
    updateFood: (state, { payload }) => {
      state.menu = state.menu.map((food) => {
        return food.id === payload.id ? payload : food;
      });
    },
    createEmployee: (state, { payload }) => {
      state.employees.push({
        id: state.employees.length,
        ...payload,
        image: "assets/tea.jpg",
      });
    },
    updateHotelAds: (state, { payload }) => {
      if (state.hotel_ads.length > 0) {
        state.hotel_ads = [...state.hotel_ads, payload];
      } else {
        state.hotel_ads = [payload];
      }
    },
    createVehicle: (state, { payload }) => {
      const all_vehicles = [...state.vehicles];
      all_vehicles.unshift({ ...payload, id: state.vehicles.length });
      state.vehicles = all_vehicles;
    },
    removeVehicle: (state, { payload }) => {
      state.vehicles = state.vehicles.filter(
        (vehicle) => vehicle.id !== payload
      );
    },
    createRequest: (state, { payload }) => {
      const all_requests = [...state.accommodation_requests];
      all_requests.unshift({
        ...payload,
        id: state.accommodation_requests.length,
      });
      state.accommodation_requests = all_requests;
    },
    deleteRequest: (state, { payload }) => {
      state.accommodation_requests = state.accommodation_requests.filter(
        (req) => req.id !== payload
      );
    },
    createNotification: (state, { payload }) => {
      const all_notifications = [...state.notifications];
      all_notifications.unshift({
        ...payload,
        id: state.notifications.length,
        date: dayjs().format("DD MMM YYYY"),
        time: dayjs().format("HH:mm"),
      });
      state.notifications = all_notifications;
    },
    deleteNotification: (state) => {
      state.notifications = [];
    },
  },
});

export default restaurantSlice.reducer;
export const {
  loginUser,
  logOut,
  updateMessage,
  addTocart,
  loginUnonimUser,
  loginEmployee,
  updateStation,
  updateSection,
  updateSections,
  createSection,
  deleteSection,
  updateSelectedChairs,
  placeOrder,
  updateSelectedOrder,
  updateOrders,
  deleteFood,
  createEmployee,
  updateFood,
  createFood,
  updateHotelAds,
  createVehicle,
  removeVehicle,
  createRequest,
  deleteRequest,
  createNotification,
  deleteNotification,
  emptyCart,
  updateCart,
} = restaurantSlice.actions;

export const subscriptionSelector = (state) => state.subscription.subsciptions;
