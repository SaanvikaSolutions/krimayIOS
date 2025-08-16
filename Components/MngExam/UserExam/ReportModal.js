import React, { useState } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { userExamStyles } from './UserExam.styles';
import { ReportIssues } from '../../../Data/Data';
import Showloading from '../../Common/Showloading';

const ReportModal = ({ visible, onClose , qid , handleReportQuestion }) => {
    const [issuesActive, setIssuesActive] = useState(false);//to active the issues
    const [reportData, setReportData] = useState({ //reported data
        issue: 'Select Option',
        statement: ''
    });

    function resetTheData(){
        setReportData({
            issue: 'Select Option',
            statement: ''
        });
    }

    return (
        <>
        <Modal
            visible={visible}
            transparent={true}
            animationType="fade"
        >
            <View style={styles.overlay}>
                <View style={styles.modalContent}>
                    <View style={userExamStyles.displayrow}>
                        <Text>Select Issue : </Text>
                    </View>
                    <TouchableOpacity activeOpacity={0.4} style={userExamStyles.selectIssue} onPress={() => setIssuesActive(prev=>!prev)}>
                        <Text style={userExamStyles.selectText}>{reportData.issue}</Text>

                    </TouchableOpacity>
                    {
                        issuesActive &&
                        <View style={userExamStyles.selectOptions}>
                            {
                                ReportIssues.map((issue, idx) => (
                                    <TouchableOpacity activeOpacity={0.4} key={idx} style={[userExamStyles.eachSelectOption, idx % 2 === 0 && { backgroundColor: '#fafafaff' }]}
                                        onPress={() => {

                                            setReportData(prev => ({
                                                ...prev,
                                                issue: issue
                                            }));
                                            setIssuesActive(false);
                                        }}
                                    >
                                        <Text style={{ fontSize: 12 }}>{issue}</Text>
                                    </TouchableOpacity>
                                ))
                            }
                        </View>
                    }

                    <Text style={[styles.title, { marginTop: 5 }]}>Description:</Text>

                    <TextInput
                        style={styles.textInput}
                        placeholder="Type something..."
                        placeholderTextColor="#999"
                        multiline={true}
                        numberOfLines={5}
                        value={reportData.statement}
                        onChangeText={(text) => setReportData(prev => ({
                            ...prev,
                            statement: text
                        }))}
                    />

                    <TouchableOpacity style={styles.button} onPress={() => {
                       handleReportQuestion(qid,reportData.issue,reportData.statement,resetTheData);
                    }}>
                        <Text style={styles.buttonText}>Submit</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={()=>{
                         setReportData({
                            issue: 'Select Option',
                            statement: ''
                        });
                        onClose();
                    }}>
                        <Text style={styles.cancelText}>Cancel</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
        
        </>
    );
};

export default ReportModal;

// Example styles
const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center'
    },
    modalContent: {
        width: '85%',
        padding: 20,
        backgroundColor: '#fff',
        borderRadius: 10,
        position: 'relative'
    },
    title: {
        fontSize: 16,
        marginBottom: 10
    },
    textInput: {
        height: 100,
        borderColor: '#ccc',
        borderWidth: 1,
        padding: 10,
        borderRadius: 6,
        textAlignVertical: 'top', // Align text at the top in multiline input
        marginBottom: 15
    },
    button: {
        backgroundColor: '#007bff',
        paddingVertical: 10,
        borderRadius: 6
    },
    buttonText: {
        color: '#fff',
        textAlign: 'center'
    },
    cancelText: {
        marginTop: 10,
        textAlign: 'center',
        color: 'red'
    }
});
