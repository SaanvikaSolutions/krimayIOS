import styled from "styled-components/native";
import { StyleSheet } from "react-native";

export const userExamStyles = StyleSheet.create({
    smallText:{
        fontSize:10,
        fontStyle:'italic',
        color:'grey'
    },
    reportBox:{
        width:'90%',
        minHeight:100,
        backgroundColor:'white',
        padding:15,
        borderRadius:5
    },
    displayrow:{
        display:'flex',
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-between'
    },
    selectIssue:{
        height:35,backgroundColor:'#eeeeeeff',
        display:'flex',
        flexDirection:'column',
        justifyContent:'center',
        paddingLeft:5,
        marginTop:10,
        position:'relative',
        zIndex:2
    },
    selectText:{
        fontSize:14,
        color:'black'
    },
    selectOptions:{
        position:'absolute',
        top:82,
        width:'100%',
        backgroundColor:'white',
        zIndex:2,
        left:20,
        display:'flex',
        flexDirection:'column',
        gap:1,
        borderWidth:1,
        borderColor:'#c9c9c9ff'
    },
    eachSelectOption:{
        height:30,
        display:'flex',
        flexDirection:'column',
        justifyContent:'center',
        padding:5
    },
    textarea:{
        height:100,
        backgroundColor:'#eeeeeeff',
        borderRadius:5,
        padding:5,
        paddingTop:7,
        marginTop:10,
        fontSize:14,
    },
    reportSubmit:{
        width:80,
        height:40,
        margin:'auto',
        marginTop:10,
        backgroundColor:'#2148c0',
        display:'flex',
        flexDirection:'column',
        alignItems:'center',
        justifyContent:'center',
        borderRadius:5
    }
});

export const UserexamBackReport = styled.View`
    display:flex;
    flex-direction:row;
    align-items:center;
    justify-content:space-between;
    margin-top:10px;
`;

export const UserExamBack = styled.View`
    display:flex;
    flex-direction:row;
    align-items:center;
    gap:5px;
`;

export const UserExamSubjectCon = styled.View`
    min-height:70px;
    flex:1;
    background:#EFF3FF;
    border:1px solid rgb(212, 224, 255);
    margin-top:20px;
    border-radius:5px;
    display:flex;
    flex-direction:row;
    align-items:center;
    padding:10px;
`;

export const UserExamQuestion = styled.Text`
    margin-top:20px;
    font-size:14px;
    line-height:20px;
    font-weight:500
`;

export const UserExamAllOptions = styled.View`
    display:flex;
    flex-direction:column;
    gap:15px;
    margin-top:15px;
`;

export const UserExamQuestionOption = styled.View`
    padding:10px;
    flex:1;
    display:flex;
    flex-direction:row;
    gap:10px;
    border:1px solid #C0BEBE;
    border-radius:5px;
`;

export const UserExamNextButton = styled.TouchableOpacity`
    flex:1;
    background:#2148c0;
    display:flex;
    flex-direction:row;
    align-items:center;
    justify-content:center;
    height:35px;
    max-width:180px;
    width:100%;
    border-radius:5px;
    margin-top:20px;
    gap:10px;
    
`;