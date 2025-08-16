import React from "react";
import { Modal, StyleSheet, Text, View } from "react-native";
import { ActivityIndicator } from "react-native-paper";

function Showloading(){
    return(
        <>
            <Modal transparent={true} visible={true} animationType='fade'>
                <View style={loadStyle.loadCon}>
                    <ActivityIndicator animating={true} color="white"/>
                </View>
            </Modal>
        </>
    );
};

export default Showloading;

const loadStyle = StyleSheet.create({
    loadCon:{
        flex:1,
        backgroundColor:'rgba(0,0,0,0.5)',
        display:'flex',
        flexDirection:'column',
        alignItems:'center',
        justifyContent:'center'
    }
});