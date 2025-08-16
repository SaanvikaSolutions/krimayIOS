// import React, { useState } from "react";
// import { Alert, FlatList, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
// import { CartHeader, DisplayItemRight, EachCartImgCon, EachCartItem, EachCartItemCourseName, EachCartItemName, EachCartItemSubName, ProcessPriceText, ProcessToCheckBtn, ProcessToCheckOut } from "./Cartitems.styles";
// import { MyLearningExploreBtn } from "../Mylearnings/Mylearnings.styles";
// import { useNavigation } from "@react-navigation/native";
// import useCart from "../Customhooks/useCart";
// import { useDispatch, useSelector } from "react-redux";
// import AntDesign from 'react-native-vector-icons/AntDesign';
// import UseCourses from "../Customhooks/UseCourses";
// import UseSubjects from "../Customhooks/UseSubjects";
// import { API_URL, RZ_KEYID } from "../../Data/Data";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { EachCourseStart } from "../Home/Home.style";
// import usePrice from "../Customhooks/usePrice";
// import Showloading from "../Common/Showloading";
// import RazorpayCheckout from "react-native-razorpay";
// import { storeUsersLearnings } from "../../Reduxstates/Userdata/Userlearnings";

// function Cartitems() {
//     usePrice();
//     useCart();
//     UseCourses();
//     UseSubjects();
//     const dispatch = useDispatch();

//     const navigation = useNavigation();
//     const [load, setLoad] = useState(false);
//     // const [accessDays,setAccessDays] = useState(150);

//     const cartItems = useSelector(state => state.cartdata.cartItems);
//     const allCourses = useSelector(state => state.coursestate.allCourses);
//     const allSubjects = useSelector((state) => state.subjectstate.allSubjects);
//     const uid = useSelector(state => state.userdata.uid);
//     const allPrices = useSelector(state => state.pricesstate.allPrices);
//     const userEmail = useSelector(state => state.userdata.useremail);
//     const userPhone = useSelector(state => state.userdata.userphone);
//     const username = useSelector(state => state.userdata.username);

//     // console.log('username: ',username);
//     // console.log('user phone: ',userPhone);

//     //Find Course name
//     function getCourseName(cid) {
//         const course = allCourses.find(item => item.courseId === cid);
//         return course ? course.courseName : '';
//     }
//     //find the subject item present in the cart or not
//     function HandleFindCartItem(cid) {
//         const cartitem = cartItems.find((item) => item === cid);
//         return cartitem ? true : false;
//     }

//     //remove cart item
//     async function handleRemoveCartItem(userId, subjectId) {
//         setLoad(true);
//         const token = await AsyncStorage.getItem('token');
//         try {
//             const response = await fetch(`${API_URL}/cart/removeCartItem`, {
//                 method: 'PUT',
//                 headers: {
//                     'Authorization': `Bearer ${token}`,
//                     "Content-Type": "application/json"
//                 },
//                 body: JSON.stringify({
//                     userId: userId,
//                     subjectId: subjectId
//                 })
//             });
//             const resData = await response.json();
//             if (resData.success) {
//                 console.log('successfully removed')
//             } else {
//                 console.log('unable to remove');
//             }
//         } catch (err) {
//             console.log(err.message);
//         } finally {
//             setLoad(false);
//         }
//     }

//     function priceAfterDiscount(sid) {
//         const subjectprice = allPrices.find(item => item.pricingId === sid);
//         if (subjectprice) {
//             let tp = subjectprice.price;
//             let td = subjectprice.discount;
//             let totalmoney = tp - Math.ceil(((td * tp) / 100));
//             return totalmoney;
//         }
//         return 0;
//     }

//     //calculating the total cost
//     function totalCost() {
//         let scarr = [];
//         for (let i = 0; i < allPrices.length; i++) {
//             scarr.push({
//                 subjectCount: allPrices[i].subjectCount,
//                 price: allPrices[i].price,
//                 discount: allPrices[i].discount,
//                 // accessDuration:allPrices[i].accessDuration
//             });
//         }
//         scarr.sort((a, b) => b.subjectCount - a.subjectCount);
//         let j = 0;
//         let t_cart_items = cartItems.length;
//         let scarr_l = scarr.length;

