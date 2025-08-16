import { createSlice } from "@reduxjs/toolkit";
const Pricesstate = createSlice({
    name:'pricesstate',
    initialState:{
        allPrices:[],
        pricesFetched:false
    },
    reducers:{
        storePrices:(state,action)=>{
            state.allPrices=[...action.payload];
            state.pricesFetched=true;
        },
        updatePrices:(state,action)=>{
            state.allPrices =  state.allPrices.map((item)=>{
                return item.pricingId===action.payload.pricingId?action.payload:item;
            });
        },
        clearPrices:(state)=>{
            state.allPrices =[];
            state.pricesFetched=false;
        }
    }
});

export const {storePrices,updatePrices,clearPrices} = Pricesstate.actions;
export default Pricesstate.reducer;