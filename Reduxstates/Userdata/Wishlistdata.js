import { createSlice } from "@reduxjs/toolkit";
const Wishlistdata = createSlice({
    name:'wishlistdata',
    initialState:{
        items:[],
        wishfetched:false
    },
    reducers:{
        storeUserWishItems:(state,action)=>{
            state.items=[...action.payload];
            state.wishfetched=true;
        },
        clearUserWishItems:(state)=>{
            state.items=[];
            state.wishfetched=false;
        },
        addItemToWishlist:(state,action)=>{
            state.items = [...state.items,action.payload];
        },
        removeAWishItem:(state,action)=>{
            state.items = state.items.filter((item)=>item!==action.payload);
        }

    }
});
export const {storeUserWishItems,clearUserWishItems, addItemToWishlist , removeAWishItem} = Wishlistdata.actions;
export default Wishlistdata.reducer;