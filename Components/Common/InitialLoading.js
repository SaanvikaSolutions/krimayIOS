import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { ActivityIndicator} from 'react-native-paper';

function InitialLoading(){
    return(
        <>
            <View style={loadingStyles.loadingCon}>
                <ActivityIndicator animating={true} color={'#2148c0'} />
            </View>
        </>
    );
}

export default InitialLoading;

const loadingStyles = StyleSheet.create({
    loadingCon:{
        flex:1,
        display:'flex',
        flexDirection:'column',
        alignItems:'center',
        justifyContent:'center'
    }
});