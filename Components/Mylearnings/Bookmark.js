import React, { useState } from "react";
import { FlatList, SafeAreaView, Text, TouchableOpacity, View , Platform} from "react-native";
import { BookmarkStyles } from "./Bookmark.styles";
import { Picker } from "@react-native-picker/picker";
import UserLearnings from "../Customhooks/UserLearnings";
import userDetails from "../Customhooks/userDetails";
import UseSubjects from "../Customhooks/UseSubjects";
import { useSelector } from "react-redux";
import Showloading from "../Common/Showloading";
import { API_URL } from "../../Data/Data";
import Entypo from 'react-native-vector-icons/Entypo';

function Bookmark() {
    UserLearnings();
    userDetails();
    UseSubjects();
    const [showloading, setShowloading] = useState(false);
    const [selectSubject, setSelectSubject] = useState('');
    const [openQuestion, setOpenQuestion] = useState(null);
    const [questions, setQuestions] = useState([]);

    const uid = useSelector(state => state.userdata.uid);
    const allSubjects = useSelector((state) => state.subjectstate.allSubjects);
    const userLearnings = useSelector(state => state.userlearnings.learnings);


    //onChange the subject
    async function handleFetchBookmarkQuestions(value) {
        setShowloading(true);
        try {

            const response = await fetch(`${API_URL}/userSubjects/getUserBookmarkQuestions`, {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    userId: uid,
                    subjectId: value
                }),
            });
            const resData = await response.json();
            // console.log(resData);
            if (resData.success && resData.questions && resData.questions.length > 0) {
                setQuestions([...resData.questions]);
            } else {
                console.log(resData.message);
                setQuestions([]);
            }

        } catch (err) {
            console.log(err.message);
        } finally {
            setShowloading(false);
        }
    }

    //Find users learing
    function getUsersLearing(subjectId) {
        const tempfind = userLearnings.find(item => item.subjectId === subjectId);
        return tempfind ? true : false;
    }

    //remove the bookmark questions
    async function handleRemoveBookmarkQuestion(event, qid) {
        event.stopPropagation();
        setShowloading(true);
        try {
            const response = await fetch(`${API_URL}/userSubjects/removeBookmarkQuestions`, {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    userId: uid,
                    subjectId: selectSubject,
                    questionId: qid
                })
            });

            const resData = await response.json();
            if (resData.success) {
                let tempquestions = [...questions].filter(item => item._id !== qid);
                setQuestions(tempquestions);

            } else {
                console.log(resData.message);
            }
        } catch (err) {
            console.log(err.message);
        } finally {
            setShowloading(false);
        }
    }

    //render each item
    const EachQuestion = ({ item }) => (
        <>
            <View>
                <TouchableOpacity activeOpacity={0.4} onPress={() => setOpenQuestion(openQuestion === item._id ? null : item._id)}>
                    <View style={BookmarkStyles.eachItem}>
                        <View style={BookmarkStyles.eachItemInner}>
                            <Entypo name="cross" color={'red'} size={18} onPress={(event) => handleRemoveBookmarkQuestion(event, item._id)} />
                            <Text style={BookmarkStyles.eachItemQuestion}>{item.question}</Text>
                        </View>
                        <Entypo name="chevron-small-down" color={'black'} size={18} />
                    </View>
                </TouchableOpacity>

                {
                    openQuestion === item._id &&
                    <View style={BookmarkStyles.eachQueOptionCon}>
                        {
                            [1, 2, 3, 4, 5, 6].filter(titem => titem <= item.totaloptions).map((option, idx) => (
                                <Text key={idx + 1} style={[BookmarkStyles.eachQuesOptionText,
                                {
                                    color: item.correctoption.includes(option) ? 'green' : 'grey',
                                    fontWeight: item.correctoption.includes(option) ? 700 : 400
                                }]}>{item[`option${option}`]}</Text>
                            ))
                        }
                    </View>
                }

            </View>

        </>
    )


    return (
        <>
            
                <View style={BookmarkStyles.bmcon}>
                    <View style={[BookmarkStyles.selectCon,Platform.OS==='ios'&& {height: 100 }]}>
                        <Picker selectedValue={selectSubject} mode='dropdown'
                            onValueChange={(itemValue, itemIndex) => {
                                handleFetchBookmarkQuestions(itemValue);
                                setSelectSubject(itemValue);
                            }}
                        >
                            <Picker.Item style={{ color: '#6e6e6e', fontSize: 14 }} label='Select Subject' value='' />
                            {
                                allSubjects.filter((fsub) => getUsersLearing(fsub.subjectId)).map((subject, idx) => (
                                    <Picker.Item key={idx + 1} label={subject.subjectName} value={subject.subjectId} />
                                ))
                            }
                        </Picker>
                    </View>

                    {
                        (selectSubject !== '' && selectSubject.length > 0) ?
                            (questions.length > 0 ?
                                <FlatList
                                    data={questions}
                                    renderItem={({ item }) => <EachQuestion item={item} />}
                                    keyExtractor={(item, idx) => idx + 1}
                                    style={BookmarkStyles.flatlistStyle}
                                />
                                :
                                <View style={BookmarkStyles.startPageView}>
                                    <Text style={BookmarkStyles.startPageText}>you haven't Bookmarked  any questions yet.</Text>
                                </View>)
                            :
                            <View style={BookmarkStyles.startPageView}>
                                <Text style={BookmarkStyles.startPageText}>Bookmark questions while practicing to revisit them anytime. Your saved questions will appear here for easy access.</Text>
                            </View>
                    }
                </View>
                {
                    showloading && <Showloading />
                }
           
        </>
    );
}

export default Bookmark;