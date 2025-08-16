import { createSlice } from "@reduxjs/toolkit";
const Userquestions = createSlice({
    name:'userquestions',
    initialState:{
        examquestions:[],
        subjectId:''
    },
    reducers:{
        storeUserQuestions:(state,action)=>{
            state.examquestions=[...action.payload];
        },
        modifyUserExamSubjectId:(state,action)=>{
            state.subjectId=action.payload;
        },
        clearUserQuestions:(state)=>{
            state.examquestions=[];
            state.subjectId='';
        }
    }
});

export const {storeUserQuestions,modifyUserExamSubjectId,clearUserQuestions} = Userquestions.actions;
export default Userquestions.reducer;