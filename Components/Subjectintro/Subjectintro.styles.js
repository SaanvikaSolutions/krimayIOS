import { StyleSheet } from "react-native";
import styled from "styled-components/native";

export const subjectStyles = StyleSheet.create({
    continueLearingBtn:{
        width:'100%',
        height:35,
        borderRadius:5,
        backgroundColor:'#FF7A21',
        display:'flex',
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'center'
    }
});

export const SubjectHeading = styled.View`
    padding:10px;
    display:flex;
    flex-direction:column;
    gap:2px;
`;

export const SubjectName = styled.Text`
    font-size:16px;
    font-weight:500;
    text-transform:capitalize;
    text-align:center;
`;

export const SubjectCourseName = styled.Text`
    font-size:10px;
    text-transform:capitalize;
    color:#14AB00;
    text-align:center;
`;


export const SubjectPrice = styled.Text`
    font-size:14px;
    font-weight:500;
    color:#014AB4;
    text-align:center;
`;

export const SubjectTrailBtns = styled.View`
    display:flex;
    flex-direction:row;
    align-items:center;
    gap:20px;
    margin:10px;
`;

export const SubjectTrailEachBtn = styled.View`
    width:130px;
    height:40px;
    display:flex;
    flex-direction:row;
    align-items:center;
    justify-content:center;
    background-color:#2148c0;
    border-radius:5px;
`;

export const SubjectTrailEachBtnText = styled.Text`
    font-size:13px;
    color:white;
    font-weight:400;
    text-transform:capitalize;
    
`;

export const SubjectDescription = styled.Text`
    font-size:14px;
    color:#616161;
    padding:5px 10px;
`;

export const SubjectDesHead = styled.Text`
    font-size:15px;
    font-weight:500;
    text-transform:capitalize;
    padding:10px;
`;

export const AllKeyAreas = styled.View`
    display:flex;
    flex-direction:column;
    padding:0px 10px;
`;

export const EachKeyArea = styled.View`
    display:flex;
    flex-direction:row;
    gap:10px;
    margin-bottom:10px;
`;