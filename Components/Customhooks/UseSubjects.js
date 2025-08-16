import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { API_URL, getSocket } from "../../Data/Data";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { addANewSubject, deleteASubject, storeSubjects, updateAExistSubject, updateSubjectPriority } from "../../Reduxstates/Subjects/Subjectstate";


function UseSubjects(){
    const dispatch = useDispatch();
    const subjectsFetched = useSelector(state=>state.subjectstate.subjectsFetched);

    useEffect(()=>{
        if(!subjectsFetched){
            const socket = getSocket();
            //ADD A NEW SUBJECT
            const handleAddNewSubject =(data)=>{
                dispatch(addANewSubject(data.data));
            }

            if(!socket.hasListeners('addedNewSubject')){
                socket.on('addedNewSubject',handleAddNewSubject)
            }

            //update priority
            const handleupdatePriority = (data) =>{
                console.log(data.data);
                dispatch(updateSubjectPriority(data.data));
            }
            if(!socket.hasListeners('updatesubjectpriority')){
                socket.on('updatesubjectpriority',handleupdatePriority);
            }

            //UPDATE AN EXISTING SUBJECT
            const handleUpdateExistingSubject =(data)=>{
                dispatch(updateAExistSubject(data.data));
            }
            if(!socket.hasListeners('updateASubject')){
                socket.on('updateASubject',handleUpdateExistingSubject);
            }

            //DELETE A SUBJECT
            const handleDeleteASubject = (data)=>{
                dispatch(deleteASubject(data.data));
            }
            if(!socket.hasListeners('deleteASubject')){
                socket.on('deleteASubject',handleDeleteASubject);
            }
            async function handleFetchSubjects(){
                const token = await AsyncStorage.getItem('token');
                try{
                    const response = await fetch(`${API_URL}/subjects/getAllSubjects`,{
                        method:'GET',
                        headers:{
                            'Authorization': `Bearer ${token}`,
                            "Content-Type":"application/json"
                        },
                    });

                    const resData = await response.json();

                    if(resData.success){
                        dispatch(storeSubjects(resData.subjects));
                    }else{
                        console.log(resData.message);
                    }

                }catch(err){
                    console.error('getting an error while fetching the subjects data: ',err.message);
                }
            }
            handleFetchSubjects();
        }
    },[subjectsFetched,dispatch]);
}

export default UseSubjects;