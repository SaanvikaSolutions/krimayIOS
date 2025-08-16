import React, { useEffect, useState } from "react";
import { Alert, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { AllKeyAreas, EachKeyArea, SubjectCourseName, SubjectDescription, SubjectDesHead, SubjectHeading, SubjectName, SubjectPrice, subjectStyles, SubjectTrailBtns, SubjectTrailEachBtn, SubjectTrailEachBtnText } from "./Subjectintro.styles";

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { API_URL } from "../../Data/Data";
import UseCourses from "../Customhooks/UseCourses";
import { useSelector } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import useWishlist from "../Customhooks/useWishlist";
import useCart from "../Customhooks/useCart";
import { useNavigation } from "@react-navigation/native";
import usePrice from "../Customhooks/usePrice";
import Showloading from "../Common/Showloading";
import UserLearnings from "../Customhooks/UserLearnings";
import { EachCourseStart } from "../Home/Home.style";
import { ExamIntroBackBtn } from "../MngExam/Examintro/Examintro.styles";
import FontAwesome from 'react-native-vector-icons/FontAwesome';

function Subjectintro({ route }) {
    useWishlist();
    UseCourses();
    useCart();
    usePrice();
    UserLearnings();
    const { subjectId } = route.params;
    const navigation = useNavigation();
    const [load, setShowloading] = useState(false);

    const userId = useSelector(state => state.userdata.uid);
    const allCourses = useSelector(state => state.coursestate.allCourses);
    const cartItems = useSelector(state => state.cartdata.cartItems);
    const wishItems = useSelector(state => state.wishlistdata.items);
    const allPrices = useSelector(state => state.pricesstate.allPrices);
    const userLearnings = useSelector(state => state.userlearnings.learnings);

    const [subjectData, setSubjectData] = useState({ //taking the subject data
        autogenerate: false,
        courseId: '',
        subjectId: '',
        subjectName: '',
        subjectDescription: '',
        displayimageurl: '',
        lastupdate: new Date(),
        userwillLearn: '',
        keyAreas: []
    });

    //ADDING ITEM TO WISHLIST
    async function handleAddToWishlist(userId, subjectId) {
        setShowloading(true);
        const token = await AsyncStorage.getItem('token');
        try {
            const wishAbort = new AbortController();
            const AbortTimeout = setTimeout(() => { wishAbort.abort() }, 10000);
            const response = await fetch(`${API_URL}/wishlist/addItemInWishlist`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    userId: userId,
                    subjectId: subjectId
                }),
                signal: wishAbort.signal
            });
            clearTimeout(AbortTimeout);
            const resData = await response.json();
            console.log('here us the resdata', resData);
            if (resData.success) {
                console.log(resData.message);
            } else {
                console.log(resData.message);
            }
        } catch (err) {
            console.error(err.message);
        } finally {
            setShowloading(false);
        }
    }

    //REMOVING ITEM IN WISHLIST
    async function handleRemoveFromWishlist(userId, subjectId) {
        setShowloading(true);
        const token = await AsyncStorage.getItem('token');
        try {
            const wishRemoveAbort = new AbortController();
            const AbortRemoveTimeout = setTimeout(() => { wishRemoveAbort.abort() }, 10000);
            const response = await fetch(`${API_URL}/wishlist/removeItemInWishlist`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    userId: userId,
                    subjectId: subjectId
                }),
                signal: wishRemoveAbort.signal
            });
            clearTimeout(AbortRemoveTimeout);
            const resData = await response.json();
            if (resData.success) {
                console.log(resData.message);
            } else {
                console.log(resData.message);
            }
        } catch (err) {
            console.error(err.message);
        } finally {
            setShowloading(false);
        }
    }

    //Find Course name
    function getCourseName(cid) {
        const course = allCourses.find(item => item.courseId === cid);
        return course ? course.courseName : '';
    }

    //FUNCTION TO FIND THE SUBJECT IN WISHLIST OR NOT
    function handleFindWishlistSubject(subjectId) {
        const result = wishItems.find((item) => item === subjectId);
        return result ? true : false;
    }

    //ADDING ITEM TO CART
    async function handleAddToCart() {
        const token = await AsyncStorage.getItem('token');
        try {
            // console.log(cartItems);
            if (!cartItems.includes(subjectId)) {
                const cartAbort = new AbortController();
                const AbortTimeout = setTimeout(() => { cartAbort.abort() }, 10000);
                const response = await fetch(`${API_URL}/cart/addCartItem`, {
                    method: 'PUT',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        userId: userId,
                        subjectId: subjectId
                    }),
                    signal: cartAbort.signal
                });
                clearTimeout(AbortTimeout);
                const resData = await response.json();
                if (resData.success) {
                    Alert.alert('successfully Added!!');
                } else {
                    Alert.alert('Error While Adding To Cart');
                }
            } else {
                Alert.alert("Already Added!!");
            }
        } catch (err) {
            console.error(err.message);
            Alert.alert(err.message, "error");
        }
    }

    function handleSendPriceData(sid, subfield) {
        const price = allPrices.find(item => item.pricingId === sid);
        return price ? price[`${subfield}`] : '';
    }

    function priceAfterDiscount(sid) {
        const subjectprice = allPrices.find(item => item.pricingId === sid);
        if (subjectprice) {
            let tp = subjectprice.price;
            let td = subjectprice.discount;
            let totalmoney = tp - Math.ceil(((td * tp) / 100));
            return totalmoney;
        }
        return 0;
    }

    const findSubjectInMyLearn = (subjectId) => {
        const tempfind = userLearnings.find(item => item.subjectId === subjectId);
        return tempfind ? tempfind.status!=='expired'?true : false:false;
    }

    useEffect(() => {
        if (subjectId) {
            async function handleFetchSubject() {
                try {
                    const response = await fetch(`${API_URL}/subjects/getEachSubject`, {
                        method: 'POST',
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            subjectId: subjectId
                        }),
                    });
                    const resData = await response.json();
                    if (resData.success) {
                        setSubjectData(prev => ({
                            ...prev,
                            ...resData.subjectdata
                        }));
                    } else {
                        console.log(resData.message);
                    }
                } catch (err) {
                    console.error(err.message);
                }
            }
            handleFetchSubject();
        }
    }, [subjectId])
    return (
        <>
            <ScrollView style={{ flex: 1, backgroundColor: 'white' }}>
                <TouchableOpacity activeOpacity={0.6} onPress={()=>navigation.goBack()} style={{padding:5}}>
                <ExamIntroBackBtn>
                    <FontAwesome name="angle-left" size={20} color={'#2148c0'}/>
                    <Text style={{color:'#2148c0'}}>Back</Text>
                </ExamIntroBackBtn>
                </TouchableOpacity>
                <View style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', margin: 10 }}>
                    <View style={{ width: 250, height: 130, borderRadius: 5, overflow: 'hidden' }}>
                        <Image source={subjectData.displayimageurl ? { uri: subjectData.displayimageurl } : require('../../Images/Homepage/subject2.png')} style={{ width: '100%', height: '100%', resizeMode: 'cover' }} />
                    </View>
                </View>

                <View style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <SubjectHeading>
                        <SubjectName>{subjectData.subjectName}</SubjectName>
                        <SubjectCourseName>{getCourseName(subjectData.courseId)}</SubjectCourseName>
                        <SubjectPrice>₹{priceAfterDiscount('SUBPRC001', 'price')}/-
                            {/* <Text style={{textDecorationLine:'line-through',fontSize:11,color:'black'}}>{handleSendPriceData('SUBPRC001','price')}</Text> */}
                        </SubjectPrice>
                    </SubjectHeading>


                    {
                        findSubjectInMyLearn(subjectId) ?
                        <TouchableOpacity activeOpacity={0.6} onPress={() => navigation.navigate('Examintro', { subjectId: subjectId, courseId: subjectData.courseId})} style={{width:'70%'}}>
                            <View style={subjectStyles.continueLearingBtn}>
                                <Text style={{color:'white',fontSize:12,textTransform:'capitalize',textAlign:'center'}}>continue learning</Text>
                            </View>
                            </TouchableOpacity>
                            :
                            <SubjectTrailBtns>
                                <TouchableOpacity activeOpacity={0.5}>
                                    {handleFindWishlistSubject(subjectId) ? <MaterialCommunityIcons name="heart" size={25} color={'red'} onPress={() => handleRemoveFromWishlist(userId, subjectId)} /> :
                                        <MaterialCommunityIcons name="cards-heart-outline" size={25} color={'red'} onPress={() => handleAddToWishlist(userId, subjectId)} />}
                                </TouchableOpacity>
                                <TouchableOpacity activeOpacity={0.6} onPress={() => navigation.navigate('Trailexamintro', { subjectId: subjectData.subjectId, courseId: subjectData.courseId })}>
                                    <SubjectTrailEachBtn>
                                        <SubjectTrailEachBtnText>start free trail</SubjectTrailEachBtnText>
                                    </SubjectTrailEachBtn>
                                </TouchableOpacity>
                                <TouchableOpacity activeOpacity={0.6} onPress={() => handleAddToCart()}>
                                    <SubjectTrailEachBtn>
                                        <SubjectTrailEachBtnText>Add to cart</SubjectTrailEachBtnText>
                                    </SubjectTrailEachBtn>
                                </TouchableOpacity>
                            </SubjectTrailBtns>
                    }
                </View>

                <SubjectDescription>
                    {subjectData.subjectDescription}
                </SubjectDescription>

                {/* what you will learn */}
                <SubjectDesHead>
                    What you will learn
                </SubjectDesHead>
                <SubjectDescription>
                    {subjectData.userwillLearn}
                </SubjectDescription>

                {/* key areas covered */}
                <SubjectDesHead>
                    key areas covered
                </SubjectDesHead>

                <AllKeyAreas>
                    {
                        subjectData.keyAreas.map((keyarea, idx) => (
                            <EachKeyArea key={idx}>
                                <Text style={{ color: '#00B412', fontSize: 14 }}>✔</Text>
                                <Text style={{ fontSize: 14, color: '#616161' }}>{keyarea}</Text>
                            </EachKeyArea>
                        ))
                    }


                    {/* <EachKeyArea>
                        <Text style={{color:'#00B412',fontSize:14}}>✔</Text>
                        <Text style={{fontSize:14,color:'#616161'}}>open surgery</Text>
                    </EachKeyArea>

                    <EachKeyArea>
                        <Text style={{color:'#00B412',fontSize:14}}>✔</Text>
                        <Text style={{fontSize:14,color:'#616161'}}>open surgery</Text>
                    </EachKeyArea>

                    <EachKeyArea>
                        <Text style={{color:'#00B412',fontSize:14}}>✔</Text>
                        <Text style={{fontSize:14,color:'#616161'}}>open surgery</Text>
                    </EachKeyArea>

                    <EachKeyArea>
                        <Text style={{color:'#00B412',fontSize:14}}>✔</Text>
                        <Text style={{fontSize:14,color:'#616161'}}>open surgery</Text>
                    </EachKeyArea> */}
                </AllKeyAreas>

            </ScrollView>
            {load && <Showloading />}
        </>
    );
}

export default Subjectintro;