import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { HeaderCon, HeaderLogo, HeaderLogoImg, HeaderLogoImgInner, HeaderRightCon } from "./Headertop.styles";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from "@react-navigation/native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { useDispatch, useSelector } from "react-redux";
// import { clearUserData } from "../../Reduxstates/Userdata/Userdata";

function Headertop() {
    const navigation = useNavigation();
    
    return (
        <>
            <HeaderCon>
                
                <TouchableOpacity onPress={()=>navigation.navigate('Dashboard',{
                    screen:'Home'
                })}>
                <HeaderLogo>
                    
                    <HeaderLogoImg>
                        <HeaderLogoImgInner source={require('../../Images/krimaylogo.png')}/>
                    </HeaderLogoImg>
                    
                    <HeaderLogoImg style={{width:60,height:25}}>
                        <HeaderLogoImgInner source={require('../../Images/krimayname.png')}/>
                    </HeaderLogoImg>
                </HeaderLogo>
                </TouchableOpacity>
                
                <HeaderRightCon>
                    {/* <MaterialIcons name="notifications-none" size={25}/> */}
                    {/* <Feather name="heart" size={23} onPress={()=>navigation.navigate('Wishlist')}/> */}
                    <TouchableOpacity activeOpacity={0.3} onPress={()=>navigation.navigate('ProfilesHome')}>
                    <MaterialCommunityIcons name="account-circle-outline" size={28} color={'black'} />
                    </TouchableOpacity>
                </HeaderRightCon>
            </HeaderCon>
        </>
    );
}

export default Headertop;