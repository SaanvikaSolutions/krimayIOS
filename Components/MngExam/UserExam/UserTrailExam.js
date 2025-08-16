import React, { useEffect, useRef, useState } from "react";
import { Alert, AppState, ScrollView, Text, TouchableOpacity, TouchableWithoutFeedback, View } from "react-native";
import { UserExamAllOptions, UserExamBack, UserexamBackReport, UserExamNextButton, UserExamQuestion, UserExamQuestionOption, UserExamSubjectCon } from "./UserExam.styles";
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useDispatch, useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import { modifyUserExamSubjectId, storeUserQuestions } from "../../../Reduxstates/Userquestions/Userquestions";
import { API_URL } from "../../../Data/Data";
import AsyncStorage from "@react-native-async-storage/async-storage";
import UseSubjects from "../../Customhooks/UseSubjects";
import { ActivityIndicator, MD2Colors } from 'react-native-paper';

function UserTrailExam({ route }) {
    const { userId, subjectId } = route.params;
    const navigation = useNavigation();
    UseSubjects();
    const [examQuestions,setExamQuestions] = useState([]);
    const [iteration,setiteration] = useState(0);
    const [correctAnswers,setCorrectAnswers] = useState([]);//correct answers array
    const [wrongAnswers,setWrongAnswers] = useState([]);//wrong answers array

    const allSubjects = useSelector((state) => state.subjectstate.allSubjects);

    //handle correct answers
    function handleSelectCorrectAnswers(option){
        setWrongAnswers([]);
        if(examQuestions[iteration].correctoption.includes(option)){
            if(!correctAnswers.includes(option)){
                setCorrectAnswers(prev=>([...prev,option]))
            }
        }else{
            if(!wrongAnswers.includes(option)){
                setWrongAnswers(prev=>([...prev,option]));
            }
        }
    }

    //get subject name
    function getSubjectName(sid) {
        const subject = allSubjects.find(item => item.subjectId === sid);
        return subject ? subject.subjectName : '';
    }

    //handle next question 
    async function handleSelectNextQuestion(){
        try{
            setCorrectAnswers([]);
            setWrongAnswers([]);
            let tempiter = iteration+1;
            if(tempiter>=examQuestions.length){
                navigation.replace('FreeTrailEnd');
            }
            setiteration(prev=>prev+1);
        }catch(err){
            Alert.alert(err.message);
        }
    }

    useEffect(()=>{
        if(subjectId){

            async function FetchFreeTrailQuestions(){
                const token = await AsyncStorage.getItem('token');
                try{
                    const response = await fetch(`${API_URL}/questions/getFreeTrailQuestions/${subjectId}`,{
                        method:'GET',
                        headers:{
                            'Authorization': `Bearer ${token}`,
                            "Content-Type":"application/json"
                        }
                    });
                    const resData = await response.json();
                    if(resData.success){
                        setExamQuestions(resData.questions);
                        if(resData.questions.length<=0){
                            navigation.replace('FreeTrailEnd');
                        }
                    }
                }catch(err){
                    console.log('getting error while fetching the free trail exam questions: ',err.message);
                }
            }
            FetchFreeTrailQuestions();
        }
    },[subjectId]);

    return (
        <>
        { (examQuestions.length>0 && iteration<examQuestions.length)===true?
            <ScrollView style={{ flex: 1, backgroundColor: 'white', padding: 15 }}>
                <UserexamBackReport>
                    <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.goBack()}>
                        <UserExamBack style={{ gap: 0 }}>
                            <EvilIcons name="chevron-left" size={35} style={{ marginLeft: -10 }} />
                            <Text style={{ fontSize: 16, marginLeft: -5 }}>Exit</Text>
                        </UserExamBack>
                    </TouchableOpacity>
                </UserexamBackReport>

                {/* subject name */}
                <UserExamSubjectCon style={{display:'flex',flexDirection:'row',justifyContent:'space-between'}}>
                    <Text style={{ fontSize: 16, fontWeight: '400' }}>{getSubjectName(subjectId)} <Text style={{fontSize:10,color:'#2148c0'}}>(Free Trail)</Text></Text>
                    <Text>Question: 0{iteration+1}/{examQuestions.length}</Text>
                </UserExamSubjectCon>

                {/* question */}
                <UserExamQuestion>
                    {examQuestions[iteration].question}
                </UserExamQuestion>

                <UserExamAllOptions>
                    {
                        [1, 2, 3, 4, 5, 6].filter((item)=>item<=examQuestions[iteration].totaloptions).map((option, idx) => (
                            <TouchableOpacity activeOpacity={0.5} key={idx} onPress={()=>handleSelectCorrectAnswers(option)}>
                                <UserExamQuestionOption style={{borderColor: correctAnswers.includes(option)?'#00B000':wrongAnswers.includes(option)?'#FF3B3F':'#C0BEBE'}}>
                                    <Text style={{
                                        color: correctAnswers.includes(option)?'#00B000':wrongAnswers.includes(option)?'#FF3B3F':'black',
                                        fontSize:14
                                        }}>
                                        {String.fromCharCode(65 + idx)}{`)`} 
                                    </Text>
                                    <Text style={{
                                        color: correctAnswers.includes(option)?'#00B000':wrongAnswers.includes(option)?'#FF3B3F':'black',
                                        fontSize:14
                                        }}>
                                    {examQuestions[iteration][`option${option}`]}
                                    </Text>
                                </UserExamQuestionOption>
                            </TouchableOpacity>
                        ))
                    }
                </UserExamAllOptions>

                {/* next button */}


                <View style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                    {
                        JSON.stringify([...examQuestions[iteration].correctoption].sort((a, b) => a - b)) ===
                        JSON.stringify([...correctAnswers].sort((a, b) => a - b))?
                        <UserExamNextButton activeOpacity={0.5} onPress={()=>handleSelectNextQuestion()}>
                        <Text style={{ color: 'white' }}>Next</Text>
                        <AntDesign name="arrowright" size={20} color={'white'} />
                    </UserExamNextButton>

                    :

                    <UserExamNextButton activeOpacity={0.5} style={{backgroundColor:'#e6e6e6'}}>
                        <Text style={{ color: 'grey' }}>Next</Text>
                        <AntDesign name="arrowright" size={20} color={'white'} />
                    </UserExamNextButton>}
                </View>


            </ScrollView>:
            <View style={{
                flex:1,backgroundColor:'white',display:'flex',
                flexDirection:'column',alignItems:'center',justifyContent:'center'}}

            >
                <ActivityIndicator animating={true} color={'blue'} />
                <Text>Loading...</Text>
            </View>}
        </>
    );
}
export default UserTrailExam;