import React, { useState } from "react";
import { Image, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableHighlight, TouchableOpacity, View } from "react-native";
import { Styles } from "../Common/Styles";
import { BannerContent, BannerFirstCircle, BannerOuterImg, BannerSecondCircle, EachCourseBox, EachCourseBoxImg, EachCourseName, EachCourseStart, EachCourseSubject, EachCourseSubjectDes, HomeBannerOne, HomeOfferBox, HomeOfferBoxText, Homestyles, MycourseHeadIcon, MycoursesHead, MycoursesText, SearchCon, SearchInputText } from "./Home.style";
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Ionicons from 'react-native-vector-icons/Ionicons';


import UseCourses from "../Customhooks/UseCourses";
import UseSubjects from "../Customhooks/UseSubjects";
import { useSelector } from "react-redux";
import UserLearnings from "../Customhooks/UserLearnings";
import userDetails from "../Customhooks/userDetails";
import usePrice from "../Customhooks/usePrice";
import { differenceInDays } from "date-fns";

function Home({ navigation }) {
    UseCourses();
    UseSubjects();
    UserLearnings();
    userDetails();//this is the user details
    usePrice();


    const [searchBox, setSearchBox] = useState('');


    const allSubjects = useSelector((state) => state.subjectstate.allSubjects);
    const allCourses = useSelector(state => state.coursestate.allCourses);
    const userLearnings = useSelector(state => state.userlearnings.learnings);
    const personalDetails = useSelector(state => state.userpersonaldetails.details);
    const allPrices = useSelector(state => state.pricesstate.allPrices);

    function handleSendPriceData(sid, subfield) {
        const price = allPrices.find(item => item.pricingId === sid);
        return price ? price[`${subfield}`] : '';
    }
    function handleFindPercentage(sid) {
        const subprice = allPrices.find(item => item.pricingId === sid);
        return subprice ? subprice.discount : 0;
    }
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

    //get total questions attempted
    function GetTotalAttemptedPercentage(totalq, sid) {
        const subject = userLearnings.find(item => item.subjectId === sid);
        if (subject) {
            let ansques = subject.answeredCount;
            let x = ansques * 100;
            if (totalq > 0) {
                x = x / totalq;
                // console.log('ceiling : ', x);
                return Math.ceil(x);
            } else {
                return 0;
            }
        }
        return 0;

    }


    // number of days left
    function getNoOfDaysLeft(sid) {
        try {

            const subject = userLearnings.find(sub => sub.subjectId === sid);
            const lastDate = subject ? new Date(subject.endDate) : new Date();
            const today = new Date();
            // console.log('today', today);
            // console.log('end Date ', lastDate);
            // const currectDate = today.toISOString();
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

            <ScrollView style={{ flex: 1, backgroundColor: 'white' }}>
                <View style={Styles.homeHeaderCon}>
                    <Text style={Styles.homeHeaderText}>welcome, <Text style={{ color: "#FF7A21" }}>{personalDetails.fullName ? personalDetails.fullName : ''}!</Text></Text>
                </View>

                {/* Home Offer Box */}
                {/* <HomeOfferBox>
                    <HomeOfferBoxText>LIMITED-TIME OFFER! 50% OFF on All Courses </HomeOfferBoxText>
                    <HomeOfferBoxText>[Use Code: LEARN50] - Expires in 24H!</HomeOfferBoxText>
                </HomeOfferBox> */}
                {/* <View style={{ paddingHorizontal: 10 }}>
                    <View style={Homestyles.discountCon}>
                        <View style={{ flex: 1 }}>
                            <Text style={Homestyles.discountSubjectTxt}><Text style={Homestyles.discountOfferTxt}>{handleFindPercentage('SUBPRC002')}% offer on</Text> - {handleSendPriceData('SUBPRC002', 'title')}</Text>
                            <Text style={Homestyles.discountSubjectTxt}><Text style={Homestyles.discountOfferTxt}>{handleFindPercentage('SUBPRC003')}% offer on</Text> - {handleSendPriceData('SUBPRC003', 'title')}</Text>
                            <Text style={Homestyles.discountSubjectTxt}><Text style={Homestyles.discountOfferTxt}>{handleFindPercentage('SUBPRC001')}% offer on</Text> - {handleSendPriceData('SUBPRC001', 'title')}</Text>
                        </View>
                        <Image source={require('../../Images/Homepage/shoppingdiscount.png')} style={{ width: 80, height: 80, resizeMode: 'contain' }} />
                    </View>
                </View> */}


                {/* home page banner one */}
                <HomeBannerOne>
                    <BannerOuterImg>
                        <Image source={require('../../Images/Homepage/study.png')} style={Styles.innerImage} />
                    </BannerOuterImg>

                    <BannerContent>
                        <Text style={{ fontSize: 16, fontWeight: '700', color: 'white' }}>Expand Your Knowledge</Text>
                        <Text style={{ fontSize: 12, textTransform: 'capitalize', color: 'white', width: 170 }}>discover, learn , and achieve greatness</Text>
                        <View style={{ height: 2, width: 50, backgroundColor: 'white', marginTop: 4 }}></View>
                    </BannerContent>
                    <BannerFirstCircle />
                    <BannerSecondCircle />
                </HomeBannerOne>

                {/* My courses */}
                {
                    userLearnings.length > 0 &&
                    <>
                        <MycoursesHead>
                            <MycourseHeadIcon style={{ backgroundColor: '#FFC299', borderColor: '#ff6700' }}>
                                <Ionicons name="copy" size={20} color='#FF6700' />
                            </MycourseHeadIcon>
                            <MycoursesText>My courses</MycoursesText>
                        </MycoursesHead>

                        <ScrollView horizontal={true} style={{ margin: 10 }} showsHorizontalScrollIndicator={false}>
                            {
                                allSubjects.filter((item) => getUsersLearing(item.subjectId)).slice(0, 4).map((subject, idx) => (
                                    <EachCourseBox key={idx}>
                                        <EachCourseBoxImg>
                                            <Image source={{ uri: subject.displayimageurl }} style={{ ...Styles.innerImage, resizeMode: 'cover' }} />
                                        </EachCourseBoxImg>
                                        <EachCourseSubject>{subject.subjectName}</EachCourseSubject>
                                        <EachCourseSubjectDes>{subject.subjectDescription.slice(0, 50)}...</EachCourseSubjectDes>
                                        <EachCourseName>{getCourseName(subject.courseId)}</EachCourseName>
                                        <View style={Homestyles.progressPercent}>
                                            <Text style={{ fontSize: 12 }}>{GetTotalAttemptedPercentage(subject.totalQuestions, subject.subjectId)}%</Text>
                                            <View style={Homestyles.progressBar}>
                                                <View style={[Homestyles.progressbarInner, { width: `${GetTotalAttemptedPercentage(subject.totalQuestions, subject.subjectId)}%` }]}></View>
                                            </View>
                                        </View>

                                        {
                                            //removing the count once the subjec expired
                                            subExpiredOrNot(subject.subjectId) &&
                                            <View style={Homestyles.daysLeftCon}>
                                                <FontAwesome6 name="clock" size={12} color={'#AB0000'} />
                                                <Text style={Homestyles.daysLeftText}>{getNoOfDaysLeft(subject.subjectId)} Days</Text>
                                            </View>
                                        }


                                        {
                                            subExpiredOrNot(subject.subjectId) ?
                                                <TouchableOpacity activeOpacity={0.6} onPress={() => navigation.navigate('Examintro', { subjectId: subject.subjectId, courseId: subject.courseId })}>
                                                    <EachCourseStart>
                                                        <Text style={{ color: 'white', textTransform: 'capitalize', fontSize: 12 }}>
                                                            continue Learning
                                                        </Text>
                                                    </EachCourseStart>
                                                </TouchableOpacity> :
                                                <EachCourseStart style={{ backgroundColor: '#e6e6e6' }}>
                                                    <Text style={{ color: 'grey', textTransform: 'capitalize', fontSize: 12 }}>
                                                        Expired
                                                    </Text>
                                                </EachCourseStart>

                                        }



                                    </EachCourseBox>
                                ))
                            }



                            {/* see All Courses */}
                            {
                                userLearnings.length > 0 &&

                                <TouchableOpacity activeOpacity={0.6} onPress={() => navigation.navigate('Mycourses')}>
                                    <EachCourseBox
                                        style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            backgroundColor: '#f3f3f3',
                                            height: 290
                                        }}>
                                        <Text>See All</Text>
                                    </EachCourseBox>
                                </TouchableOpacity>
                            }
                        </ScrollView>
                    </>
                }

                {/* courses */}
                <MycoursesHead>
                    <MycourseHeadIcon>
                        <FontAwesome6 name="clipboard-list" size={20} color='#0043A3' />
                    </MycourseHeadIcon>
                    <MycoursesText>courses</MycoursesText>
                </MycoursesHead>
                {/* search bar */}
                <SearchCon>
                    <SearchInputText placeholder="Search Your Favourite  Subject..." value={searchBox}
                        onChangeText={(text) => setSearchBox(text)} />
                    <EvilIcons name="search" size={30} color={'#838181'} />
                </SearchCon>
                {/* <ScrollView horizontal={true} style={{ margin: 10 }} showsHorizontalScrollIndicator={false}> */}
                <ScrollView style={{ margin: 10, margin: 'auto' }} horizontal={true}>
                    {
                        allSubjects.filter((item) => item.subjectName.toLowerCase().includes(searchBox.toLowerCase())).map((subject, idx) => (
                            <EachCourseBox key={idx} style={{ margin: 10 }}>
                                <EachCourseBoxImg>
                                    <Image source={{ uri: subject.displayimageurl }} style={{ ...Styles.innerImage, resizeMode: 'cover' }} />
                                </EachCourseBoxImg>
                                <EachCourseSubject>{subject.subjectName}</EachCourseSubject>
                                <EachCourseSubjectDes>{subject.subjectDescription.slice(0, 50)}...</EachCourseSubjectDes>
                                <Text style={Homestyles.mcqstxt}>{subject.totalQuestions} MCQ's</Text>
                                <EachCourseName>{getCourseName(subject.courseId)}</EachCourseName>
                                <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('Subjectintro', {
                                    subjectId: subject.subjectId
                                })}>
                                    <EachCourseStart style={{ backgroundColor: '#004AB3' }}>
                                        <Text style={{ color: 'white', textTransform: 'capitalize', fontSize: 12 }}>
                                            Start Learning
                                        </Text>
                                    </EachCourseStart>
                                </TouchableOpacity>
                            </EachCourseBox>
                        ))
                    }
                </ScrollView>
            </ScrollView>

        </>
    );
}

export default Home;