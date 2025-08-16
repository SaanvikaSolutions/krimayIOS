import { createSlice } from "@reduxjs/toolkit";
const Userpersonaldetails = createSlice({
    name:'userpersonaldetails',
    initialState:{
        details:{},
        detailsFetched:false
    },
    reducers:{
        storeUserPersonalDetails:(state,action)=>{
            state.details={...action.payload};
            state.detailsFetched=true;
        },
        clearUserPersonalDetails:(state)=>{
            state.details={};
            state.detailsFetched=false;
        }
    }
});

export const {storeUserPersonalDetails,clearUserPersonalDetails} = Userpersonaldetails.actions;
export default Userpersonaldetails.reducer;