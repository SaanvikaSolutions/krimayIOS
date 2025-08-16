import { StyleSheet } from "react-native";
import styled from "styled-components/native";

export const MylearnStyles = StyleSheet.create({
    subjectLearning:{
        display:'flex',
        flexDirection:'row',
        alignItems:'center',
        gap:10,
        padding:10,
        backgroundColor:'white'
    },
    subjectLearingBtn:{
        paddingHorizontal:8,
        paddingVertical:4,
        borderWidth:1,
        borderRadius:5,
        borderColor:'#2148c0',
        backgroundColor:'#3154c0'
    },
    subjectLearingText:{
        color:'white',
        fontSize:12,
        fontWeight:500
    }
});

export const MyLearningExploreBtn = styled.View`
    display:flex;
    flex-direction:row;
    align-items:center;
    justify-content:center;
    width:170px;
    height:35px;
    background:#DBE9FF;
    border-radius:5px;
    border:1px solid #b2d2ff;
`;

export const MyLearningsCon = styled.View`
    display:flex;
    flex-direction:row;
    justify-content:center;
    flex-wrap:wrap;
    gap:10px;
    padding:10px;
    position:relative;
`;

export const MyLearningsEachCard = styled.View`
    width:350px;
    min-height:100px;
    padding:10px;
    border-radius:5px;
    background:white;
`;

export const MyLearningsEachImg = styled.View`
    height:140px;
    width:100%;
    border-radius:5px;
    overflow:hidden;
`;