import { createSlice } from "@reduxjs/toolkit";
const Subjectstate = createSlice({
    name:'subjectstate',
    initialState:{
        allSubjects:[],
        subjectsFetched:false

    },
    reducers: {
        storeSubjects: (state, action) => {
            state.allSubjects = [...action.payload].sort((a, b) => {
                let x = a.priority ? a.priority : 0;
                let y = b.priority ? b.priority : 0;
                return y - x;
            });
            state.subjectsFetched = true;
        },
        addANewSubject: (state, action) => {
            state.allSubjects = [action.payload, ...state.allSubjects];
        },
        updateAExistSubject: (state, action) => {
            state.allSubjects = state.allSubjects.map((subject) => {
                return subject.subjectId !== action.payload.subjectId ? subject : action.payload;
            });
        },
        updateSubjectPriority:(state,action)=>{
            state.allSubjects = [...state.allSubjects].map((subject)=>{
                return subject.subjectId !== action.payload.subjectId ? subject:{
                    ...subject,
                    priority:subject.priority?subject.priority+action.payload.value:0+action.payload.value
                }
            }).sort((a, b) => {
                let x = a.priority ? a.priority : 0;
                let y = b.priority ? b.priority : 0;
                return y - x;
            });
        },
        deleteASubject: (state, action) => {
            state.allSubjects = state.allSubjects.filter((subject) => subject.subjectId !== action.payload.subjectId);
        },
        deleteSubjectsInCourse: (state, action) => {
            state.allSubjects = state.allSubjects.filter((subject) => subject.courseId !== action.payload.courseId);
        },
        clearSubjects:(state)=>{
            state.allSubjects=[];
            state.subjectsFetched=false;
        }
    }
});

export const { storeSubjects, addANewSubject, clearSubjects ,updateSubjectPriority ,updateAExistSubject, deleteASubject, deleteSubjectsInCourse} = Subjectstate.actions;
export default Subjectstate.reducer;