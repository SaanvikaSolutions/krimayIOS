import styled from "styled-components/native";

export const HeaderCon = styled.View`
    height:50px;
    background:#E3E8FF;
    display:flex;
    flex-direction:row;
    align-items:center;
    justify-content:space-between;
    padding:3px 5px;
`;

export const HeaderLogo = styled.View`
    display:flex;
    flex-direction:row;
    align-items:center;
    gap:5px;
`;

export const HeaderLogoImg = styled.View`
    height:30px;
    width:42px;
`;

export const HeaderLogoImgInner = styled.Image`
    width:100%;
    height:100%;
    resize-mode:contain;
`;

// wishlist and notifications 
export const HeaderRightCon = styled.View`
    display:flex;
    flex-direction:row;
    align-items:center;
    gap:15px;
`;