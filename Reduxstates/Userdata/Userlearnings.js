import { createSlice } from "@reduxjs/toolkit";
const Userlearnings = createSlice({
    name:'userlearnings',
    initialState:{
        learnings:[],
        isFetched:false
    },
    reducers:{
        storeUsersLearnings:(state,action)=>{
            state.learnings=[...action.payload];
            state.isFetched=true;
        },
        updateEachUserLearnings:(state,action)=>{
            state.learnings = state.learnings.map((item)=>{
                return item.subjectId===action.payload.subjectId?{
                    ...item,
                    answeredCount:item.answeredCount+1
                }:item;
            })
        },
        resetUserLearingsCount:(state,action)=>{
            state.learnings = state.learnings.map((item)=>{
                return item.subjectId===action.payload?{
                    ...item,
                    answeredCount:0
                }:item;
            })
        },
        clearUserLearings:(state)=>{
            state.learnings =[];
            state.isFetched = false;
        }
    }
});

export const {storeUsersLearnings,updateEachUserLearnings , clearUserLearings,resetUserLearingsCount} = Userlearnings.actions;
export default Userlearnings.reducer;