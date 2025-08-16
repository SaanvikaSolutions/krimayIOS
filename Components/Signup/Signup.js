import React, { useState } from "react";
import { Alert, Image, Platform, Text, View } from "react-native";
import { SignupCon, SignupForm, SignupFormHead, SignupImg, TermsAndCondition } from "./Signup.styles";
import { Checkbox, TextInput } from "react-native-paper";
import { DonthaveAccount, DonthaveAccountInner, LoginButton, LoginButtonTxt, SignInLogoCon, SignInLogoImgOne, SignInLogoImgTwo } from "../Signin/Signin.styles";
import { useNavigation } from "@react-navigation/native";
import { Styles } from "../Common/Styles";
import { v4 as uuidv4 } from "uuid";
import { API_URL, userAgent } from "../../Data/Data";
import { storeUserData } from "../../Reduxstates/Userdata/Userdata";
import { useDispatch } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";

function Signup() {
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const [phone, setPhone] = useState('');
    const [errors, setErrors] = useState({});
    const [checked, setChecked] = useState(Platform.OS==='ios'?true:false);//this is agree or not agree 
    const [displayLoading , setDisplayLoading] = useState(false)
    const [userData , setUserData] = useState({
        uid: '',
        fullName: '',
        phoneNumber: '',
        email: '',
        role: 'user',
        category: '',
        password: '',
        repassword: '',
        address: '',
        imgurl: '',
        gender: '',
        pincode: ''
    });

    //handle function to create a user
    async function handleCreateAUser() {
        setDisplayLoading(true);

        try {
            if (userData.fullName !== '' && userData.phoneNumber !== '' && userData.email !== '' && userData.password.length >= 8 && userData.password === userData.repassword && checked) {
                const uid = uuidv4();
                if (uid) {
                    const response = await fetch(`${API_URL}/users/mobileRegisterUser`, {
                        method: 'POST',
                        headers: {
                            "Content-Type": "application/json",
                            'User-Agent': userAgent
                        },
                        body: JSON.stringify({
                            ...userData,
                            uid: uid
                        }),
                    });
                    const resData = await response.json();
                    if (resData.success) {
                        setUserData(prev => ({
                            ...prev,
                            uid: '',
                            fullName: '',
                            phoneNumber: '',
                            email: '',
                            role: 'user',
                            category: '',
                            password: '',
                            repassword: '',
                            address: '',
                            imgurl: '',
                            gender: '',
                            pincode: ''
                        }));
                        // showAlert(resData.message, "success");
                        setErrors({});
                        await AsyncStorage.setItem('token', resData.token);
                        dispatch(storeUserData({
                            isAuthed: true,
                            role: resData.user.role,
                            uid: resData.user.uid,
                            username: resData.user.fullName,
                            useremail: resData.user.email,
                            userphone: resData.user.phoneNumber
                        }));
                        
                    } else {
                        // showAlert(resData.message, "error");
                        Alert.alert(resData.message);
                    }
                }
            } else {
                let tempErrors = {};
                if (userData.fullName === '') tempErrors.fullName = 'please fill your name';
                if (userData.phoneNumber === '') tempErrors.phoneNumber = 'required';
                if (userData.email === '') tempErrors.email = 'required';
                if (userData.password < 8) tempErrors.password = 'Password must be atleast 8 characters';
                if (userData.password !== userData.repassword) tempErrors.repassword = 'password and re-password must be same';
                setErrors(tempErrors);
                // showAlert('Please Fill the Required Fields', 'warning');
            }
        } catch (err) {
            // showAlert(err.message, "error");
        } finally {
            setDisplayLoading(false);
        }
    }




    return (
        <>
            <SignupCon>
                <SignupImg>
                    <Image source={require('../../Images/CommonImages/signup.png')}
                        style={{ width: '100%', height: '100%', resizeMode: 'contain' }} />
                </SignupImg>
                <SignupFormHead>Create Your Account</SignupFormHead>
                <SignupForm>
                    <TextInput label="User Name" value={userData.fullName} onChangeText={(text) => setUserData(prev=>({
                        ...prev,
                        fullName:text
                    }))} style={{ width: '100%', backgroundColor: 'white' }} mode='outlined'
                        placeholder='Enter Your Name...' outlineColor='#DBDBDB' activeOutlineColor='#2148c0'/>
                        {errors.fullName && <Text style={{color:'red',fontStyle:'italic',fontSize:10,marginTop:-4}}>{errors.fullName}</Text>}

                    <TextInput label="Mobile Number" value={userData.phoneNumber} 
                    onChangeText={(text) => setUserData(prev=>({
                        ...prev,
                        phoneNumber:text
                    }))} style={{ width: '100%', backgroundColor: 'white' }} mode='outlined' keyboardType='numeric'
                        placeholder='Enter Your Phone Number...' outlineColor='#DBDBDB' activeOutlineColor='#2148c0' />
                        {errors.phoneNumber && <Text style={{color:'red',fontStyle:'italic',fontSize:10,marginTop:-4}}>{errors.phoneNumber}</Text>}


                    <TextInput label="Email Address" value={userData.email} 
                    onChangeText={(text) => setUserData(prev=>({
                        ...prev,
                        email:text
                    }))} style={{ width: '100%', backgroundColor: 'white' }} mode='outlined'
                        placeholder='Enter Your Email...' outlineColor='#DBDBDB' activeOutlineColor='#2148c0' />
                        {errors.email && <Text style={{color:'red',fontStyle:'italic',fontSize:10,marginTop:-4}}>{errors.email}</Text>}

                    <TextInput label="Password" value={userData.password} 
                    onChangeText={(text) => setUserData(prev=>({
                        ...prev,
                        password:text
                    }))} style={{ width: '100%', backgroundColor: 'white' }} mode='outlined'
                        placeholder='Enter Your password...' secureTextEntry={true} outlineColor='#DBDBDB' activeOutlineColor='#2148c0' />
                        {errors.password && <Text style={{color:'red',fontStyle:'italic',fontSize:10,marginTop:-4}}>{errors.password}</Text>}
                    <TextInput label="Confirm password" value={userData.repassword} 
                    onChangeText={(text) => setUserData(prev=>({
                        ...prev,
                        repassword:text
                    }))} style={{ width: '100%', backgroundColor: 'white' }} mode='outlined'
                        placeholder='Enter Confirm Password...' secureTextEntry={true} outlineColor='#DBDBDB' activeOutlineColor='#2148c0' />
                        {errors.repassword && <Text style={{color:'red',fontStyle:'italic',fontSize:10,marginTop:-4}}>{errors.repassword}</Text>}

                </SignupForm>

                <TermsAndCondition>
                    <Checkbox
                        status={checked ? 'checked' : 'unchecked'}
                        onPress={() => {
                            setChecked(!checked);
                        }}
                        color="#2148c0"
                    />
                    <DonthaveAccount style={{ height: 30 }}>I agree to the<DonthaveAccountInner onPress={()=>navigation.navigate('Termpolicy')}> Terms Policy</DonthaveAccountInner></DonthaveAccount>
                </TermsAndCondition>
                {
                    checked ?<LoginButton style={{ margin: 'auto', marginTop: 10 }} onPress={()=>handleCreateAUser()}>
                    <LoginButtonTxt>Sign Up</LoginButtonTxt>
                </LoginButton>:
                <LoginButton style={{ margin: 'auto', marginTop: 10 ,backgroundColor:'#e6e6e6'}}>
                    <LoginButtonTxt style={{color:'black'}}>Sign Up</LoginButtonTxt>
                </LoginButton>
                }
                

                <DonthaveAccount style={{ width: '90%', margin: 'auto' }}>Have any account ? <DonthaveAccountInner onPress={() => navigation.navigate('Signin')}>Sign In</DonthaveAccountInner></DonthaveAccount>
                <View 
                style={{width:'100%',height:100,flex:1}}>
                <SignInLogoCon style={{width:'100%',bottom:0,height:40}}>
                    <SignInLogoImgOne>
                        <Image source={require('../../Images/krimaylogo.png')} style={{ ...Styles.innerImage, resizeMode: 'contain' }} />
                    </SignInLogoImgOne>
                    <SignInLogoImgTwo>
                        <Image source={require('../../Images/krimayname.png')} style={{ ...Styles.innerImage, resizeMode: 'contain' }} />
                    </SignInLogoImgTwo>
                </SignInLogoCon>
                </View>

            </SignupCon>
            
        </>
    );
}

export default Signup;