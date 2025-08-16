// import React, { useState } from "react";
// import { Alert, FlatList, Text, TouchableOpacity } from "react-native";
// import { View } from "react-native";
// import { WishlistEachItem, Wishlistsearch, WishlistSearchCon } from "./Wishlist.styles";
// import AntDesign from 'react-native-vector-icons/AntDesign';
// import { Styles } from "../Common/Styles";
// import { EachCartItemCourseName, EachCartItemName, EachCartItemSubName } from "../Cartitems/Cartitems.styles";
// import UseCourses from "../Customhooks/UseCourses";
// import UseSubjects from "../Customhooks/UseSubjects";
// import useWishlist from "../Customhooks/useWishlist";
// import { useSelector } from "react-redux";
// import { Image } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import { MyLearningExploreBtn } from "../Mylearnings/Mylearnings.styles";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { API_URL } from "../../Data/Data";
// import useCart from "../Customhooks/useCart";



// function Wishlist() {
//     UseCourses();
//     UseSubjects();
//     useWishlist();
//     useCart();

//     const navigation = useNavigation();
//     const[showloading,setShowloading] = useState(false);
//     const [searchFilter,setSearchFilter] = useState('');
//     const allCourses = useSelector(state => state.coursestate.allCourses);
//     const allSubjects = useSelector((state) => state.subjectstate.allSubjects);
//     const wishItems = useSelector(state => state.wishlistdata.items);
//     const cartItems = useSelector(state => state.cartdata.cartItems);
//     const uid =useSelector(state=>state.userdata.uid);

//     //Find Course name
//     function getCourseName(cid) {
//         const course = allCourses.find(item => item.courseId === cid);
//         return course ? course.courseName : '';
//     }

//     //function find the wishlist exists or not
//     function findWishlistItem(wid){
//         const wishitem = wishItems.find((item)=>item===wid);
//         return wishitem?true:false;
//     }

//     //REMOVING ITEM IN WISHLIST
//     async function handleRemoveFromWishlist(userId,subjectId){
//         setShowloading(true);
//         const token = await AsyncStorage.getItem('token');
//         try{
//             const wishRemoveAbort = new AbortController();
//             const AbortRemoveTimeout = setTimeout(()=>{wishRemoveAbort.abort()},10000);
//             const response = await fetch(`${API_URL}/wishlist/removeItemInWishlist`,{
//                 method:'PUT',
//                 headers:{
//                     'Authorization': `Bearer ${token}`,
//                     "Content-Type":"application/json"
//                 },
//                 body:JSON.stringify({
//                     userId:userId,
//                     subjectId:subjectId
//                 }),
//                 signal:wishRemoveAbort.signal
//             });
//             clearTimeout(AbortRemoveTimeout);
//             const resData = await response.json();
//             if(resData.success){
//                 console.log(resData.message);
//             }else{
//                 console.log(resData.message);
//             }
//         }catch(err){
//             console.error(err.message);
//         }finally{
//             setShowloading(false);
//         }
//     }

//     //ADDING ITEM TO CART
//     async function handleAddToCart(userId,subjectId) {
//         const token = await AsyncStorage.getItem('token');
//         try {
//             if (!cartItems.includes(subjectId)) {
//                 const cartAbort = new AbortController();
//                 const AbortTimeout = setTimeout(() => { cartAbort.abort() }, 10000);
//                 const response = await fetch(`${API_URL}/cart/addCartItem`, {
//                     method: 'PUT',
//                     headers:{
//                         'Authorization': `Bearer ${token}`,
//                         "Content-Type":"application/json"
//                     },
//                     body: JSON.stringify({
//                         userId: userId,
//                         subjectId: subjectId
//                     }),
//                     signal: cartAbort.signal
//                 });
//                 clearTimeout(AbortTimeout);
//                 const resData = await response.json();
//                 if (resData.success) {
//                     Alert.alert('successfully Added!!');
//                 }else{
//                     Alert.alert('Error While Adding To Cart');
//                 }
//             } else {
//                 Alert.alert("Already Added!!");
//             }
//         } catch (err) {
//             console.error(err.message);
//             Alert.alert(err.message,"error");
//         }
//     }

//     const RenderItem = ({ item }) => (
//         <WishlistEachItem style={{ ...Styles.MylearningsShadow }}>
//             <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end' }}>
//                 <AntDesign name="close" size={20} color={'red'} onPress={()=>handleRemoveFromWishlist(uid,item.subjectId)}/>
//             </View>
//             <View style={{ width: '100%', height: 140, overflow: 'hidden', borderRadius: 5, marginTop: 4 }}>
//                 <Image source={{ uri: item.displayimageurl }} style={{ width: '100%', height: '100%', resizeMode: 'cover' }} />
//             </View>
//             <EachCartItemName style={{ marginTop: 10 }}>
//                 <TouchableOpacity activeOpacity={0.6} onPress={()=>navigation.navigate('Subjectintro', {
//                                     subjectId: item.subjectId
//                                 })}>
//                 <EachCartItemSubName>{item.subjectName}</EachCartItemSubName>
//                 </TouchableOpacity>
//                 <Text style={{ fontSize: 11, color: '#2148c0' }} onPress={()=>handleAddToCart(uid,item.subjectId)}>Add To Cart</Text>
//             </EachCartItemName>
//             <EachCartItemCourseName>{getCourseName(item.courseId)}</EachCartItemCourseName>

//         </WishlistEachItem>
//     )


//     return (
//         <>
//             {
//                 wishItems.length>0 ?
//             <View style={{ flex: 1, backgroundColor: 'white' }}>
//                 <WishlistSearchCon>
//                     <Wishlistsearch placeholder="Search Subjects ..." multiline={false} numberOfLines={1} onChangeText={(text)=>setSearchFilter(text)}/>
//                     <AntDesign name="search1" size={20} color={'black'} />
//                 </WishlistSearchCon>

//                 <FlatList
//                     data={allSubjects.filter((item)=>findWishlistItem(item.subjectId)).filter((filteritem)=>filteritem.subjectName.includes(searchFilter))}
//                     renderItem={RenderItem}
//                     keyExtractor={(item, idx) => idx + 1}
//                 />

//             </View>:
//             <View style={{ flex: 1, backgroundColor: 'white' }}>
//                                     {/* <View>
//                                         <Text style={{ fontWeight: 500, fontSize: 14, textTransform: 'capitalize', padding: 10 }}>Cart</Text>
//                                     </View> */}
//                                     <View
//                                         style={{
//                                             flex: 1, backgroundColor: 'white',
//                                             display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
//                                         }}>
//                                         <View style={{ width: 240, height: 200, overflow: 'hidden' }}>
//                                             <Image source={require('../../Images/CommonImages/Cartempty.png')} style={{ width: '100%', height: '100%', resizeMode: 'contain' }} />
//                                         </View>
//                                         <Text style={{color:'#2148c0',fontSize:16}}>Your Wishlist Is Empty</Text>
//                                         <Text style={{
//                                             textAlign: 'center',
//                                             padding: 10, lineHeight: 20, fontSize: 14
//                                         }}>Start exploring and save your favorite subjects for later.</Text>
//                                         <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate('Dashboard')}>
//                                             <MyLearningExploreBtn>
//                                                 <Text style={{ fontWeight: 400, color: '#2148c0' }}>+ Add To Wishlist</Text>
//                                             </MyLearningExploreBtn>
//                                         </TouchableOpacity>
//                                     </View>
//                                 </View>
//             }
//         </>
//     );
// }

// export default Wishlist;