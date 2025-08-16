import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import * as Updates from 'expo-updates';

function Nointernet(){

    const handleRetry = async () => {
    try {
      await Updates.reloadAsync(); // Reloads the entire app
    } catch (e) {
      console.error('Failed to reload the app:', e);
    }
  };


    return(
        <>
            <View style={internetStyles.internetCon}>
                <Image source={require('../../Images/CommonImages/nowifi.png')} style={{width:100,height:100,resizeMode:'contain'}}/>
                <Text style={internetStyles.connectText}>
                    No Internet Connection
                </Text>

                <TouchableOpacity activeOpacity={0.3} onPress={handleRetry}>
                <View style={internetStyles.retryBtn}>
                    <Text style={internetStyles.retryText}>Retry</Text>
                </View>
                </TouchableOpacity>
            </View>
        </>
    );
}

export default Nointernet;

const internetStyles = StyleSheet.create({
    internetCon:{
        flex:1,
        display:'flex',
        flexDirection:'column',
        alignItems:'center',
        justifyContent:'center'
    },
    connectText:{
        fontSize:12,
        textTransform:'capitalize',
        color:'grey',
        fontWeight:500
    },
    retryBtn:{
        paddingHorizontal:15,
        paddingVertical:3,
        backgroundColor:'#2148c0',
        borderRadius:5,
        marginTop:15
    },
    retryText:{
        fontSize:14,
        color:'white',
        textTransform:'capitalize'
    }
});