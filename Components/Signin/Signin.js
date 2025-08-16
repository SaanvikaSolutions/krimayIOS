import React, { useState } from 'react';
import { Alert, Image, Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { DonthaveAccount, DonthaveAccountInner, ForgotPasswordTxt, LoginButton, LoginButtonTxt, SigninCon, SigninImg, SignInLogoCon, SignInLogoImgOne, SignInLogoImgTwo } from './Signin.styles';
import { Checkbox, TextInput } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { SignupFormHead, TermsAndCondition } from '../Signup/Signup.styles';
import { Styles } from '../Common/Styles';
import { API_URL, userAgent } from '../../Data/Data';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { storeUserData } from '../../Reduxstates/Userdata/Userdata';
import Showloading from '../Common/Showloading';

function Signin() {
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const [userData, setUserData] = useState({
        phoneNumber: '',
        password: ''
    });
    const [checked, setChecked] = useState(Platform.OS==='ios'?true:false);
    const [load,setLoad] = useState(false)

    //Function To Login
    async function handleuserLogin() {
        setLoad(true);
        try {
            // console.log('user send request')
            const response = await fetch(`${API_URL}/users/mobileLogin`, {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json",
                    'User-Agent': userAgent
                },
                body: JSON.stringify({
                    phoneNumber: userData.phoneNumber,
                    password: userData.password,
                    isMobile: true,
                }),
            });

            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || 'Login failed');
            }
            // console.log(data);

            await AsyncStorage.setItem('token', data.token);
            if (data.success) {
                dispatch(storeUserData({
                    isAuthed: true,
                    role: data.user.role,
                    uid: data.user.uid,
                    username: data.user.fullName,
                    useremail: data.user.email,
                    userphone: data.user.phoneNumber?data.user.phoneNumber:''
                }));
                // console.log('user got response');
            } else {
                Alert.alert(data.message);
            }



        } catch (err) {
            Alert.alert(err.message);
        }finally{
            setLoad(false);
        }
    }


    return (
        <>
        <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} // adjust for platform
      style={{ flex: 1 ,backgroundColor:'white'}}
        >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss} style={{flex:1,backgroundColor:'white'}}>
            <ScrollView style={{ flex: 1, backgroundColor: 'white' }} contentContainerStyle={{ flex: 1, backgroundColor: 'white' }}>
                <SigninCon>
                    <SigninImg>
                        <Image source={require('../../Images/CommonImages/signin.png')} style={{ width: '100%', height: '100%', resizeMode: 'contain' }} />
                    </SigninImg>

                    <SignupFormHead>Get Started</SignupFormHead>

                    <View style={{ width: '100%', padding: 20, display: 'flex', flexDirection: 'column', gap: 5 }}>
                        <TextInput label="Phone" inputMode='numeric' value={userData.phoneNumber} onChangeText={(text) => setUserData(prev => ({
                            ...prev,
                            phoneNumber: text
                        }))} style={{ width: '100%', backgroundColor: 'white' }} mode='outlined'
                            placeholder='Enter Your Phone Number...' outlineColor='#DBDBDB' activeOutlineColor='#2148c0' />

                        <TextInput label="Password" value={userData.password} onChangeText={(text) => setUserData(prev => ({
                            ...prev,
                            password: text
                        }))} secureTextEntry={true} style={{ width: '100%', backgroundColor: 'white' }} mode='outlined'
                            outlineColor='#DBDBDB' activeOutlineColor='#2148c0' />
                    </View>
                    <TermsAndCondition style={{ marginTop: -18 }}>
                        <Checkbox
                            status={checked ? 'checked' : 'unchecked'}
                            onPress={() => {
                                setChecked(!checked);
                            }}
                            color="#2148c0"
                        />
                        <DonthaveAccount style={{ height: 30 }}>I agree to the<DonthaveAccountInner onPress={()=>navigation.navigate('Termpolicy')}> Terms Policy</DonthaveAccountInner></DonthaveAccount>
                    </TermsAndCondition>
                    <ForgotPasswordTxt><Text onPress={()=>navigation.navigate('Forgotpassword')}>forgot password?</Text></ForgotPasswordTxt>

                    {(checked && userData.phoneNumber !== '' && userData.password !== '') === true ? 
                    
                    <LoginButton onPress={() => handleuserLogin()} activeOpacity={0.6}>
                        <LoginButtonTxt>Sign In</LoginButtonTxt>
                    </LoginButton> :
                        <LoginButton style={{ backgroundColor: '#e6e6e6' }}>
                            <LoginButtonTxt style={{ color: 'gray' }}>Sign In</LoginButtonTxt>
                        </LoginButton>
                    }

                    <DonthaveAccount>Don't have an account ? <DonthaveAccountInner onPress={() => navigation.navigate('Signup')}>Sign Up</DonthaveAccountInner></DonthaveAccount>
                    <SignInLogoCon>
                        <SignInLogoImgOne>
                            <Image source={require('../../Images/krimaylogo.png')} style={{ ...Styles.innerImage, resizeMode: 'contain' }} />
                        </SignInLogoImgOne>
                        <SignInLogoImgTwo>
                            <Image source={require('../../Images/krimayname.png')} style={{ ...Styles.innerImage, resizeMode: 'contain' }} />
                        </SignInLogoImgTwo>
                    </SignInLogoCon>
                </SigninCon>
            </ScrollView>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
            {load && <Showloading/> }
        </>
    );
}

export default Signin;