import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { API_URL, getSocket } from "../../Data/Data";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createNewCourse, deleteAcourse, storeCourses, updateExistingCourse } from "../../Reduxstates/Courses/Coursestate";
import { deleteSubjectsInCourse } from "../../Reduxstates/Subjects/Subjectstate";

function UseCourses(){
    const dispatch = useDispatch();
    const coursesFetched = useSelector(state=>state.coursestate.coursesFetched);

    useEffect(()=>{
        if(!coursesFetched){
            const socket = getSocket();

            //Real Time Updates For Creating A Course
            const handleAddANewCourse =(data)=>{
                dispatch(createNewCourse(data.data));
            }
            if(!socket.hasListeners('addedNewCourse')){
                socket.on('addedNewCourse',handleAddANewCourse);
            }

            //Real Time Updates for Updating A  Course
            const handleUpdateExistingCourse =(data)=>{
                dispatch(updateExistingCourse(data.data));
            }

            if(!socket.hasListeners('updateExistCourse')){
                socket.on('updateExistCourse',handleUpdateExistingCourse);
            }

            //Real Time Updates For Deleting A Course
            const handleDeleteACourse =(data)=>{
                dispatch(deleteAcourse(data.data));
                dispatch(deleteSubjectsInCourse(data.data));
            }

            if(!socket.hasListeners('deleteExistCourse')){
                socket.on('deleteExistCourse',handleDeleteACourse)
            }


            async function handleFetchCourses(){
                const token = await AsyncStorage.getItem('token');
                try{
                    if(token){
                        const response = await fetch(`${API_URL}/courses/getAllCourses`,{
                            method:'GET',
                            headers:{
                                'Authorization': `Bearer ${token}`,
                                "Content-Type":"application/json"
                            }
                        });
                        const resData = await response.json();
                        if(resData.success){
                            dispatch(storeCourses(resData.courses));
                        }else{
                            console.log(resData.message);
                        }
                    }
                    
                }catch(err){

                }
            }

            handleFetchCourses();
        }
    },[coursesFetched,dispatch]);
}

export default UseCourses;