//         if (scarr_l > 0) {
//             while (j < scarr_l && scarr[j].subjectCount > t_cart_items) {
//                 j++;
//             }
//             // setAccessDays(scarr[j].accessDuration); 
//             let bundle_amount = Number(scarr[j].price - Math.ceil(((scarr[j].discount * scarr[j].price) / 100)));
//             let remaing_subs = t_cart_items - scarr[j].subjectCount;
//             let remaing_subs_cost = remaing_subs * priceAfterDiscount('SUBPRC001');
//             return bundle_amount + remaing_subs_cost;
//         }

//         return 0;
//     }

//     // console.log('access duration : ',accessDays);

//     //get the subject course id
//     function findTheSubjectCourseId(sid) {
//         const subject = allSubjects.find(sub => sub.subjectId === sid);
//         return subject ? subject.courseId : ''
//     };

//     //proceed to pay
//     async function handleProceedToPay() {
//         // setLoad(true);
//         try {
//             let totalcost = totalCost();
//             if (totalcost > 0) { //creating an order

//                 const razres = await fetch(`${API_URL}/razorpay/orders`, {
//                     method: 'POST',
//                     headers: {
//                         "Content-Type": "application/json"
//                     },
//                     body: JSON.stringify({
//                         amount: totalcost,
//                         currency: 'INR'
//                     })
//                 });

//                 const order = await razres.json();


//                 //checkout 
//                 var options = {
//                     key: RZ_KEYID,
//                     amount: order.amount,
//                     currency: order.currency,
//                     name: 'KRIMAY',
//                     description: 'Order Payment',
//                     order_id: order.id,
//                     prefill: {
//                         name: `${username}`,
//                         email: `${userEmail}`,
//                         contact: `${userPhone}`
//                     },
//                     theme: {
//                         color: '#3399cc'
//                     },
//                 }

//                 let tempDays = 150;//total number of days access
//                 let scarr = [...allPrices];
//                 scarr.sort((a, b) => b.subjectCount - a.subjectCount);
//                 let j = 0;
//                 let t_cart_items = cartItems.length;
//                 let scarr_l = scarr.length;

//                 if (scarr_l > 0) {
//                     while (j < scarr_l && scarr[j].subjectCount > t_cart_items) {
//                         j++;
//                     }
//                     tempDays = scarr[j].accessDuration ? scarr[j].accessDuration : 150;
//                 }
//                 // console.log(tempDays);


//                 RazorpayCheckout.open(options).then(async (data) => {//for success 
//                     try {
//                         const tempSubjects = (cartItems || []).map((item) => ({
//                             userId: uid,
//                             subjectId: item,
//                             courseId: findTheSubjectCourseId(item),
//                             status: true,
//                             paymentId: data.razorpay_payment_id,
//                             paymentStatus: true,
//                             totalDays: tempDays,
//                             answeredQuestions: [],
//                             bookmarkQuestions: []
//                         }
//                         ));

//                         if (tempSubjects.length > 0) {
//                             const verifyRes = await fetch(`${API_URL}/razorpay/verifypayment`, {
//                                 method: 'POST',
//                                 headers: {
//                                     "Content-Type": "application/json"
//                                 },
//                                 body: JSON.stringify({
//                                     razorpay_order_id: data.razorpay_order_id,
//                                     razorpay_payment_id: data.razorpay_payment_id,
//                                     razorpay_signature: data.razorpay_signature,
//                                     subjects: tempSubjects,
//                                     userUID: uid,
//                                     amount: totalcost
//                                 }),
//                             });
//                             const verifyResData = await verifyRes.json();
//                             if (verifyResData.success) {
//                                 const verifyinnerresponse = await fetch(`${API_URL}/userSubjects/getEachUserSubjects/${uid}`);
//                                 const resData = await verifyinnerresponse.json();
//                                 if (resData.success) {
//                                     dispatch(storeUsersLearnings(resData.mysubjects));
//                                 } else {
//                                     console.log(resData.message);
//                                 }
//                             }
//                         }
//                     } catch (err) {
//                         console.log("Error in payment success handler:", err);
//                         Alert.alert('Error processing payment, please try again.');
//                     } finally {
//                         // setLoad(false);
//                     }


//                 }).catch((error) => {// when payment hit's error

//                     console.log('payment error: ', JSON.stringify(error));

//                     Alert.alert(`Payment Failed`);
//                     // setLoad(false);
//                 });




