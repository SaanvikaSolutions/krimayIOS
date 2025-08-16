import styled from "styled-components/native";;

export const SignupCon = styled.ScrollView`
    flex:1;
    background-color:white;
    height:100%;
`;

export const SignupImg = styled.View`
    width:260px;
    height:190px;
    margin:auto;
`;

export  const SignupForm = styled.View`
    display:flex;
    flex-direction:column;
    gap:5px;
    width:90%;
    margin:auto;
`;

export const SignupFormHead = styled.Text`
    text-transform:capitalize;
    font-weight:500;
    font-size:14px;
    text-align:center;
    margin-top:10px;
    color:#2148c0;
    margin-bottom:10px;
`;

export const TermsAndCondition = styled.View`
    display:flex;
    flex-direction:row;
    align-items:center;
    gap:3px;
    width:90%;
    margin:auto;
    margin-bottom:15px;
    margin-top:5px;
`;