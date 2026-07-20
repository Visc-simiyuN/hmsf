import { createSlice } from "@reduxjs/toolkit";
const init = {
  stores: [
    { id: 0, title: "Chemistry", capacity: 250, open: true },
    { id: 1, title: "Biology", capacity: 250, open: false },
  ],
  selected_lab: null,
  items: [
    {
      id: 0,
      item: "Weighing balance",
      quantity: 3,
      item_type:'fixed',
      unit: "Pcs",
      description: "scala",
    },
    {
      id: 1,
      item: "Sulphuric (VI) acid",
      quantity: 3,
      item_type:'consumable',
      unit: "Liters",
      description: "imported",
    },
  ],
  item_logs: [],
  stock_logs: [],
  deficit_logs: [],
  notifications:[],
  messages:[],
  requests:[],
};
const storeSlice = createSlice({
  name: "stores",
  initialState: init,
  reducers: {
    addStore: (state, { payload }) => {
      const exists = state.stores.some((store) => {
        return store.title.toLowerCase() === payload.title.toLowerCase();
      });
      if (!exists) {
        state.stores.push(payload);
        alert("Store created successfully!");
      } else {
        alert("Store already exists!");
      }
    },
    addItem: (state, { payload }) => {
      payload.item_type == "fixed"
        ? state.items.push({ ...payload, lab: state.selected_lab.id })
        : state.consumables.push({ ...payload, lab: state.selected_lab.id });
    },
    editItem: (state, { payload }) => {},
    disableItem: (state, { payload }) => {},
    stockItem: (state, { payload }) => {
      const editedItems = state.items.map(item=>{
        if(item.id===payload.id){
          item.quantity +=payload.quantity;
        }
        return item;
      })

      state.items = editedItems;
      
    },
    changeSelectedLab: (state, { payload }) => {
      state.selected_lab = payload;
    },
  },
});

export default storeSlice.reducer;
export const { addItem, stockItem } = storeSlice.actions;