//             } else {
//                 Alert.alert('something went wrong , please try after some time!!');
//                 // setLoad(false);
//             }
//         } catch (err) {
//             console.log('last error: ', err.message);
//             // setLoad(false);
//         } finally {
//             // setLoad(false);
//         }
//     }


//     const RenderItem = ({ item }) => (
//         <EachCartItem>
//             <EachCartImgCon>
//                 <Image source={{ uri: item.displayimageurl }} style={{ width: '100%', height: '100%', resizeMode: 'cover' }} />
//             </EachCartImgCon>
//             <View style={{ flex: 1 }}>
//                 <EachCartItemName>
//                     <TouchableOpacity activeOpacity={0.6} onPress={() => navigation.navigate('Subjectintro', {
//                         subjectId: item.subjectId
//                     })}>
//                         <EachCartItemSubName >{item.subjectName}</EachCartItemSubName>
//                     </TouchableOpacity>
//                     <AntDesign name="close" size={20} color={'red'} onPress={() => handleRemoveCartItem(uid, item.subjectId)} />
//                 </EachCartItemName>
//                 <EachCartItemCourseName>{getCourseName(item.courseId)}</EachCartItemCourseName>
//                 <DisplayItemRight>
//                     <Text style={{ fontSize: 12 }}>Price: ₹{priceAfterDiscount('SUBPRC001', 'price')}/- </Text>
//                 </DisplayItemRight>
//             </View>
//         </EachCartItem>
//     )

//     return (
//         <>
//             {
//                 cartItems.length > 0 ?
//                     <>
//                         <View style={{ flex: 1, backgroundColor: 'white' }}>
//                             <CartHeader>
//                                 <Text
//                                     style={{
//                                         paddingTop: 5, paddingBottom: 5, fontSize: 16,
//                                         fontWeight: 500, textTransform: 'capitalize'
//                                     }}>Checkout your courses</Text>
//                             </CartHeader>
//                             <FlatList
//                                 data={allSubjects.filter((item) => HandleFindCartItem(item.subjectId))}
//                                 renderItem={RenderItem}
//                                 keyExtractor={(item, idx) => idx + 1}
//                             />

//                         </View>
//                         <View style={{ backgroundColor: 'white' }}>
//                             <ProcessToCheckOut>
//                                 <ProcessPriceText>Total Price : ₹{totalCost()}/- <Text style={{ fontSize: 10, fontWeight: 400 }}>( {cartItems.length} {`${cartItems.length > 1 ? 'subjects' : 'subject'}`} )</Text></ProcessPriceText>
//                                 <TouchableOpacity activeOpacity={0.6} onPress={() => handleProceedToPay()}>
//                                     <ProcessToCheckBtn>
//                                         <Text style={{ color: 'white', textTransform: 'capitalize', fontSize: 14, flex: 1, textAlign: 'center' }}>
//                                             process to checkout
//                                         </Text>
//                                     </ProcessToCheckBtn>
//                                 </TouchableOpacity>
//                             </ProcessToCheckOut>
//                         </View>
//                     </>
//                     :
//                     <View style={{ flex: 1, backgroundColor: 'white' }}>
//                         <View>
//                             <Text style={{ fontWeight: 500, fontSize: 14, textTransform: 'capitalize', padding: 10 }}>Cart</Text>
//                         </View>
//                         <View
//                             style={{
//                                 flex: 1, backgroundColor: 'white',
//                                 display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
//                             }}>
//                             <View style={{ width: 240, height: 200, overflow: 'hidden' }}>
//                                 <Image source={require('../../Images/CommonImages/Cartempty.png')} style={{ width: '100%', height: '100%', resizeMode: 'contain' }} />
//                             </View>
//                             <Text style={{
//                                 textAlign: 'center',
//                                 padding: 10, lineHeight: 20, fontSize: 14
//                             }}>Looks like you haven't added any subjects yet. Start exploring and add your favorite subjects to continue.</Text>
//                             <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate('Home')}>
//                                 <MyLearningExploreBtn>
//                                     <Text style={{ fontWeight: 400, color: '#2148c0' }}>+ Browse Subjects</Text>
//                                 </MyLearningExploreBtn>
//                             </TouchableOpacity>
//                         </View>
//                     </View>
//             }
//             {load && <Showloading />}
//         </>
//     );
// }

// export default Cartitems;                 