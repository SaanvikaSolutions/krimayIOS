import { createSlice } from "@reduxjs/toolkit";
const Userdata = createSlice({
    name:'userdata',
    initialState:{
        isAuthed:false,
        role:'',
        uid:'',
        username:'',
        useremail:'',
        userphone:''
    },
    reducers:{
        storeUserData:(state,action)=>{
            state.isAuthed = action.payload.isAuthed;
            state.role = action.payload.role;
            state.uid = action.payload.uid;
            state.username = action.payload.username;
            state.userphone = action.payload.userphone;
            state.useremail = action.payload.useremail;
        },
        clearUserData:(state,action)=>{
            state.isAuthed = false;
            state.role = '';
            state.uid = '';
            state.username = '';
            state.userphone = '';
        }
    }
});

export const {storeUserData,clearUserData} = Userdata.actions;
export default Userdata.reducer;