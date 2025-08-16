import React from "react";
import { ScrollView, Text, View } from "react-native";
import { DetailStyles } from "./Details.styles";
import { useSelector } from "react-redux";

function Details(){
    const personalDetails = useSelector(state=>state.userpersonaldetails.details);
    return(
        <>
            <ScrollView contentContainerStyle={{flexGrow:1,backgroundColor:'white',padding:10}}>
                <View style={DetailStyles.textCon}>
                    <Text style={DetailStyles.textLabel}>Name</Text>
                    <Text style={DetailStyles.textAns}>{personalDetails.fullName?personalDetails.fullName:''}</Text>
                </View>

                <View style={DetailStyles.textCon}>
                    <Text style={DetailStyles.textLabel}>Email</Text>
                    <Text style={DetailStyles.textAns}>{personalDetails.email?personalDetails.email:''}</Text>
                </View>

                <View style={DetailStyles.textCon}>
                    <Text style={DetailStyles.textLabel}>Mobile Number</Text>
                    <Text style={DetailStyles.textAns}>{personalDetails.phoneNumber?personalDetails.phoneNumber:''}</Text>
                </View>
            </ScrollView>
        </>
    );
}

export default Details;