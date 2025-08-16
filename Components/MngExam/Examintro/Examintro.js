import React, { useEffect } from "react";
import { ScrollView, Text, TouchableOpacity } from "react-native";
import { View } from "react-native";
import UseCourses from "../../Customhooks/UseCourses";
import { useSelector } from "react-redux";
import { ExamBookMarkCon, ExamBookMarkRow, ExamIntroBackBtn, ExamOverviewHead, ExamStartBtn, ExamSubjectAllIntro, ExamSubjectDetails, ExamSubjectDtlEachColumn, ExamSubjectDtlEachRow, ExamSubjectEachIntro, ExamSubjectIntro, NextQuestionBtn } from "./Examintro.styles";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useNavigation } from "@react-navigation/native";
import UseSubjects from "../../Customhooks/UseSubjects";

function Examintro({route}){
    UseCourses();
    UseSubjects();
    const{subjectId,courseId} = route.params;
    const navigation = useNavigation();

    const allCourses = useSelector(state => state.coursestate.allCourses);
    const allSubjects = useSelector((state) => state.subjectstate.allSubjects);
    const userId = useSelector(state=>state.userdata.uid);
    //Find Course name
    function getCourseName(cid) {
        const course = allCourses.find(item => item.courseId === cid);
        return course ? course.courseName : '';
    }

    function getSubjectName(sid){
        const subject  = allSubjects.find(item=>item.subjectId===sid);
        return subject ? subject.subjectName:'';
    }

     function getSubjectTotalQuestions(sid){
        const subject = allSubjects.find(item=>item.subjectId===sid);
        return subject?subject.totalQuestions:0;
    }


    

    return(
        <>
            <ScrollView style={{flex:1,backgroundColor:'white'}}>
            <View style={{flex:1,padding:20}}>
                {/* back button */}
                <TouchableOpacity activeOpacity={0.6} onPress={()=>navigation.goBack()}>
                <ExamIntroBackBtn>
                    <FontAwesome name="angle-left" size={24}/>
                    <Text>Back</Text>
                </ExamIntroBackBtn>
                </TouchableOpacity>
                <ExamOverviewHead>
                    Exam Overview & instructions
                </ExamOverviewHead>
                {/* subject details */}
                <ExamSubjectDetails>
                    <ExamSubjectDtlEachRow>
                        <ExamSubjectDtlEachColumn>
                            <Text style={{fontSize:12,textTransform:'capitalize'}}>course</Text>
                            <Text style={{fontSize:13,fontWeight:400,color:'#2148c0'}}>{getCourseName(courseId)}</Text>
                        </ExamSubjectDtlEachColumn>
                        <ExamSubjectDtlEachColumn>
                        <Text style={{fontSize:12,textTransform:'capitalize'}}>subject</Text>
                        <Text style={{fontSize:13,fontWeight:400,color:'#2148c0'}}>{getSubjectName(subjectId)}</Text>
                        </ExamSubjectDtlEachColumn>
                    </ExamSubjectDtlEachRow>
                    <ExamSubjectDtlEachRow>
                        <ExamSubjectDtlEachColumn>
                            <Text style={{fontSize:12,textTransform:'capitalize'}}>Duration</Text>
                        <Text style={{fontSize:13,fontWeight:400,color:'#2148c0'}}>150 days</Text></ExamSubjectDtlEachColumn>
                        <ExamSubjectDtlEachColumn>
                        <Text style={{fontSize:12,textTransform:'capitalize'}}>Questions</Text>
                        <Text style={{fontSize:13,fontWeight:400,color:'#2148c0'}}>{getSubjectTotalQuestions(subjectId)}</Text>
                        </ExamSubjectDtlEachColumn>
                    </ExamSubjectDtlEachRow>
                </ExamSubjectDetails>

                {/* instructions */}
                <ExamSubjectIntro>
                    instructions
                </ExamSubjectIntro>

                <ExamSubjectAllIntro>
                    <ExamSubjectEachIntro>
                        <Text style={{fontSize:12}}>1.</Text>
                        <Text style={{fontSize:12,lineHeight:18}}><Text style={{fontWeight:500,textDecorationLine:'underline'}}>No Access to Previous Questions:</Text> Once you proceed, you will not be able to revisit or modify your previous answers.</Text>
                    </ExamSubjectEachIntro>

                    <ExamSubjectEachIntro>
                        <Text style={{fontSize:12}}>2.</Text>
                        <Text style={{fontSize:12,lineHeight:18}}><Text style={{fontWeight:500,textDecorationLine:'underline'}}>Limited Bookmarking:</Text> You may bookmark up to 15% of the questions for quick reference during the course..</Text>
                    </ExamSubjectEachIntro>

                    <ExamSubjectEachIntro>
                        <Text style={{fontSize:12}}>3.</Text>
                        <Text style={{fontSize:12,lineHeight:18}}><Text style={{fontWeight:500,textDecorationLine:'underline'}}>Sequential Progression:</Text> Before moving on to the next question, you must answer the current one correctly.</Text>
                    </ExamSubjectEachIntro>

                    <ExamSubjectEachIntro>
                        <Text style={{fontSize:12}}>4.</Text>
                        <Text style={{fontSize:12,lineHeight:18}}><Text style={{fontWeight:500,textDecorationLine:'underline'}}>Unlimited Course Retakes:</Text> After completing all questions, you may restart the course from the beginning as many times as you wish within your subscription period.</Text>
                    </ExamSubjectEachIntro>
                </ExamSubjectAllIntro>

                {/* bookmark questions */}
                <ExamBookMarkCon>
                    <ExamBookMarkRow>
                        <FontAwesome name="star-o" size={20} color={'#9041C4'}/>
                        <Text style={{fontSize:14,color:'#0056D2'}}>To book mark the questions</Text>
                    </ExamBookMarkRow>

                    <ExamBookMarkRow>
                        <Text style={{fontSize:14,color:'#FF3B88',fontWeight:500}}>Report</Text>
                        <Text style={{fontSize:14,color:'#0056D2'}}>To Report the questions</Text>
                    </ExamBookMarkRow>

                    <ExamBookMarkRow>
                        <NextQuestionBtn>
                            <Text style={{color:'white',fontSize:14}}>Next</Text>
                            <AntDesign color={'white'} size={20} name="arrowright"/>
                        </NextQuestionBtn>
                        <Text style={{fontSize:14,color:'#0056D2'}}>Next for next question</Text>
                    </ExamBookMarkRow>
                </ExamBookMarkCon>

               

            </View>
             {/* start learing btn */}
                <TouchableOpacity activeOpacity={0.65} onPress={()=>navigation.navigate('Userexam',{
                    userId:userId,subjectId:subjectId
                })}>
                <ExamStartBtn>
                    <Text style={{color:'white',fontSize:14}}>Start your Learning</Text>
                    <AntDesign color={'white'} size={20} name="arrowright"/>
                </ExamStartBtn>
                </TouchableOpacity>
            </ScrollView>
        </>
    );
}

export default Examintro;