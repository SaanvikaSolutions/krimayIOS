import React, { useState } from "react";
import { Alert, Image, Text, TouchableOpacity, View } from "react-native";
import { EndExamStyles } from "./EndExam.styles";
import { useNavigation, useRoute } from "@react-navigation/native";
import { API_URL } from "../../../Data/Data";
import Showloading from "../../Common/Showloading";
import { useDispatch } from "react-redux";
import { resetUserLearingsCount } from "../../../Reduxstates/Userdata/Userlearnings";

function ExamEnd(){
    const route = useRoute();
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const {userId,subjectId} = route.params;
    const [loading,setLoading] = useState(false);

    async function handleRestartExam(){
        setLoading(true);
        try{
            const abortCon = new AbortController();
            const abortTime = setTimeout(()=>abortCon.abort(),10000);
            const res = await fetch(`${API_URL}/userSubjects/restartUserExam`,{
                method:'PUT',
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    userId:userId,
                    subjectId:subjectId
                }),
                signal:abortCon.signal
            });
            clearTimeout(abortTime);
            const resData = await res.json();
            if(resData.success){
                console.log(resData.message);
                dispatch(resetUserLearingsCount(subjectId));
                navigation.goBack();
            }else{
                Alert.alert(resData.message);
            }
        }catch(err){
            console.log('getting an error while restarting',err.message);
        }finally{
            setLoading(false);
        }
    }
    
    
    return(
        <>
            <View style={EndExamStyles.FreeTrailCon}>
                <Image source={require('../../../Images/CommonImages/examend.png')} style={{width:80,height:80,resizeMode:'contain'}} />
                <Text style={EndExamStyles.TrailFirstText}>You have successfully answered All questions.</Text>
                <Text style={EndExamStyles.TrailSecondText}>You now have the flexibility to restart the exam from the beginning an unlimited number of times throughout your active subscription period.</Text>
                
                <TouchableOpacity activeOpacity={0.6} onPress={()=>handleRestartExam()}>
                <View style={EndExamStyles.TrailButton}>
                    <Text style={EndExamStyles.TrailBtnText}>Restart</Text>
                </View>
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={0.6} onPress={()=>navigation.navigate('Dashboard')}>
                <View style={[EndExamStyles.TrailButton,{

                }]}>
                    <Text style={EndExamStyles.TrailBtnText}>Go To Dashboard</Text>
                </View>
                </TouchableOpacity>
            </View>
            {loading && <Showloading/>}
        </>
    );
}

export default ExamEnd;