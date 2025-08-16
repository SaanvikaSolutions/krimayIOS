import React, { useState } from "react";
import { Alert, Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SettingStyles } from "./Settings.styles";
import Showloading from "../../Common/Showloading";
import { API_URL, getSocket } from "../../../Data/Data";
import userDetails from "../../Customhooks/userDetails";
import { useDispatch, useSelector } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { clearCourses } from "../../../Reduxstates/Courses/Coursestate";
import { clearPrices } from "../../../Reduxstates/Prices/Pricesstate";
import { clearSubjects } from "../../../Reduxstates/Subjects/Subjectstate";
import { clearUserData } from "../../../Reduxstates/Userdata/Userdata";
import { clearUserQuestions } from "../../../Reduxstates/Userquestions/Userquestions";
import { clearCartItems } from "../../../Reduxstates/Userdata/Cartdata";
import { clearUserWishItems } from "../../../Reduxstates/Userdata/Wishlistdata";
import { clearUserPersonalDetails } from "../../../Reduxstates/Userdata/Userpersonaldetails";
import { clearUserLearings } from "../../../Reduxstates/Userdata/Userlearnings";
import { useNavigation } from "@react-navigation/native";

function Settings(){
    userDetails();
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const [deleteAccount,setDeleteAccount] = useState(false);
    const [loading,setLoading] = useState(false);

    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const uid = useSelector(state => state.userdata.uid);
    const isAuthed = useSelector(state => state.userdata.isAuthed);

    //function to change the password
    async function handleChangePassword() {
        setLoading(true);
        try {
            if (passwordData.newPassword === passwordData.confirmPassword && passwordData.newPassword.trim()!=='') {
                const response = await fetch(`${API_URL}/users/changeuserpassword`, {
                    method: 'POST',
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        userid:uid,
                        ...passwordData
                    }),
                });
                const resData = await response.json();
                if (resData.success) {
                    Alert.alert(resData.message);
                    setPasswordData({
                        currentPassword: '',
                        newPassword: '',
                        confirmPassword: ''
                    });
                    //logout when user change the password

                } else {
                    Alert.alert(resData.message);
                }
            } else {
                Alert.alert('new password and confirm password should be same');
            }
        } catch (err) {
            Alert.alert(err.message);
        } finally {
            setLoading(false);
        }
    }

    //function to logout
    function handleLogout() {
        let socket = getSocket();
        AsyncStorage.removeItem('token');
        console.log('successfully logged out!!');
        
        dispatch(clearCourses());//clearing the courses
        dispatch(clearPrices());//clearing prices
        dispatch(clearSubjects());//clearing the subjects data
        dispatch(clearUserData());//clearing the userdata
        dispatch(clearUserQuestions());//clearingthe user questions
        dispatch(clearCartItems());//clear cart items
        dispatch(clearUserWishItems());//clearing the user wishlist
        dispatch(clearUserPersonalDetails());//clear user personal details
        dispatch(clearUserLearings());//lets clear user learnings
        
        console.log('listener',socket.listeners('addedNewCourse'));
        socket.removeAllListeners();//remove all listenrs
        

        if (isAuthed === false && uid !== '') {
            navigation.navigate('Signin');
        }
    }
    //handle function to delte the user
    async function handleDeleteUserAccount(){
        setLoading(true);
        try{ 
            const token = await AsyncStorage.getItem('token');
            const abortCon = new AbortController();
            const abortTime = setTimeout(()=>abortCon.abort(),10000);
            const response = await fetch(`${API_URL}/users/deleteUserAccount/${uid}`,{
                method:'DELETE',
                headers:{
                    'Authorization':`Bearer ${token}`,
                    "Content-Type":"application/json"
                },
                signal:abortCon.signal
            });
            clearTimeout(abortTime);
            const resData = await response.json();
            if(resData.success){
                handleLogout();//logout the user
            }else{
                Alert.alert(resData.message);
            }
        }catch(err){
            console.log(err.message);
            Alert.alert(err.message);
        }finally{
            setLoading(false);
        }
    }

    //modal
    function handleShowModal(){
        return(
            <Modal visible={true} transparent={true} animationType='fade'>
                <View style={SettingStyles.modalView}>
                    <View style={SettingStyles.modalPopup}>
                        <Text  style={SettingStyles.popupTextOne}>Deleting your account is permanent and cannot be undone.</Text>
                        <Text style={SettingStyles.popupTextTwo}>All your data, including your wishlist, cart items, purchased subjects, and any other associated information, will be permanently deleted.</Text>
                        <View style={SettingStyles.accountModalBtns}>
                            <TouchableOpacity activeOpacity={0.4} onPress={()=>setDeleteAccount(false)}>
                            <View style={SettingStyles.modalEachButton}>
                                <Text style={{fontSize:14,fontWeight:500,color:'#2148c0'}}>Cancle</Text>
                            </View>
                            </TouchableOpacity>

                            <TouchableOpacity activeOpacity={0.4} onPress={()=>handleDeleteUserAccount()}>
                            <View style={SettingStyles.modalEachButton}>
                                <Text style={{fontSize:14,fontWeight:500,color:'red'}}>Delete</Text>
                            </View>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        )
    }

    return(
        <>
            <ScrollView contentContainerStyle={{flexGrow:1,backgroundColor:'white',padding:10}}>
                <View>
                    <Text style={SettingStyles.changePassHead}>Change Password</Text>
                    <Text style={SettingStyles.changePassTag}>Here you can change your password to your account.</Text>
                    {/* old password */}
                    <View>
                        <Text style={SettingStyles.changePassLabel}>Current Password</Text>
                        <TextInput placeholder="Enter Current Password" style={SettingStyles.changePassInput} multiline={false} numberOfLines={1}
                        value={passwordData.currentPassword} 
                        onChangeText={(text)=>setPasswordData(prev=>({
                            ...prev,
                            currentPassword:text
                        }))}
                        />
                    </View>
                    {/* New password */}
                    <View>
                        <Text style={SettingStyles.changePassLabel}>New Password</Text>
                        <TextInput placeholder="Enter New Password" style={SettingStyles.changePassInput} multiline={false} numberOfLines={1}
                        value={passwordData.newPassword} 
                        onChangeText={(text)=>setPasswordData(prev=>({
                            ...prev,
                            newPassword:text
                        }))} 
                        />
                    </View>

                    <View>
                        <Text style={SettingStyles.changePassLabel}>Confirm New Password</Text>
                        <TextInput placeholder="Confirm New Password" style={SettingStyles.changePassInput} multiline={false} numberOfLines={1}
                        value={passwordData.confirmPassword} 
                        onChangeText={(text)=>setPasswordData(prev=>({
                            ...prev,
                            confirmPassword:text
                        }))} secureTextEntry={true}/>
                    </View>

                    {/* Update Password Button */}
                    <TouchableOpacity activeOpacity={0.4} style={{width:150}} onPress={()=>handleChangePassword()}>
                    <View style={SettingStyles.changePassBtn}>
                        <Text style={{color:'white',fontWeight:400,fontSize:12,textAlign:'center'}}>Update Password</Text>
                    </View>
                    </TouchableOpacity>
                </View>

                {/* delete your account */}
                <View>
                    <Text style={SettingStyles.deleteAccHead}>Delete your account</Text>
                    <Text style={SettingStyles.deleteAccTag}>Are you sure you want to delete your account?</Text>
                    <TouchableOpacity activeOpacity={0.1} style={{width:100}} onPress={()=>setDeleteAccount(true)}>
                    <Text style={SettingStyles.deleteAccBtnTxt} >Delete Account</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
            {deleteAccount && handleShowModal()}
            {loading && <Showloading/>}
        </>
    );
}

export default Settings;