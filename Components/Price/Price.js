// import React from "react";
// import { ScrollView, Text, TouchableOpacity, View } from "react-native";
// import { PriceStyles } from "./Price.styles";
// import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
// import usePrice from "../Customhooks/usePrice";
// import { useSelector } from "react-redux";
// import { useNavigation } from "@react-navigation/native";

// function Price() {
//     usePrice();
//     const navigation = useNavigation();

//     const allPrices = useSelector(state=>state.pricesstate.allPrices);

//     function handleSendPriceData(sid,subfield){
//         const price = allPrices.find(item=>item.pricingId===sid);
//         return price?price[`${subfield}`]:'';
//     }

//     function handleFindPercentage(sid){
//         const subprice = allPrices.find(item=>item.pricingId===sid);
//         // const singleprice = allPrices.find(item=>item.pricingId==='SUBPRC001');
//         // if(subprice && singleprice){
//         //     let x = singleprice.price*subprice.subjectCount;
//         //     let y = subprice.price;
//         //     let z = x-y;
//         //     z=z*100;
//         //     z=z/x;
//         //     z=subprice.discount?(z+subprice.discount):z;
//         //     console.log('here uis the z value: ',subprice.discount);
//         //     return  Math.ceil(z);
//         // }
//         // return 0;
//         return subprice?subprice.discount:0;
//     }

//     function priceAfterDiscount(sid){
//         const subjectprice =allPrices.find(item=>item.pricingId===sid);
//         if(subjectprice){
//             let tp = subjectprice.price;
//             let td = subjectprice.discount;
//             let totalmoney = tp-Math.ceil(((td*tp)/100));
//             return totalmoney;
//         }
//         return 0;
//     }

//     return (
//         <>
//             <ScrollView contentContainerStyle={PriceStyles.PriceCon} >
//                 {/* <View style={PriceStyles.PriceCon}>
//                 <View style={PriceStyles.PriceCard}>

//                 </View>
//             </View> */}
//                 <View style={PriceStyles.PriceCard}>
//                     {/* <Text style={PriceStyles.showPercentageText}>Save upto {handleFindPercentage('SUBPRC001')}% off</Text> */}
//                     <Text style={PriceStyles.subjectName}>{handleSendPriceData('SUBPRC001','title')}</Text>
//                     <Text style={PriceStyles.subjectNameTag}>Focused, flexible, affordable, concise, essential</Text>
//                     <Text style={{textDecorationLine:'line-through',fontSize:12,marginTop:10,color:'black'}}>₹{handleSendPriceData('SUBPRC001','price')}</Text>
//                     <Text style={[PriceStyles.subjectCost,{marginTop:0}]}>₹{priceAfterDiscount('SUBPRC001','price')} <Text style={PriceStyles.showPercentageText}>({handleFindPercentage('SUBPRC001')}% off)</Text></Text>
//                     <TouchableOpacity activeOpacity={0.6} 
//                     onPress={()=>navigation.navigate('Home')}>
//                     <View style={PriceStyles.PriceStartBtn}>
//                         <Text style={{
//                             color:'white',
//                             textTransform:'capitalize',
//                             fontSize:14,
//                             textAlign:'center'
//                             }}>start now</Text>
//                     </View>
//                     </TouchableOpacity>
//                     <View>
//                         <View style={PriceStyles.PricePoints}>
//                             <MaterialCommunityIcons name="checkbox-multiple-marked-circle-outline" size={20} color='green'/>
//                             <Text>Access valid for {handleSendPriceData('SUBPRC001','accessDuration')} days.</Text>
//                         </View>
//                         <View style={PriceStyles.PricePoints}>
//                             <MaterialCommunityIcons name="checkbox-multiple-marked-circle-outline" size={20} color='green'/>
//                             <Text>Choose any individual subject.</Text>
//                         </View>
//                         <View style={PriceStyles.PricePoints}>
//                             <MaterialCommunityIcons name="checkbox-multiple-marked-circle-outline" size={20} color='green'/>
//                             <Text>Access on 2 devices.</Text>
//                         </View>
//                         <View style={PriceStyles.PricePoints}>
//                             <MaterialCommunityIcons name="checkbox-multiple-marked-circle-outline" size={20} color='green'/>
//                             <Text>Save 10% of questions for quick review.</Text>
//                         </View>
//                         <View style={PriceStyles.PricePoints}>
//                             <MaterialCommunityIcons name="checkbox-multiple-marked-circle-outline" size={20} color='green'/>
//                             <Text>Assistance available via email.</Text>
//                         </View>
                        
