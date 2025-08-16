import styled from "styled-components/native";
import { StyleSheet } from "react-native";

export const Homestyles = StyleSheet.create({
    progressPercent:{
        display:'flex',
        flexDirection:'row',
        alignItems:'center',
        marginTop:3
    },
    progressBar:{
        width:100,
        height:5,
        backgroundColor:'#e0e0e0',
        borderRadius:5,
        overflow:'hidden',
        display:'flex',
        flexDirection:'row',
        alignItems:'center'
    },
    progressbarInner:{
        height:6,
        backgroundColor:'#00BF00',
        borderRadius:6,
        width:10
    },
    //subjects discount
    discountCon:{
        width:'100%',
        backgroundColor:'#FFE6C4',
        minHeight:100,
        borderRadius:10,
        borderLeftWidth:1,
        borderRightWidth:1,
        borderColor:'black',
        display:'flex',
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-between',
        padding:10
    },
    discountSubjectTxt:{
        fontSize:12,
        color:'black'
    },
    discountOfferTxt:{
        fontSize:14,
        fontWeight:500,
        color:'#008e8b'
    },
    mcqstxt:{
        fontSize:12,
        color:'grey',
        marginTop:3
    },

    //days left
    daysLeftCon:{
        display:'flex',
        flexDirection:'row',
        alignItems:'center',
        height:25,
        backgroundColor:'#fffcd0',
        justifyContent:'center',
        paddingHorizontal:5,
        borderRadius:5,
        position:'absolute',
        right:6,
        top:10,
        gap:3
    },
    daysLeftText:{
        fontSize:11,
        color:'#AB0000',
    }
    
});

export const SearchCon = styled.View`
    display:flex;
    flex-direction:row;
    align-items:center;
    justify-content:space-between;
    padding:3px 7px;
    margin-left:10px;
    margin-right:10px;
    border:1px solid #E0E0E0;
    border-radius:5px;
`;

export const SearchInputText = styled.TextInput`
    border:none;
`;

export const HomeOfferBox = styled.View`
    min-height:20px;
    padding:5px 10px;
    border:3px solid #2148c0;
    border-radius:3px;
    background:#F5F8FB;
    margin:10px;
    margin-top:15px;
    border-bottom-width: 0;
    border-top-width: 0;
    border-right-width: 0;
    display:flex;
    flex-direction:column;
    gap:5px;
`;

export const HomeOfferBoxText = styled.Text`
    font-size:12px;
    color:#474747;
`;

// homepage  banner one
export const HomeBannerOne = styled.View`
    height:130px;
    flex:1;
    background:#2C49A1;
    margin:10px;
    border-radius:5px;
    position:relative;
    display:flex;
    flex-direction:column;
    align-items:flex-end;
    justify-content:center;
    overflow:hidden;
`;

export const BannerOuterImg = styled.View`
    width:150px;
    height:120px;
    position:absolute;
    bottom:0px;
    left:-15px;
`;

export const BannerContent = styled.View`
    display:flex;
    flex-direction:column;
    gap:5px;
    padding:15px;
    z-index:1;
`;

export const BannerFirstCircle = styled.View`
    width:80px;
    height:80px;
    background-color:rgba(105, 151, 255, 0.7);
    position:absolute;
    right:-52px;
    bottom:5px;
    border-radius:50%;
    z-index:0;
`;

export const BannerSecondCircle = styled.View`
    width:300px;
    height:200px;
    border-radius:50%;
    position:absolute;
    right:-70px;
    bottom:-160px;
    background:rgba(192, 227, 255, 0.6);
    z-index:0;
`;

export const MycoursesHead = styled.View`
    display:flex;
    flex-direction:row;
    align-items:center;
    gap:10px;
    padding:5px;
`;

export const MycourseHeadIcon = styled.View`
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
    padding:5px;
    border-radius:50%;
    border:1px solid #B0C7E7;
    background:#C9E0FF;
    width:40px;
    height:40px;
`;

export const MycoursesText = styled.Text`
    text-transform:capitalize;
    font-weight:500;
    font-size:18px;
`;

export const EachCourseBox = styled.View`
    width:260px;
    min-height:280px;
    background:white;
    border:1px solid #E0E0E0;
    margin-left:10px;
    border-radius:5px;
    padding:10px;
`;

export const EachCourseBoxImg = styled.View`
    width:240px;
    height:120px;
    border-radius:3px;
    overflow:hidden;
`;

export const EachCourseSubject = styled.Text`
    font-size:14px;
    text-transform:capitalize;
    font-weight:500;
    margin-top:7px;
`;

export const EachCourseSubjectDes =  styled.Text`
    font-size:12px;
    color:#707070;
    margin-top:3px;
`;

export const EachCourseName = styled.Text`
    font-size:12px;
    color:#2148c0;
    margin-top:8px;
    font-weight:400;
`;

export const EachCourseStart = styled.View`
    flex:1;
    width:100%;
    height:35px;
    border-radius:3px;
    display:flex;
    flex-direction:row;
    align-items:center;
    justify-content:center;
    background:#FF7A21;
    marginTop:10px;
`;