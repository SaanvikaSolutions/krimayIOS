import { createSlice } from "@reduxjs/toolkit";
const Cartdata = createSlice({
    name:'cartdata',
    initialState:{
        cartItems:[],
        cartFetched:false
    },
    reducers:{
        storeCartItems:(state,action)=>{
            state.cartItems=[...action.payload.cartItems];
            state.cartFetched=true;
        },
        addNewCartItem:(state,action)=>{
            state.cartItems=[...state.cartItems,action.payload];
        },
        removeACartItem:(state,action)=>{
            state.cartItems =state.cartItems.filter((item)=>item!==action.payload);
        },
        clearCartItems:(state)=>{
            state.cartItems=[];
            state.cartFetched=false;
        }
    }
});

export const {storeCartItems,clearCartItems,addNewCartItem,removeACartItem} = Cartdata.actions;
export default Cartdata.reducer;