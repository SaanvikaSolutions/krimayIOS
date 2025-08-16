import { createSlice } from "@reduxjs/toolkit";
const InternetState = createSlice({
    name:'internetstate',
    initialState:{
        initialNetLoading:true,
        internetCon:true,
    },
    reducers:{
        updateInitialState:(state,action)=>{
            state.initialNetLoading = action.payload;
        },
        updateInternetState:(state,action)=>{
            state.internetCon = action.payload;
        }
    }
});

export const {updateInitialState, updateInternetState} = InternetState.actions;
export default InternetState.reducer;