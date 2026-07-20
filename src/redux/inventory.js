import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  stores: [
    { id: 0, title: "Kitchen" },
    { id: 1, title: "Pool" },
    { id: 2, title: "Main Bar" },
    { id: 3, title: "Pool Bar" },
  ],
  items: [
    {
      id: 0,
      display_on_menu: true,
      title: "Ugali",
      store_id: 0,
    },

    {
      id: 2,
      display_on_menu: true,
      title: "Guiness",
      store_id: 2,
    },
    {
      id: 3,
      display_on_menu: true,
      title: "Red Bull",
      store_id: 3,
    },
  ],

  variants: [
    {
      id: 0,
      food_id: 0,
      title: "White whole grain",
      stock: 13,
      price: 100,
      packing_fee: 10,
      image: "assets/ugali.jpg",
    },
    {
      id: 1,
      food_id: 0,
      title: "White processed",
      stock: 13,
      price: 100,
      packing_fee: 10,
      image: "assets/ugali.jpg",
    },
    {
      id: 2,
      food_id: 0,
      title: "Brown",
      stock: 13,
      price: 150,
      packing_fee: 10,
      image: "assets/brown_ugali.webp",
    },
    {
      id: 3,
      food_id: 2,
      title: "250 ml",
      stock: 1,
      price: 150,
      packing_fee: 0,
      image: "",
    },
    {
      id: 4,
      food_id: 3,
      title: "300 ml",
      stock: 3,
      price: 350,
      packing_fee: 0,
      image: "",
    },
  ],

  topping: [
    { id: 0, food_id: 0, title: "Cabbage", image: "assets/cabbage.webp" },
    { id: 1, food_id: 0, title: "Kales", image: "assets/collard.webp" },
    { id: 2, food_id: 0, title: "Spinach", image: "assets/spinach.webp" },
  ],
  services: [
    {
      id: 0,
      image: "",
      display_on_menu: true,
      title: "Swimming",
      store_id: 1,
    },
    // {
    //   id: 1,
    //   image: "",
    //   display_on_menu: true,
    //   title: "Outside catering",
    //   store_id: 1,
    // },
  ],
  service_variants: [
    {
      id: 0,
      service_id: 0,
      title: "Children",
      available: true,
      price: 300,
      booking: 200,
      image: "",
    },
    {
      id: 1,
      service_id: 0,
      title: "Adults",
      available: true,
      price: 500,
      booking: 200,
      image: "",
    },
  ],
};
const inventorySlice = createSlice({
  initialState: initialState,
  name: "inventory",
  reducers: {
    addStore: (state, action) => {},
  },
});

export const { addStore } = inventorySlice.actions;
export default inventorySlice.reducer;
export const storeSelector = (state) => state.inventory.stores;
export const getFoodVariants = (state) => state.inventory.variants;
export const getService = (state) => state.inventory.services;
export const getServiceVariants = (state) => state.inventory.service_variants;
export const getFoodTopping = (state) => state.inventory.topping;
export const columns = { xs: 9, sm: 9, md: 12, lg: 12, xl: 15 };
