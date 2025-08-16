import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { API_URL, getSocket } from "../../Data/Data";
import { addItemToWishlist, removeAWishItem, storeUserWishItems } from "../../Reduxstates/Userdata/Wishlistdata";
import AsyncStorage from "@react-native-async-storage/async-storage";



function useWishlist(){
    const dispatch = useDispatch();
    const wishfetched = useSelector(state=>state.wishlistdata.wishfetched);
    const userId = useSelector(state=>state.userdata.uid);
    useEffect(()=>{
        if(!wishfetched && userId){
            const socket = getSocket();
            console.log('wishlist userois',userId);

            const handleRemoveWishItem =(data)=>{
                dispatch(removeAWishItem(data.data))
            }

            if(!socket.hasListeners(`RemoveWish${userId}`)){
                socket.on(`RemoveWish${userId}`,handleRemoveWishItem);
            }

            const handleAddWishItem = (data)=>{
                dispatch(addItemToWishlist(data.data));
            }

            if(!socket.hasListeners(`AddWish${userId}`)){
                socket.on(`AddWish${userId}`,handleAddWishItem);
            }
            
            async function fetchUserWishlistItems(){
                const token = await AsyncStorage.getItem('token');
                try{
                    const response = await fetch(`${API_URL}/wishlist/getAllWishlistItems/${userId}`,{
                        method:'GET',
                        headers:{
                            'Authorization': `Bearer ${token}`,
                            "Content-Type":"application/json"
                        }
                    });
                    const resData = await response.json();
                    if(resData.success){
                        dispatch(storeUserWishItems(resData.wishdata.items));
                    }else{
                        console.log(resData.message);
                    }
                }catch(err){
                    console.log(err.message);
                }
            }
            fetchUserWishlistItems();
        }
    },[wishfetched,userId,dispatch]);
}

export default useWishlist;