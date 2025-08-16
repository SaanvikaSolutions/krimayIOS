import styled from "styled-components/native";


export const CartHeader = styled.View`  
    margin:10px;
    border-bottom-color:#A3B9FF;
    border-bottom-width:1px;
`;

export const EachCartItem = styled.View`
    min-height:60px;
    background:white;
    border:1px solid #B2D2FF;
    margin:10px;
    margin-top:8px;
    margin-bottom:2px;
    border-radius:5px;
    padding:6px;
    display:flex;
    flex-direction:row;
    gap:10px;
    position:relative;
`;

export const EachCartImgCon = styled.View`
    width:120px;
    height:75px;
    border-radius:5px;
    overflow:hidden;
`;

export const EachCartItemName = styled.View`
    display:flex;
    flex-direction:row;
    justify-content:space-between;
    gap:10px;
`;

export const EachCartItemSubName = styled.Text`
    font-size:12px;
    font-weight:500;
    text-transform:capitalize;
    flex:1;
`;

export const EachCartItemCourseName = styled.Text`
    font-size:10px;
    color:#2148c0;
`;

export const DisplayItemRight = styled.View`
    display:flex;
    flex-direction:row;
    justify-content:flex-end;
    position:absolute;
    right:5px;
    bottom:0px;
`;

//last view
export const ProcessToCheckOut = styled.View`
    min-height:110px;
    margin-left:10px;
    margin-right:10px;
    background:white;
    border-top-color:#e6e6e6;
    border-top-width:1px;
    padding:10px;
`;

export const ProcessPriceText = styled.Text`
    font-szie:12px;
    font-weight:500;
`;

export const ProcessToCheckBtn = styled.View`
    height:40px;
    background:#FF7A21;
    display:flex;
    flex-direction:row;
    align-items:center;
    justify-content:center;
    margin-top:10px;
    border-radius:5px;
`;