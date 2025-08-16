import { createSlice } from "@reduxjs/toolkit";

const Coursestate = createSlice({
    name:'coursestate',
    initialState:{
        allCourses:[],
        coursesFetched:false
    },
    reducers:{
        storeCourses:(state,action)=>{
            state.allCourses=[...action.payload];
            state.coursesFetched=true;
        },
        createNewCourse:(state,action)=>{
            state.allCourses = [action.payload,...state.allCourses];
        },
        updateExistingCourse:(state,action)=>{
            state.allCourses = state.allCourses.map((course)=>{
                return course.courseId===action.payload.courseId?action.payload:course;
            });
        },
        deleteAcourse:(state,action)=>{
            state.allCourses = state.allCourses.filter((course)=>course.courseId!==action.payload.courseId);
        },
        clearCourses:(state)=>{
            state.allCourses =[];
            state.coursesFetched = false;
        }
    }
});

export const {storeCourses , createNewCourse , updateExistingCourse,deleteAcourse,clearCourses} = Coursestate.actions;
export default Coursestate.reducer;