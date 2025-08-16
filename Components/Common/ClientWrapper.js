import { useEffect, useRef } from "react";
import { API_URL, userAgent } from "../../Data/Data";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useDispatch } from "react-redux";
import { clearUserData, storeUserData } from "../../Reduxstates/Userdata/Userdata";
import { Alert } from "react-native";
import { updateInitialState } from "../../Reduxstates/InternetState";



export default function ClientWrapper(){
    const dispatch = useDispatch();
    const fetchCheckOnlyonce = useRef(false);

    useEffect(()=>{
        if(!fetchCheckOnlyonce.current){
           
            async function fetchUser(){
                const token = await AsyncStorage.getItem('token');
                try{
                    if(token){
                        const response = await fetch(`${API_URL}/users/mobileCheckauth`,{
                            method:'GET',
                            headers:{
                                'Authorization': `Bearer ${token}`,
                                'Content-Type': 'application/json',
                                'User-Agent': userAgent
                            },
                        });
                        const data = await response.json();
                        if(!response.ok){
                            throw new Error(data.message||'Failed to fetch data');
                        }

                        if(data.user){
                            dispatch(storeUserData({
                                isAuthed:true,
                                role:data.user.role,
                                uid:data.user.uid,
                                username:data.user.fullName,
                                useremail:data.user.email,
                                userphone:data.user.phoneNumber?data.user.phoneNumber:''
                            }));
                        }
                    }else{
                        dispatch(clearUserData());
                    }
                    
                }catch(err){
                    // Alert.alert(err.message);
                    console.log(err.message)
                }finally{
                    dispatch(updateInitialState(false));
                }
            }
            fetchUser();
            fetchCheckOnlyonce.current = true;
            
        }
        
    },[dispatch]);
    return null;
}