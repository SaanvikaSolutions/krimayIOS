import styled from "styled-components/native";

export const WishlistSearchCon = styled.View`
    display:flex;
    flex-direction:row;
    align-items:center;
    justify-content:space-between;
    background:#F2F2F2;
    border-radius:25px;
    height:45px;
    margin:10px;
    gap:10px;
    padding-left:5px;
    padding-right:5px;
`;

export const Wishlistsearch = styled.TextInput`
    border:none;
    font-size:13px;
    flex:1;
`;

//wishlist cart items
export const WishlistEachItem = styled.View`

    min-height:100px;
    background:white;
    margin-left:20px;
    margin-right:20px;
    margin-bottom:2px;
    margin-top:10px;
    padding:10px;
    border-radius:5px;
`;