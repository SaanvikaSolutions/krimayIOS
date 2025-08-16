import React from "react";
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { ProfileStyles } from "./ProfilesHome.styles";
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { clearUserData } from "../../../Reduxstates/Userdata/Userdata";
import userDetails from "../../Customhooks/userDetails";
import { clearPrices } from "../../../Reduxstates/Prices/Pricesstate";
import { clearSubjects } from "../../../Reduxstates/Subjects/Subjectstate";
import { clearCourses } from "../../../Reduxstates/Courses/Coursestate";
import { clearUserQuestions } from "../../../Reduxstates/Userquestions/Userquestions";
import { clearCartItems } from "../../../Reduxstates/Userdata/Cartdata";
import { clearUserWishItems } from "../../../Reduxstates/Userdata/Wishlistdata";
import { clearUserPersonalDetails } from "../../../Reduxstates/Userdata/Userpersonaldetails";
import { clearUserLearings } from "../../../Reduxstates/Userdata/Userlearnings";
import { API_URL, getSocket } from "../../../Data/Data";


function ProfilesHome() {
    userDetails();
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const isAuthed = useSelector(state => state.userdata.isAuthed);
    const uid = useSelector(state => state.userdata.uid);
    const personalDetails = useSelector(state => state.userpersonaldetails.details);

    async function handleLogout() {
        try {
            const token = await AsyncStorage.getItem('token');
            let socket = getSocket();
            const logoutAbort = new AbortController();
            const logoutrestime = setTimeout(() => { logoutAbort.abort() }, 10000);
            const response = await fetch(`${API_URL}/users/logout`, {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    uid: uid,
                    token: token
                }),
                signal: logoutAbort.signal
            });
            clearTimeout(logoutrestime);
            const resData = await response.json();

            if (resData.success) {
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

                // console.log('listener',socket.listeners('addedNewCourse'));
                socket.removeAllListeners();//remove all listenrs


                if (isAuthed === false && uid !== '') {
                    navigation.navigate('Signin');
                }
            } else {
                Alert.alert('Error', resData.message);
            }


        } catch (err) {
            console.log(err.message);
        }
    }
    return (
        <>
            <View style={{ backgroundColor: 'white', paddingLeft: 15, paddingTop: 15 }}>
                <TouchableOpacity activeOpacity={0.6} style={{ width: 90 }} onPress={() => navigation.goBack()}>
                    <View style={ProfileStyles.profileBack}>
                        <Entypo name="chevron-small-left" size={25} color='#2148c0' />
                        <Text style={{ color: '#2148c0', fontWeight: 500 }}>Back</Text>
                    </View>
                </TouchableOpacity>
            </View>
            <View style={ProfileStyles.profileHeader}>
                <View style={ProfileStyles.profileImgcard}>
                    <Text style={ProfileStyles.ProfileLetter}>{personalDetails.fullName ? personalDetails.fullName[0] : ''}</Text>
                </View>
                <View style={ProfileStyles.profileUserCon}>
                    <Text style={ProfileStyles.profileUserName}>{personalDetails.fullName ? personalDetails.fullName : ''}</Text>
                    <Text style={ProfileStyles.profileUserEmail}>{personalDetails.email ? personalDetails.email : ''}</Text>
                </View>
            </View>
            <View style={{ backgroundColor: 'white' }}>
                <View style={ProfileStyles.userUnderLine} />
            </View>

            <ScrollView style={[ProfileStyles.profileCon, { padding: 15 }]}>
                <View style={ProfileStyles.featuresCon}>
                    {/* details */}
                    <TouchableOpacity activeOpacity={0.3} onPress={() => navigation.navigate('Details')}>
                        <View style={ProfileStyles.eachFeature}>
                            <View style={ProfileStyles.eachFeatureInner}>
                                <MaterialCommunityIcons name="account-details-outline" size={20} color='#2148c0' />
                                <Text style={ProfileStyles.eachFeatureText}>Details</Text>
                            </View>
                            <Entypo name="chevron-small-right" size={20} color={'grey'} />
                        </View>
                    </TouchableOpacity>
                    {/* payments */}
                    <TouchableOpacity activeOpacity={0.3} onPress={() => navigation.navigate('Payments')}>
                        <View style={ProfileStyles.eachFeature}>
                            <View style={ProfileStyles.eachFeatureInner}>
                                <FontAwesome6 name="money-bills" size={18} color='#2148c0' />
                                <Text style={ProfileStyles.eachFeatureText}>Payments</Text>
                            </View>
                            <Entypo name="chevron-small-right" size={20} color={'grey'} />
                        </View>
                    </TouchableOpacity>
                    {/* settings */}
                    <TouchableOpacity activeOpacity={0.3} onPress={() => navigation.navigate('Settings')}>
                        <View style={ProfileStyles.eachFeature}>
                            <View style={ProfileStyles.eachFeatureInner}>
                                <AntDesign name="setting" size={20} color='#2148c0' />
                                <Text style={ProfileStyles.eachFeatureText}>Settings</Text>
                            </View>
                            <Entypo name="chevron-small-right" size={20} color={'grey'} />
                        </View>
                    </TouchableOpacity>
                    {/* notifications */}
                    {/* <TouchableOpacity activeOpacity={0.3}>
                        <View style={ProfileStyles.eachFeature}>
                            <View style={ProfileStyles.eachFeatureInner}>
                                <Ionicons name="notifications-outline" size={20} color='#2148c0' />
                                <Text style={ProfileStyles.eachFeatureText}>Notifications</Text>
                            </View>
                            <Entypo name="chevron-small-right" size={20} color={'grey'} />
                        </View>
                    </TouchableOpacity> */}
                    {/* contact support */}
                    <TouchableOpacity activeOpacity={0.3} onPress={() => navigation.navigate('Contactsupport')}>
                        <View style={[ProfileStyles.eachFeature, { borderBottomWidth: 0 }]}>
                            <View style={ProfileStyles.eachFeatureInner}>
                                <Ionicons name="call-outline" size={20} color='#2148c0' />
                                <Text style={ProfileStyles.eachFeatureText}>Contact support</Text>
                            </View>
                            <Entypo name="chevron-small-right" size={20} color={'grey'} />
                        </View>
                    </TouchableOpacity>

                </View>
            </ScrollView>
            <View style={ProfileStyles.logoutBtn}>
                <TouchableOpacity activeOpacity={0.4} onPress={() => handleLogout()}>
                    <View style={ProfileStyles.logoutBtn}>
                        <MaterialCommunityIcons name="logout" size={20} color='red' />
                        <Text style={{ fontSize: 14, color: 'red' }}>Logout</Text>
                    </View>
                </TouchableOpacity>
            </View>
        </>
    );
}

export default ProfilesHome;