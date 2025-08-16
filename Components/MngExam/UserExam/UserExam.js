import React, { useEffect, useRef, useState } from "react";
import { Alert, AppState, Modal, Platform, Pressable, ScrollView, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from "react-native";
import { UserExamAllOptions, UserExamBack, UserexamBackReport, UserExamNextButton, UserExamQuestion, UserExamQuestionOption, userExamStyles, UserExamSubjectCon } from "./UserExam.styles";
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useDispatch, useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import { modifyUserExamSubjectId, storeUserQuestions } from "../../../Reduxstates/Userquestions/Userquestions";
import { API_URL, ReportIssues } from "../../../Data/Data";
import AsyncStorage from "@react-native-async-storage/async-storage";
import UseSubjects from "../../Customhooks/UseSubjects";
import { ActivityIndicator } from "react-native-paper";
import { updateEachUserLearnings } from "../../../Reduxstates/Userdata/Userlearnings";
import UserLearnings from "../../Customhooks/UserLearnings";
import { Snackbar } from 'react-native-paper';
import Showloading from "../../Common/Showloading";
import ReportModal from "./ReportModal";


function UserExam({ route }) {
    UseSubjects();
    UserLearnings();
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const { userId, subjectId } = route.params;
    const [iteration, setiteration] = useState(0);
    const [displayLoad, setDisplayload] = useState(false);
    const [answeredQuestions, setAnsweredQuestions] = useState([]);
    const [visible, setVisible] = useState(false);
    const answeredQuestionsRef = useRef(answeredQuestions);//answere dquestions ref

    const inActivityTimer = useRef(null);

    const appState = useRef(AppState.currentState);

    const [correctAnswers, setCorrectAnswers] = useState([]);//correct answers array
    const [wrongAnswers, setWrongAnswers] = useState([]);//wrong answers array
    // const [issuesActive, setIssuesActive] = useState(false);
    
    // const [statement, setStatement] = useState('');
    const [reportactive, setReportactive] = useState(false);


    //get all fetched questions
    const examquestions = useSelector(state => state.userquestions.examquestions);
    const allSubjects = useSelector((state) => state.subjectstate.allSubjects);
    const userLearnings = useSelector(state => state.userlearnings.learnings);
    const userData = useSelector(state => state.userdata);


    //function to get the couse Id
    function getCourseId(){
        const course = allSubjects.find(item=>item.subjectId===subjectId);
        return course?course.courseId:'';
    }

    function getSubjectName(sid) {
        const subject = allSubjects.find(item => item.subjectId === sid);
        return subject ? subject.subjectName : '';
    }


    //handle correct answers
    function handleSelectCorrectAnswers(option) {
        setWrongAnswers([]);
        if (examquestions[iteration].correctoption.includes(option)) {
            if (!correctAnswers.includes(option)) {
                setCorrectAnswers(prev => ([...prev, option]))
            }
        } else {
            if (!wrongAnswers.includes(option)) {
                setWrongAnswers(prev => ([...prev, option]));
            }
        }
    }

    //get other 10 questions
    async function GetUserExamQuestions() {
        const token = await AsyncStorage.getItem('token');
        try {
            const response = await fetch(`${API_URL}/questions/getExamQuestions/${userId}/${subjectId}`, {
                method: 'GET',
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": 'application/json'
                }
            });
            const resData = await response.json();
            if (resData.success) {
                if (resData.questions.length === 0) {
                    navigation.replace('ExamEnd', {
                        userId: userId,
                        subjectId: subjectId
                    });//change the navigate to exam end

                }
                dispatch(storeUserQuestions(resData.questions));
                dispatch(modifyUserExamSubjectId(subjectId));
                return true;
            }
            return false;
        } catch (err) {
            console.error(err.message);
            return false;
        }
    }


    //handle next question
    async function handleSelectNextQuestion() {
        setDisplayload(true);
        try {
            const updatedAnswers = [...answeredQuestions, examquestions[iteration]._id];
            setAnsweredQuestions(updatedAnswers);

            setCorrectAnswers([]);
            setWrongAnswers([]);

            dispatch(updateEachUserLearnings({
                subjectId: subjectId
            }));

            if (iteration + 1 >= examquestions.length) {
                const saveanswers = await saveAnswers(updatedAnswers);
                if (saveanswers) {
                    const quesres = await GetUserExamQuestions();
                    if (quesres) {
                        setiteration(0);
                    }
                }
            } else {
                setiteration(prev => prev + 1);
            }
        } catch (err) {
            Alert.alert(err.message);
        } finally {
            setDisplayload(false);
        }
    }

    //save answered questions
    async function saveAnswers(tempAnsweredQuestions = answeredQuestions) {
        try {
            if (tempAnsweredQuestions.length > 0) {
                await fetch(`${API_URL}/userSubjects/saveUsersAnswers`, {
                    method: 'POST',
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        userId: userId,
                        subjectId: subjectId,
                        answers: tempAnsweredQuestions
                    })
                });
                setAnsweredQuestions([]);
                return true;
            }
        } catch (err) {
            console.log(err.message);
            Alert.alert('unable to save answeres');
            return false;
        }
    }

    //get total number of questions
    function getSubjectTotalQuestions(sid) {
        const subject = allSubjects.find(item => item.subjectId === sid);
        return subject ? subject.totalQuestions : 0;
    }

    //function to find total number of questions to attempt
    function handleFindTotlaAttempted(sid) {
        const eachsub = userLearnings.find((subject) => subject.subjectId === sid);
        return eachsub ? eachsub.answeredCount : 0;
    }

    //save bookmark
    async function saveAsBookmark(qid) {
        setDisplayload(true);
        try {
            const token = await AsyncStorage.getItem('token');
            const response = await fetch(`${API_URL}/userSubjects/savebookmarkquestions`, {
                method: 'POST',
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    userId: userId,
                    subjectId: subjectId,
                    questionId: qid
                })
            });
            const resData = await response.json();
            if (resData.success) {
                console.log('server success msg:  ', resData.message);
                // showAlert(resData.message,"success");
                setVisible(true);
                setTimeout(() => {
                    setVisible(false);
                }, 1000);
                if (Platform.OS === 'ios') {
                    Alert.alert('Successfully Added')
                }
            } else {
                console.log('server false msg: ', resData.message);
                // showAlert(resData.message,"info");
                Alert.alert(resData.message);
            }
        } catch (err) {
            console.log('server error msg: ', err.message);
            Alert.alert(err.message);
        } finally {
            setDisplayload(false);
        }
    }
    
    //FUNCTION TO REPORT THE QUESTIONS
    async function handleReportQuestion(qid,issue,statement,resetTheData){
        setDisplayload(true);
        try{
            if(issue!=='Select Option' && statement!=='' && issue!==''){
            const tempcours = getCourseId();
            const abortCon = new AbortController();
            const abortTime = setTimeout(()=>abortCon.abort(),10000);
            const response = await fetch(`${API_URL}/reportquestions/addReportedQuestion`,{
                method:'POST',
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    userId: userId,
                    courseId: tempcours,
                    subjectId: subjectId,
                    questionId: qid,
                    userName: userData.username,
                    userEmail: userData.useremail,
                    issue:issue,
                    statement:statement,
                    isValid: '',
                    comment: '',
                    status:'pending'
                }),
                signal:abortCon.signal
            });
            clearTimeout(abortTime);
            const resData = await response.json();
            if(resData.success){
                Alert.alert('Success',resData.message);
                setReportactive(false);
            }else{
                Alert.alert('Error',resData.message);
            }
            resetTheData();
        }else{
            if(issue==='Select Option' || issue===''){
                Alert.alert('warning','Please select the issue');
            }else{
                Alert.alert('warning','Please enter the description');
            }
        }

        }catch(err){
            console.log(err.message);
        }finally{
            setDisplayload(false);
        }
    }

    useEffect(() => {
        answeredQuestionsRef.current = answeredQuestions;
    }, [answeredQuestions]);

    useEffect(() => {
        if (userId && subjectId) {
            const handleGetUserExamQuestions = async () => {
                try {
                    const response = await fetch(`${API_URL}/questions/getExamQuestions/${userId}/${subjectId}`);
                    const resData = await response.json();
                    if (resData.success) {
                        if (resData.questions.length === 0) {
                            navigation.replace('ExamEnd', {
                                userId: userId,
                                subjectId: subjectId
                            });//here replace with Exam End
                        } else {
                            dispatch(storeUserQuestions(resData.questions));
                            dispatch(modifyUserExamSubjectId(subjectId));
                        }
                    }
                } catch (err) {
                    console.error(err.message);
                }
            };
            handleGetUserExamQuestions();
        }
    }, [userId, subjectId]);

    // Inactivity timer logic
    const resetTimer = () => {
        clearTimeout(inActivityTimer.current);
        inActivityTimer.current = setTimeout(() => {
            saveAnswers(answeredQuestionsRef.current);
        }, 5000);
    };

    const handleAppExit = () => {
        clearTimeout(inActivityTimer.current);
        saveAnswers(answeredQuestionsRef.current);
        // dispatch(storeUserQuestions([]));
    };

    // Listen to app state changes (background/foreground)
    useEffect(() => {
        const subscription = AppState.addEventListener('change', nextAppState => {
            if (appState.current.match(/active/) && nextAppState.match(/inactive|background/)) {
                handleAppExit();
            }
            appState.current = nextAppState;
        });

        return () => {
            subscription.remove();
        };
    }, []);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            handleAppExit();
        };
    }, []);

    // Optionally reset timer on any screen touch
    const onUserActivity = () => {
        resetTimer();
    };

    // console.log('iterat',iteration);
    // console.log('questions',examquestions);

    // const ReportModal = () => (
    //     <Modal visible={true} transparent={true} animationType='fade'>
    //         <Pressable style={{
    //             flex: 1,
    //             backgroundColor: 'rgba(0,0,0,0.5)',
    //             display: 'flex',
    //             flexDirection: 'column',
    //             alignItems: 'center',
    //             justifyContent: 'center'
    //         }}>
    //             <View style={userExamStyles.reportBox}>
    //                 <View style={userExamStyles.displayrow}>
    //                     <Text>Issue : </Text>
    //                     <AntDesign name="close" size={20} color={'black'} onPress={() => setReportactive(false)} />
    //                 </View>
    //                <TouchableOpacity activeOpacity={0.4} style={userExamStyles.selectIssue}
    //                     onPress={() => setIssuesActive(true)}>
    //                     <Text style={userExamStyles.selectText}>{reportData.issue}</Text>

    //                 </TouchableOpacity>
    //                 {issuesActive === true &&
    //                     <View style={userExamStyles.selectOptions}>
    //                         {
    //                             ReportIssues.map((issue, idx) => (
    //                                 <TouchableOpacity activeOpacity={0.4} key={idx} style={[userExamStyles.eachSelectOption, idx % 2 === 0 && { backgroundColor: '#fafafaff' }]}
    //                                     onPress={() => {
    //                                         setReportData(prev => ({
    //                                             ...prev,
    //                                             issue: issue,
    //                                         }));
    //                                         setIssuesActive(false);
    //                                     }}
    //                                 >
    //                                     <Text style={{ fontSize: 12 }}>{issue}</Text>
    //                                 </TouchableOpacity>
    //                             ))
    //                         }
    //                     </View>} 
    //                 <View>
    //                     <TextInput style={userExamStyles.textarea} placeholderTextColor={'#707070ff'} multiline={true} numberOfLines={5} placeholder="Please provide a detailed description of the issue..."
    //                         value={statement}
    //                         onChangeText={(text) => setStatement(text)}
    //                     />
    //                 </View>
    //                 <TouchableOpacity activeOpacity={0.4} style={userExamStyles.reportSubmit}>

    //                     <Text style={{ color: 'white', fontSize: 14 }}>Submit</Text>

    //                 </TouchableOpacity>
    //             </View>
    //         </Pressable>
    //     </Modal>
    // )



    return (
        <>
            <TouchableWithoutFeedback onPress={onUserActivity} onTouchStart={onUserActivity}>
                {
                    (examquestions.length > 0 && iteration < examquestions.length) === true ?

                        <ScrollView style={{ flex: 1, backgroundColor: 'white', padding: 15 }} >
                            <UserexamBackReport>
                                <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.goBack()}>
                                    <UserExamBack style={{ gap: 0 }}>
                                        <EvilIcons name="chevron-left" size={35} style={{ marginLeft: -10 }} />
                                        <Text style={{ fontSize: 16, marginLeft: -5 }}>Exit</Text>
                                    </UserExamBack>
                                </TouchableOpacity>


                                <UserExamBack style={{ gap: 15 }}>
                                    <TouchableOpacity activeOpacity={0.2} onPress={() => saveAsBookmark(examquestions[iteration]._id)}>
                                        <AntDesign name="staro" color={'#9041C4'} size={22} />
                                    </TouchableOpacity>
                                    <Text style={{ color: '#FF3B3F', textDecorationLine: 'underline', fontSize: 16 }}
                                        onPress={() => setReportactive(true)}
                                    >Report</Text>
                                </UserExamBack>
                                {
                                    Platform.OS !== 'ios' &&

                                    <Snackbar style={{ position: 'absolute', top: 5, zIndex: 10 }}
                                        visible={visible}
                                    >
                                        Successfully Added!!
                                    </Snackbar>
                                }
                            </UserexamBackReport>



                            {/* subject name */}
                            <UserExamSubjectCon style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                                <Text style={{ fontSize: 16, fontWeight: '500', flex: 1, color: '#2148C0' }}>{getSubjectName(subjectId)}</Text>
                                <Text style={{ fontSize: 12, color: '#2148C0', fontWeight: '500' }}><Text>Attempted : </Text>{handleFindTotlaAttempted(subjectId)}/{getSubjectTotalQuestions(subjectId)}</Text>
                            </UserExamSubjectCon>


                            {/* question */}
                            <UserExamQuestion>
                                {examquestions[iteration].question}
                            </UserExamQuestion>
                            {examquestions[iteration].correctoption.length > 1 && <Text style={[userExamStyles.smallText, { marginTop: 5, color: '#2148c0' }]}>(select {examquestions[iteration].correctoption.length} option)</Text>}

                            <UserExamAllOptions>
                                {
                                    [1, 2, 3, 4, 5, 6].filter(item => item <= examquestions[iteration].totaloptions).map((option, idx) => (
                                        <TouchableOpacity activeOpacity={0.5} key={idx} onPress={() => handleSelectCorrectAnswers(option)}>
                                            <UserExamQuestionOption style={{ borderColor: correctAnswers.includes(option) ? '#00B000' : wrongAnswers.includes(option) ? '#FF3B3F' : '#C0BEBE' }}>
                                                <Text style={{
                                                    color: correctAnswers.includes(option) ? '#00B000' : wrongAnswers.includes(option) ? '#FF3B3F' : 'black',
                                                    fontSize: 14
                                                }}>{String.fromCharCode(65 + idx)}{`)`}</Text>
                                                <Text style={{
                                                    color: correctAnswers.includes(option) ? '#00B000' : wrongAnswers.includes(option) ? '#FF3B3F' : 'black',
                                                    fontSize: 14,
                                                    flex: 1
                                                }}>{examquestions[iteration][`option${option}`]}</Text>
                                            </UserExamQuestionOption>
                                        </TouchableOpacity>
                                    ))
                                }

                            </UserExamAllOptions>

                            {/* next button */}


                            <View style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                                {
                                    JSON.stringify([...examquestions[iteration].correctoption].sort((a, b) => a - b)) ===
                                        JSON.stringify([...correctAnswers].sort((a, b) => a - b)) ?
                                        <UserExamNextButton activeOpacity={0.5} onPress={() => handleSelectNextQuestion()}>
                                            <Text style={{ color: 'white' }}>Next</Text>
                                            <AntDesign name="arrowright" size={20} color={'white'} />
                                        </UserExamNextButton>
                                        :
                                        <UserExamNextButton activeOpacity={0.5} style={{ backgroundColor: '#e6e6e6' }} >
                                            <Text style={{ color: 'gray' }}>Next</Text>
                                            <AntDesign name="arrowright" size={20} color={'gray'} />
                                        </UserExamNextButton>
                                }
                            </View>




                        </ScrollView> :
                        <View style={{
                            flex: 1, backgroundColor: 'white', display: 'flex',
                            flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
                        }}

                        >
                            <ActivityIndicator animating={true} color={'blue'} />
                            <Text>Loading...</Text>
                        </View>
                }

            </TouchableWithoutFeedback>

            {/* model */}
           
            <ReportModal visible={reportactive} onClose={() => setReportactive(false)} qid={(examquestions.length > 0 && iteration < examquestions.length)===true?examquestions[iteration]._id:0} handleReportQuestion={handleReportQuestion}/>
            {
                displayLoad && <Showloading />
            }

        </>
    );
}

export default UserExam;