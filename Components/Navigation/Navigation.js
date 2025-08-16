import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Mylearnings from '../Mylearnings/Mylearnings';
import Headertop from '../Common/Headertop';
import Home from '../Home/Home';
// import Price from '../Price/Price';
// import Cartitems from '../Cartitems/Cartitems';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
// import Wishlist from '../Wishlist/Wishlist';
import Signin from '../Signin/Signin';
import Signup from '../Signup/Signup';
import { useSelector } from 'react-redux';
import Subjectintro from '../Subjectintro/Subjectintro';
import Examintro from '../MngExam/Examintro/Examintro';
import UserExam from '../MngExam/UserExam/UserExam';
import Trailexamintro from '../MngExam/Examintro/Trailexamintro';
import UserTrailExam from '../MngExam/UserExam/UserTrailExam';
import FreetrailEnd from '../MngExam/UserEndExam/FreetrailEnd';
import ExamEnd from '../MngExam/UserEndExam/ExamEnd';
import ProfilesHome from '../Profiles/ProfilesHome/ProfilesHome';
import Details from '../Profiles/Details/Details';
import Notifications from '../Profiles/Notifications/Notifications';
import Payments from '../Profiles/Payments/Payments';
import Contactsupport from '../Profiles/Contactsupport/Contactsupport';
import Settings from '../Profiles/Settings/Settings';
import Termpolicy from '../Termpolicy/Termpolicy';
import InitialLoading from '../Common/InitialLoading';
import Nointernet from '../Common/Nointernet';
import NetInfo from '@react-native-community/netinfo';
import { Text, View } from 'react-native';
import Bookmark from '../Mylearnings/Bookmark';
import Forgotpassword from '../Forgotpassword/Forgotpassword';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// const HomeStackNavigator = () =>(
//     <Stack.Navigator initialRouteName='Home' screenOptions={{headerShown:false}}>
//         <Stack.Screen name="Home" component={Home}/>
//     </Stack.Navigator>
// )


const Tabnavigator = () => (
    <Tab.Navigator screenOptions={{
        header: () => <Headertop />,
        tabBarStyle: {
            backgroundColor: '#2148c0',
            height: 60,
        },
        tabBarInactiveTintColor: '#AFC3FF'
    }}>
        <Tab.Screen name="Home" component={Home}
            options={({ route }) => ({
                title:'Home',
                tabBarActiveTintColor: 'white',
                tabBarIcon: ({ focused, color, size }) => <Ionicons name="home-outline" size={22} color={color} />,
        
            })} />
        <Tab.Screen name="Mycourses" component={Mylearnings}
            options={{
                title: 'My Courses',
                tabBarActiveTintColor: 'white',
                tabBarIcon: ({ focused, color, size }) => <MaterialCommunityIcons name="newspaper-variant-multiple-outline" size={22} color={color} />
            }} />
        {/* <Tab.Screen name="Price" component={Price}
            options={{
                title: 'Pricing',
                tabBarActiveTintColor: 'white',
                tabBarIcon: ({ focused, color, size }) => <Ionicons name="pricetags-outline" size={22} color={color} />
            }} />
        <Tab.Screen name="Cartitems" component={Cartitems}
            options={{
                title: 'Cart',
                tabBarActiveTintColor: 'white',
                tabBarIcon: ({ focused, color, size }) => <MaterialCommunityIcons name="cart-outline" size={22} color={color} />
            }} /> */}
    </Tab.Navigator>
);

