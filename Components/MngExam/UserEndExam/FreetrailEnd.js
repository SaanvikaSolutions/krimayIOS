import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { EndExamStyles } from "./EndExam.styles";
import { useNavigation } from "@react-navigation/native";

function FreetrailEnd(){
    const navigation = useNavigation();
    return(
        <>
            <View style={EndExamStyles.FreeTrailCon}>
                <Image source={require('../../../Images/CommonImages/partypopper.png')} style={{width:90,height:90,resizeMode:'contain'}} />
                <Text style={EndExamStyles.TrailFirstText}>You’ve answered 5 questions , great job!</Text>
                <Text style={EndExamStyles.TrailSecondText}>Upgrade to a premium KriMay plan for full-length exams, detailed solutions, and all subjects. Start your success journey today!</Text>
                <TouchableOpacity activeOpacity={0.6} onPress={()=>navigation.navigate('Dashboard',{
                    screen:'Price'
                })}>
                <View style={EndExamStyles.TrailButton}>
                    <Text style={EndExamStyles.TrailBtnText}>View Plans & Upgrade</Text>
                </View>
                </TouchableOpacity>
            </View>
        </>
    );
}

export default FreetrailEnd;