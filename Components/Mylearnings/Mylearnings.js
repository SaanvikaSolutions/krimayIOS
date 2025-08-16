import React, { useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, useWindowDimensions, View } from "react-native";
import { MyLearningExploreBtn, MyLearningsCon, MyLearningsEachCard, MyLearningsEachImg, MylearnStyles } from "./Mylearnings.styles";
import { useNavigation } from "@react-navigation/native";
import UserLearnings from "../Customhooks/UserLearnings";
import { useSelector } from "react-redux";
import { Styles } from "../Common/Styles";
import { EachCourseStart, Homestyles } from "../Home/Home.style";
import UseSubjects from "../Customhooks/UseSubjects";
import UseCourses from "../Customhooks/UseCourses";
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import { differenceInDays } from "date-fns";

function Mylearnings() {
    UseCourses();
    UserLearnings();
    UseSubjects();
    const navigation = useNavigation();
    const { width } = useWindowDimensions();
    // const [listitems,setListitems] = useState([]);
    const allSubjects = useSelector((state) => state.subjectstate.allSubjects);
    const allCourses = useSelector(state => state.coursestate.allCourses);
    const userLearnings = useSelector(state => state.userlearnings.learnings);

    //Find Course name
    function getCourseName(cid) {
        const course = allCourses.find(item => item.courseId === cid);
        return course ? course.courseName : '';
    }

    //Find users learing
    function getUsersLearing(subjectId) {
        const tempfind = userLearnings.find(item => item.subjectId === subjectId);
        return tempfind ? true : false;
    }

    // number of days left
    function getNoOfDaysLeft(sid) {
        try {

            const subject = userLearnings.find(sub => sub.subjectId === sid);
            const lastDate = subject ? new Date(subject.endDate) : new Date();
            const today = new Date();
            
            const result = differenceInDays(lastDate, today);
            return result ? `${result}` : '0';
        } catch (err) {
            console.log(err.message);
            return '0';
        }
    }

     //find the subject is expired or not
    function subExpiredOrNot(sid) {
        const result = userLearnings.find(item => item.subjectId === sid);
        return result ? result.status !== 'expired' ? true : false : false;
    }


    return (
        <>
            <View style={MylearnStyles.subjectLearning}>
                <View style={MylearnStyles.subjectLearingBtn}>
                    <Text style={MylearnStyles.subjectLearingText}>My Learnings</Text>
                </View>

                <TouchableOpacity activeOpacity={0.3} onPress={() => navigation.navigate('Bookmark')}>
                    <View style={[MylearnStyles.subjectLearingBtn, { backgroundColor: 'white' }]}>
                        <Text style={[MylearnStyles.subjectLearingText, { color: '#3154c0' }]}>Bookmarked</Text>
                    </View>
                </TouchableOpacity>
            </View>
            {
                userLearnings.length > 0 ?
                    <ScrollView style={{ flex: 1, backgroundColor: 'white' }}>
                        <MyLearningsCon>
                            {
                                allSubjects.filter((temsub) => getUsersLearing(temsub.subjectId)).map((subject, idx) => (
                                    <MyLearningsEachCard style={{ ...Styles.MylearningsShadow }} key={idx}>
                                        <MyLearningsEachImg>
                                            <Image source={{ uri: subject.displayimageurl }} alt="mylearning" style={{ width: '100%', height: '100%', resizeMode: 'cover' }} />
                                        </MyLearningsEachImg>
                                        <Text style={{ fontSize: 16, textTransform: 'capitalize', fontWeight: '500', marginTop: 10 }}>{subject.subjectName}</Text>

                                        <Text style={{ fontSize: 13, fontWeight: '400', marginTop: 2, color: '#777777' }}>{getCourseName(subject.courseId)}</Text>

                                        {
                                            subExpiredOrNot(subject.subjectId) &&
                                            <View style={Homestyles.daysLeftCon}>
                                            <FontAwesome6 name="clock" size={12} color={'#AB0000'} />
                                            <Text style={Homestyles.daysLeftText}>{getNoOfDaysLeft(subject.subjectId)} Days</Text>
                                        </View>

                                        }
                                        
                                        {
                                            subExpiredOrNot(subject.subjectId)?
                                            <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('Examintro', { subjectId: subject.subjectId, courseId: subject.courseId })}>
                                            <EachCourseStart style={{ marginTop: 15, backgroundColor: '#2148c0' }}>
                                                <Text style={{ color: 'white', textTransform: 'capitalize', fontSize: 12 }}>
                                                    Keep Learning
                                                </Text>
                                            </EachCourseStart>
                                        </TouchableOpacity>:
                                        <EachCourseStart style={{ marginTop: 15, backgroundColor: '#e6e6e6' }}>
                                                <Text style={{ color: 'grey', textTransform: 'capitalize', fontSize: 12 }}>
                                                    Keep Learning
                                                </Text>
                                            </EachCourseStart>

                                        }
                                        
                                    </MyLearningsEachCard>
                                ))
                            }

                            {/* <MyLearningsEachCard style={{ ...Styles.MylearningsShadow }}>
                                <MyLearningsEachImg>
                                    <Image source={require('../../Images/Homepage/subject.png')} alt="mylearning" style={{ width: '100%', height: '100%', resizeMode: 'cover' }} />
                                </MyLearningsEachImg>
                                <Text style={{fontSize:16,textTransform:'capitalize',fontWeight:'500',marginTop:10}}>Microbiolog</Text>
                                <Text style={{fontSize:13,textTransform:'capitalize',fontWeight:'400',marginTop:2,color:'#777777'}}>PG Medical  Entrance</Text>
                                <EachCourseStart style={{marginTop:15,backgroundColor: '#2148c0'}}>
                                    <Text style={{ color: 'white', textTransform: 'capitalize', fontSize: 12 }}>
                                        Keep Learning
                                    </Text>
                                </EachCourseStart>
                            </MyLearningsEachCard>
                            <MyLearningsEachCard style={{ ...Styles.MylearningsShadow }}>
                                <MyLearningsEachImg>
                                    <Image source={require('../../Images/Homepage/subject.png')} alt="mylearning" style={{ width: '100%', height: '100%', resizeMode: 'cover' }} />
                                </MyLearningsEachImg>
                                <Text style={{fontSize:16,textTransform:'capitalize',fontWeight:'500',marginTop:10}}>Microbiolog</Text>
                                <Text style={{fontSize:13,textTransform:'capitalize',fontWeight:'400',marginTop:2,color:'#777777'}}>PG Medical  Entrance</Text>
                                <EachCourseStart style={{marginTop:15,backgroundColor: '#2148c0'}}>
                                    <Text style={{ color: 'white', textTransform: 'capitalize', fontSize: 12 }}>
                                        Keep Learning
                                    </Text>
                                </EachCourseStart>
                            </MyLearningsEachCard> */}
                        </MyLearningsCon>
                    </ScrollView> :
                    <View style={{ flex: 1, backgroundColor: 'white' }}>
                        <View>
                            <Text style={{ fontWeight: 500, fontSize: 14, textTransform: 'capitalize', padding: 10 }}>My Courses</Text>
                        </View>
                        <View
                            style={{
                                flex: 1, backgroundColor: 'white',
                                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
                            }}>
                            <Text style={{
                                textAlign: 'center',
                                padding: 10, lineHeight: 20, fontSize: 14
                            }}>Explore our courses to find the right one for you. After enrolling, your courses will be accessible here.</Text>
                            <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate('Home')}>
                                <MyLearningExploreBtn>
                                    <Text style={{ fontWeight: 400, color: '#2148c0' }}>+ Explore Courses</Text>
                                </MyLearningExploreBtn>
                            </TouchableOpacity>
                        </View>
                    </View>
            }
        </>
    );
}

export default Mylearnings;