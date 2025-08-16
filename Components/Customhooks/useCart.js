import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { API_URL, getSocket } from "../../Data/Data";
import { addNewCartItem, clearCartItems, removeACartItem, storeCartItems } from "../../Reduxstates/Userdata/Cartdata";
import AsyncStorage from "@react-native-async-storage/async-storage";


function useCart(){
    const dispatch = useDispatch();
    const cartFetched = useSelector(state=>state.cartdata.cartFetched);
    const uid = useSelector(state=>state.userdata.uid);
    useEffect(()=>{
        
        if(!cartFetched && uid!==''){
            const socket = getSocket();
            //removing the data in cart
            const handleRemoveCartItem =(data)=>{
                dispatch(removeACartItem(data.data))
            }
            if(!socket.hasListeners(`RemoveCart${uid}`)){
                socket.on(`RemoveCart${uid}`, handleRemoveCartItem);
            }
            //adding the cart
            const handleAddNewCartItem =(data)=>{
                // console.log('here is the cart data: ',data.data);
                dispatch(addNewCartItem(data.data));
            }
            if(!socket.hasListeners(`AddCart${uid}`)){
                socket.on(`AddCart${uid}`,handleAddNewCartItem);
            }

            //clearing the cart items
            const handleClearCartItems =()=>{
                dispatch(clearCartItems());
            }
            if(!socket.hasListeners(`ClearCart${uid}`)){
                socket.on(`ClearCart${uid}`,handleClearCartItems);
            }


            async function handleFetchCartItems(){
                const token = await AsyncStorage.getItem('token');
                try{
                    if(token){
                    const response = await fetch(`${API_URL}/cart/getUserCartItems/${uid}`,{
                        method:'GET',
                        headers:{
                            'Authorization': `Bearer ${token}`,
                            "Content-Type":"application/json"
                        }
                    });
                    const resData = await response.json();
                    if(resData.success){
                        // console.log('here is the object answer: ',resData.cartData)
                        // storeCartItems(dispatch(resData.cartData));
                        dispatch(storeCartItems(resData.cartData));
                    }else{
                        console.log(resData.message);
                    }
                }
                }catch(err){
                    console.error(err.message);
                }
            }
            handleFetchCartItems();
        }         
    },[uid,cartFetched,dispatch]);
};

export default useCart;