//                     </View>
//                 </View>
//                 <View style={[PriceStyles.PriceCard,{backgroundColor:'#004e92'}]}>
//                     {/* <Text style={[PriceStyles.showPercentageText,{color:'#7bff69'}]}>save upto {handleFindPercentage('SUBPRC002')}% off</Text> */}
//                     <Text style={[PriceStyles.subjectName,{color:'white'}]}>{handleSendPriceData('SUBPRC002','title')}</Text>
//                     <Text style={[PriceStyles.subjectNameTag,{color:'white'}]}>Focused, flexible, affordable, concise, essential</Text>
//                     <Text style={{textDecorationLine:'line-through',fontSize:12,marginTop:10,color:'white'}}>₹{handleSendPriceData('SUBPRC002','price')}</Text>
//                     <Text style={[PriceStyles.subjectCost,{color:'white',marginTop:0}]}>₹{priceAfterDiscount('SUBPRC002','price')}  <Text style={[PriceStyles.showPercentageText,{color:'#7bff69'}]}>( {handleFindPercentage('SUBPRC002')}% off )</Text></Text>
//                     <TouchableOpacity activeOpacity={0.4} onPress={()=>navigation.navigate('Home')}>
//                     <View style={[PriceStyles.PriceStartBtn,{backgroundColor:'#ffbe60'}]}>
//                         <Text style={{
//                             color:'black',
//                             textTransform:'capitalize',
//                             fontSize:14,
//                             textAlign:'center'
//                             }}>start now</Text>
//                     </View>
//                     </TouchableOpacity>
//                     <View>
//                         <View style={PriceStyles.PricePoints}>
//                             <MaterialCommunityIcons name="checkbox-multiple-marked-circle-outline" size={20} color='#7bff69'/>
//                             <Text style={{color:'white'}}>Access valid for {handleSendPriceData('SUBPRC002','accessDuration')} days.</Text>
//                         </View>
//                         <View style={PriceStyles.PricePoints}>
//                             <MaterialCommunityIcons name="checkbox-multiple-marked-circle-outline" size={20} color='#7bff69'/>
//                             <Text style={{color:'white'}}>Highly recommended package.</Text>
//                         </View>
//                         <View style={PriceStyles.PricePoints}>
//                             <MaterialCommunityIcons name="checkbox-multiple-marked-circle-outline" size={20} color='#7bff69'/>
//                             <Text style={{color:'white'}}>Access on 2 devices.</Text>
//                         </View>
//                         <View style={PriceStyles.PricePoints}>
//                             <MaterialCommunityIcons name="checkbox-multiple-marked-circle-outline" size={20} color='#7bff69'/>
//                             <Text style={{color:'white'}}>Save 10% of questions for quick review.</Text>
//                         </View>
//                         <View style={PriceStyles.PricePoints}>
//                             <MaterialCommunityIcons name="checkbox-multiple-marked-circle-outline" size={20} color='#7bff69'/>
//                             <Text style={{color:'white'}}>Assistance available via email.</Text>
//                         </View>
//                     </View>
//                     <View 
//                     style={{
//                         position:'absolute',width:80,height:25,
//                         borderRadius:25,backgroundColor:'#ffbe60',
//                         right:10,top:10,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'
//                     }}>
//                         <Text style={{fontSize:11,fontWeight:500,color:'black',textTransform:'capitalize',textAlign:'center'}}>top seller</Text>
//                     </View>

//                 </View>
//                 <View style={PriceStyles.PriceCard}>
//                     {/* <Text style={PriceStyles.showPercentageText}>save upto {handleFindPercentage('SUBPRC003')}% off</Text> */}
//                     <Text style={PriceStyles.subjectName}>{handleSendPriceData('SUBPRC003','title')}</Text>
//                     <Text style={PriceStyles.subjectNameTag}>Focused, flexible, affordable, concise, essential</Text>
//                     <Text style={{textDecorationLine:'line-through',fontSize:12,marginTop:10,color:'black'}}>₹{handleSendPriceData('SUBPRC003','price')}</Text>
//                     <Text style={[PriceStyles.subjectCost,{marginTop:0}]}>₹{priceAfterDiscount('SUBPRC003','price')}  <Text style={PriceStyles.showPercentageText}>( {handleFindPercentage('SUBPRC003')}% off )</Text></Text>
//                     <TouchableOpacity activeOpacity={0.4}
//                     onPress={()=>navigation.navigate('Home')}
//                     >
//                     <View style={PriceStyles.PriceStartBtn}>
//                         <Text style={{
//                             color:'white',
//                             textTransform:'capitalize',
//                             fontSize:14,
//                             textAlign:'center'
//                             }}>start now</Text>
//                     </View>
//                     </TouchableOpacity>
//                     <View>
//                         <View style={PriceStyles.PricePoints}>
//                             <MaterialCommunityIcons name="checkbox-multiple-marked-circle-outline" size={20} color='green'/>
//                             <Text>Access valid for {handleSendPriceData('SUBPRC003','accessDuration')} days.</Text>
//                         </View>
//                         <View style={PriceStyles.PricePoints}>
//                             <MaterialCommunityIcons name="checkbox-multiple-marked-circle-outline" size={20} color='green'/>
//                             <Text>Choose any {handleSendPriceData('SUBPRC003','subjectCount')} subjects.</Text>
//                         </View>
//                         <View style={PriceStyles.PricePoints}>
//                             <MaterialCommunityIcons name="checkbox-multiple-marked-circle-outline" size={20} color='green'/>
//                             <Text>Access on 2 devices.</Text>
//                         </View>
//                         <View style={PriceStyles.PricePoints}>
//                             <MaterialCommunityIcons name="checkbox-multiple-marked-circle-outline" size={20} color='green'/>
//                             <Text>Save 10% of questions for quick review.</Text>
//                         </View>
//                         <View style={PriceStyles.PricePoints}>
//                             <MaterialCommunityIcons name="checkbox-multiple-marked-circle-outline" size={20} color='green'/>
//                             <Text>Assistance available via email.</Text>
//                         </View>
                        
//                     </View>
//                 </View>
//             </ScrollView>
//         </>
//     );
// }

// export default Price;