import styled from "styled-components/native";

export const SigninCon = styled.View`
    flex:1;
    background:white;
    display:flex;
    flex-direction:column;
    justify-content:center;
    align-items:center;
    position:relative;
    padding-bottom:70px;
    height:100%;
`;

export const SigninImg = styled.View`
    width:260px;
    height:190px;
`;


export const LoginButton = styled.TouchableOpacity`
    min-height:40px;
    background-color:#2148c0;
    border-radius:5px;
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
    width:90%;
    overflow:hidden;
`;

export const ForgotPasswordTxt = styled.Text`
text-align:right;
text-transform:capitalize;
font-size:10px;
font-weight:400;
color:#2148c0;
width:90%;
margin-top:-15px;
margin-bottom:30px;
`;

export const LoginButtonTxt = styled.Text`
    text-transform:capitalize;
    color:white;
    font-size:14px;
    font-weight:400;
`;

export const DonthaveAccount = styled.Text`
    font-size:12px;
    font-weight:400;
    width:90%;
    margin-top:10px;
`;

export const DonthaveAccountInner = styled.Text`
    font-weight:500;
    color:#2148c0;
    text-decoration:underline;
`;

export const SignInLogoCon = styled.View`
    display:flex;
    flex-direction:row;
    align-items:center;
    justify-content:center;
    position:absolute;
    bottom:10px;
`;

export const SignInLogoImgOne = styled.View`
    width:35px;
    height:30px;
`;

export const SignInLogoImgTwo = styled.View`
    width:70px;
    height:30px;
`;