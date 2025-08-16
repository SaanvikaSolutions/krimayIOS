import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { API_URL } from "../../Data/Data";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { storeUsersLearnings } from "../../Reduxstates/Userdata/Userlearnings";

function  UserLearnings(){
    const dispatch = useDispatch();
    const learningsFetched = useSelector(state=>state.userlearnings.isFetched);
    const userId = useSelector(state=>state.userdata.uid);
    useEffect(()=>{
        if(!learningsFetched && userId){
            async function fetchUserLearings(){
                const token = await AsyncStorage.getItem('token');
                try{
                    if(token){
                     const response = await fetch(`${API_URL}/userSubjects/getEachUserSubjects/${userId}`,{
                        method:'GET',
                        headers:{
                            'Authorization': `Bearer ${token}`,
                            "Content-Type":"application/json"
                        }
                     });

                     const resData = await response.json();
                     if(!response.ok){
                        throw new Error(resData.message||'Failed to fetch data');
                     }

                     if(resData.success){
                        dispatch(storeUsersLearnings(resData.mysubjects));
                    }else{
                        console.log(resData.message);
                    }
                }
                }catch(err){
                    console.log(err.message);
                }
            }

            fetchUserLearings();
        }
    },[learningsFetched,userId,dispatch]);
}

export default UserLearnings;