
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { API_URL, getSocket } from "../../Data/Data";
import { storePrices, updatePrices } from "../../Reduxstates/Prices/Pricesstate";

function usePrice(){
    const dispatch = useDispatch();
    const pricesFetched = useSelector(state=>state.pricesstate.pricesFetched);
    useEffect(()=>{
        if(!pricesFetched){

            const socket = getSocket();

            const handleUpdatePricing=(data)=>{
                // console.log('updated data: ',data.data);
                dispatch(updatePrices(data.data));
            }
            if(!socket.hasListeners('updatePricing')){
                socket.on('updatePricing',handleUpdatePricing);
            }
        async function handleFetchPrices(){
            try{
                const response = await fetch(`${API_URL}/pricing/fetchAllPrices`,{
                    method:'GET',
                    credentials:'include'
                });
                const resData = await response.json();
                if(resData.success){
                    dispatch(storePrices(resData.prices))
                }

            }catch(err){
                console.log(err.message);
            }
        }
        handleFetchPrices();
    }
    },[pricesFetched,dispatch]);
}

export default usePrice;