import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { API_URL } from "../../Data/Data";
import { storeUserPersonalDetails } from "../../Reduxstates/Userdata/Userpersonaldetails";
import AsyncStorage from "@react-native-async-storage/async-storage";

function userDetails() {
    const dispatch = useDispatch();
    const uid = useSelector(state => state.userdata.uid);
    const detailsFetched = useSelector(state => state.userpersonaldetails.detailsFetched);
    // console.log('user unique id: ',uid);
    useEffect(() => {
        if (uid !== '' && !detailsFetched) {
            async function fetchUserPersonalDetails() {
                const token = await AsyncStorage.getItem('token');
                try {
                    if (token) {
                        const response = await fetch(`${API_URL}/users/userPersonalDetails/${uid}`, {
                            method: 'GET',
                            headers:{
                                'Authorization': `Bearer ${token}`,
                                "Content-Type":"application/json"
                            }
                        });
                        const resData = await response.json();
                        // console.log('response data: ',resData);
                        if (resData.success) {
                            dispatch(storeUserPersonalDetails(resData.details));
                        } else {
                            console.log(resData.message);
                        }
                    }

                } catch (err) {
                    console.log(err.message);
                }
            }
            fetchUserPersonalDetails();
        }
    }, [dispatch, uid]);
}

export default userDetails;