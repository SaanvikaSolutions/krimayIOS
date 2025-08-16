import styled from "styled-components/native";

export const ExamIntroBackBtn = styled.View`
    display:flex;
    flex-direction:row;
    align-items:center;
    gap:7px;
`;

export const ExamOverviewHead = styled.Text`
    font-size:16px;
    font-weight:500;
    color:#2148C0;
    text-transform:capitalize;
    margin-top:10px;
`;

export const ExamSubjectDetails = styled.View`
    min-height:100px;
    border:1px solid #E4E4E4;
    border-radius:10px;
    margin-top:10px;
`;

export const ExamSubjectDtlEachRow = styled.View`
    display:flex;
    flex-direction:row;
    gap:15px;
    padding:10px;
`;

export const ExamSubjectDtlEachColumn = styled.View`
    flex:1;
    display:flex;
    flex-direction:column;
    gap:1px;
`;

export const ExamSubjectIntro = styled.Text`
    font-size:16px;
    text-transform:capitalize;
    font-weight:500;
    margin-top:15px;
`;

export const ExamSubjectAllIntro = styled.View`
    display:flex;
    flex-direction:column;
    gap:7px;
    margin-top:10px;
`;

export const ExamSubjectEachIntro = styled.View`
    display:flex;
    flex-direction:row;
`;
export const ExamBookMarkCon = styled.View`
    padding:10px;
    min-height:100px;
    border-radius:5px;
    background:#F2F6FC;
    margin-top:15px;
    display:flex;
    flex-direction:column;
    gap:15px;
`;

export const ExamBookMarkRow = styled.View`
    display:flex;
    flex-direction:row;
    gap:20px;
`;

export const NextQuestionBtn = styled.View`
    width:100px;
    height:30px;
    background:#2148c0;
    border-radius:5px;
    display:flex;
    flex-direction:row;
    align-items:center;
    justify-content:center;
`

export const ExamStartBtn = styled.View`
    flex:1;
    width:90%;
    margin:auto;
    height:45px;
    border-radius:30px;
    display:flex;
    flex-direction:row;
    align-items:center;
    justify-content:center;
    background:#2148c0;
    margin-top:10px;
    gap:5px;
`;