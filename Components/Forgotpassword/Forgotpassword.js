import React, { useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";
import { PasswordStyles } from "./Forgotpassword.styles";
import { useSelector } from "react-redux";
import { API_URL } from "../../Data/Data";
import { useNavigation } from "@react-navigation/native";
import Showloading from "../Common/Showloading";

function Forgotpassword() {
    const navigation = useNavigation();
    const [showloading, setShowloading] = useState(false);
    const [mobileNumber, setMobileNumber] = useState('');
    const [userData, setUserData] = useState({
        isvalid: false,
        otp: '',
        uid: ''
    });
    const [userOtp, setUserOtp] = useState('');
    const [password, setPassword] = useState({
        newPassword: '',
        confirmPassword: ''
    });

    const isAuthed = useSelector(state => state.userdata.isAuthed);

    async function handleForgotPassword() {
        setShowloading(true);
        try {
            if (mobileNumber.length === 10) {
                const abortCon = new AbortController();
                const abortTime = setTimeout(() => abortCon.abort(), 10000);
                const response = await fetch(`${API_URL}/users/forgotpassword`, {
                    method: 'POST',
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        mobileNumber: mobileNumber
                    }),
                    signal: abortCon.signal
                });
                clearTimeout(abortTime);
                const resData = await response.json();
                // console.log(resData);
                if (resData.success) {
                    setUserData(prev => ({
                        ...prev,
                        isvalid: false,
                        otp: resData.onetime,
                        uid: resData.uid
                    }));
                    // Alert.alert('Successfully sent the OTP!!');
                } else {
                    setUserData({
                        isvalid: false,
                        otp: '',
                        uid: ''
                    })
                    if(resData.message.toLowerCase().includes('cast to number failed for value')){
                        Alert.alert('Please Enter The Valid Number');
                    }else{
                        Alert.alert(resData.message);
                    }
                    
                }
            } else {
                Alert.alert('please enter the valid mobile number', "warning");
            }


        } catch (err) {
            console.log(err.message);
        } finally {
            setShowloading(false);
        }
    }

    function handleOtp() {
        setShowloading(true);
        if (Number(userData.otp) === Number(userOtp)) {
            // Alert.alert('Successfully verified the OTP!!');
            setUserData(prev => ({
                ...prev,
                isvalid: true
            }));

        } else {
            Alert.alert('invalid OTP!!please try again', 'error');
            setUserData({
                isvalid: false,
                otp: '',
                uid: ''
            })
        }
        setShowloading(false);
    }

    async function handleResetPassword() {
        setShowloading(true);
        try {
            if (password.newPassword.length >= 8 && password.newPassword === password.confirmPassword) {
                const abortCon = new AbortController();
                const abortTime = setTimeout(() => abortCon.abort(), 10000);
                const response = await fetch(`${API_URL}/users/changeforgotpassword`, {
                    method: 'POST',
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        uid: userData.uid,
                        newPassword: password.newPassword
                    }),
                    signal: abortCon.signal
                })
                clearTimeout(abortTime);
                const resData = await response.json();
                if (resData.success) {
                    setUserData({
                        isvalid: false,
                        otp: '',
                        uid: ''
                    })
                    setPassword({
                        newPassword: '',
                        confirmPassword: ''
                    });
                    Alert.alert(resData.message);
                    navigation.navigate('Signin');
                } else {
                    Alert.alert(resData.message);
                }
            } else {
                Alert.alert('Error','Check Entered Password where password lenght >8 and new password and confirm password should be same');
            }
        } catch (err) {
            console.log(err.message);
        } finally {
            setShowloading(false);
        }
    }

    return (
        <>
            <View style={PasswordStyles.fgpcon}>

                {
                    !userData.isvalid && userData.otp === '' && userData.uid === '' &&
                    <View style={{ width: '90%' }}>
                        <TextInput
                            placeholder="Enter your mobile number.." inputMode='numeric' keyboardType='numeric'
                            placeholderTextColor={'#a5a5a5ff'}
                            style={PasswordStyles.fpgMobileInput}
                            value={mobileNumber} onChangeText={(text) => setMobileNumber(text.slice(0, 10))}
                        />
                        <TouchableOpacity activeOpacity={0.3} onPress={() => handleForgotPassword()}>
                            <View style={PasswordStyles.fgpBtn}>
                                <Text style={PasswordStyles.fgpBtnTxt}>Submit</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                }

                {/* opt */}
                {
                    !userData.isvalid && userData.otp !== '' && userData.uid !== '' &&
                    <View>
                        <TextInput
                            placeholder="Enter your OTP.." inputMode='numeric' keyboardType='numeric' maxLength={4}
                            placeholderTextColor={'#a5a5a5ff'}
                            style={PasswordStyles.fpgMobileInput}
                            value={userOtp} onChangeText={(text) => setUserOtp(text)}
                        />
                        <TouchableOpacity activeOpacity={0.3} onPress={() => handleOtp()}>
                            <View style={PasswordStyles.fgpBtn}>
                                <Text style={PasswordStyles.fgpBtnTxt}>Submit</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                }

                {/* update password */}
                {
                    userData.isvalid && userData.otp !== '' && userData.uid !== '' &&
                    <>
                        <Text style={PasswordStyles.fgplabel}>New Password:</Text>
                        <TextInput
                            placeholder="Enter your New Password.."
                            placeholderTextColor={'#a5a5a5ff'}
                            style={[PasswordStyles.fpgMobileInput,{textAlign:'left'}]} maxLength={20}
                            value={password.newPassword}
                            onChangeText={(text) => setPassword(prev => ({
                                ...prev,
                                newPassword: text.trim()
                            }))}
                        />
                        <Text style={PasswordStyles.fgplabel}>Confirm Password:</Text>
                        <TextInput
                            placeholder="Enter your Confirm Password.."
                            placeholderTextColor={'#a5a5a5ff'} secureTextEntry={true}
                            style={[PasswordStyles.fpgMobileInput,{textAlign:'left'}]} maxLength={20}
                            value={password.confirmPassword}
                            onChangeText={(text) => setPassword(prev => ({
                                ...prev,
                                confirmPassword: text.trim()
                            }))}
                        />
                        <TouchableOpacity activeOpacity={0.3} onPress={() => handleResetPassword()}>
                            <View style={PasswordStyles.fgpBtn}>
                                <Text style={PasswordStyles.fgpBtnTxt}>Submit</Text>
                            </View>
                        </TouchableOpacity>
                    </>
                }
            </View>
            {
                showloading && <Showloading/>
            }
        </>
    );
}

export default Forgotpassword;