function ConditionalNav(){
    const isAuthed = useSelector(state => state.userdata.isAuthed);
    const uid = useSelector(state => state.userdata.uid);
    const role = useSelector(state => state.userdata.role);
   
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName={(isAuthed && uid !== '')?'Dashboard':'Signin'} screenOptions={{ animation: 'none' }}>
                {/* <Stack.Screen name="Mylearnings" component={Mylearnings} options={{headerShown:false}}/> */}
                {
                    (isAuthed && uid !== '') === true ?
                        <>
                            <Stack.Screen name="Dashboard" component={Tabnavigator} options={{ headerShown: false }} />
                            {/* <Stack.Screen name="Wishlist" component={Wishlist} options={{
                                headerStyle:{
                                    backgroundColor:'#2148c0',
                                },
                                headerTitleStyle:{
                                    color:'white',
                                    fontSize:16,
                                    fontWeight:500,
                                },
                                headerTitleAlign:'center',
                                headerTintColor:'white'
                            }}/> */}
                            <Stack.Screen name="Subjectintro" component={Subjectintro} options={{
                                header:()=><Headertop/>
                            }}/>
                            <Stack.Screen name="Examintro" component={Examintro} options={{
                                headerShown:false
                            }} />
                            <Stack.Screen  name="Userexam" component={UserExam} options={{headerShown:false}} />
                            <Stack.Screen name="Trailexamintro" component={Trailexamintro} options={{headerShown:false}} />
                            <Stack.Screen name="Usertrailexam" component={UserTrailExam} options={{headerShown:false}} />
                            <Stack.Screen name="FreeTrailEnd" component={FreetrailEnd} options={{headerShown:false}}/>
                            <Stack.Screen name="ExamEnd" component={ExamEnd} options={{headerShown:false}}/>
                            <Stack.Screen name="Bookmark" component={Bookmark} 
                            options={{
                                headerTitle:'Bookmark Questions',
                                headerTitleAlign:'center',
                                headerBackTitle:"Back",
                                headerStyle:{
                                    backgroundColor:'#2148c0'
                                },
                                headerTitleStyle:{
                                    color:'white',
                                    fontSize:14,
                                    fontWeight:500
                                },
                                headerTintColor:'white',
                                
                            }}/>

                            {/* profiles */}
                            <Stack.Screen  name="ProfilesHome" component={ProfilesHome} options={{headerShown:false}}/>
                            <Stack.Screen  name="Details" component={Details} 
                            options={{
                                headerStyle:{
                                    backgroundColor:'#2148c0'
                                },
                                headerTitleAlign:'center',
                                headerTitle:'Details',
                                headerTitleStyle:{
                                    fontSize:14,
                                    color:'white',
                                    fontWeight:'500'
                                },
                                headerTintColor:'white',
                                headerBackTitle:'Back'

                            }}/>
                            <Stack.Screen  name="Notifications" component={Notifications} options={{headerShown:false}}/>
                            <Stack.Screen  name="Payments" component={Payments}
                            options={{
                                headerStyle:{
                                    backgroundColor:'#2148c0'
                                },
                                headerTitleAlign:'center',
                                headerTitleStyle:{
                                    color:'white',
                                    fontSize:14
                                },
                                headerBackTitle:"Back",
                                headerTintColor:'white'
                            }}/>
                            <Stack.Screen  name="Contactsupport" component={Contactsupport}
                             options={{
                                title:'Contact Support',
                                headerBackTitleStyle:{
                                    display:'none'
                                },
                                headerTintColor:'white',
                                headerStyle:{
                                    backgroundColor:'#2148c0'
                                },
                                headerTitleAlign:'center',
                                headerBackTitle:'Back'
                             }}/>
                            <Stack.Screen  name="Settings" component={Settings} 
                            options={{
                                headerStyle:{
                                    backgroundColor:'#2148c0'
                                },
                                headerTitle:'Settings',
                                headerTitleStyle:{
                                    fontSize:14,
                                    fontWeight:500,
                                    color:'white'
                                },
                                headerTitleAlign:'center',
                                headerTintColor:'white',
                                headerBackTitle:'Back'
                            }}/>

                        </>
                        :
                        <>
                            <Stack.Screen name="Signin" component={Signin} options={{ headerShown: false }} />
                            <Stack.Screen name="Signup" component={Signup} options={{ headerShown: false }} />
                            <Stack.Screen name="Forgotpassword" component={Forgotpassword} 
                            options={{
                                headerTitle:'Forgot Password',
                                headerBackTitle:'Back',
                                headerTitleAlign:'center',
                                headerTitleStyle:{
                                    fontSize:14
                                }
                            }} />
                        </>
                }
                <Stack.Screen name="Termpolicy" component={Termpolicy} options={{
                    title:'Terms and Conditions',
                    headerTitleAlign:'center',
                    headerStyle:{
                        backgroundColor:'#2148c0'
                    },
                    headerTitleStyle:{
                        color:'white',
                        fontSize:14
                    },
                    headerTintColor:'white'
                }}/>
            </Stack.Navigator>
        </NavigationContainer>
    );
}

function Navigation() {
     const initialNetLoading = useSelector(state=>state.internetstate.initialNetLoading);
      const internetCon = useSelector(state=>state.internetstate.internetCon);
    const [netCon , setNetCon] = useState(true);

    useEffect(()=>{
        NetInfo.fetch().then(state=>{
            setNetCon(state.isConnected);
        });
    },[]);
     return(
        <>
            {
                netCon===false?
                <Nointernet/>:
                (initialNetLoading ===false)?
                <ConditionalNav/>
                :<InitialLoading/>
            }
            {
                internetCon===false &&
                <View style={{width:'100%',height:20,backgroundColor:'red',position:'absolute',top:0}}>
                    <Text style={{color:'white',textAlign:'center',fontSize:11,textTransform:'capitalize'}}>no internet connection</Text>
                </View>
            }

        </>
     );
}

export default Navigation;