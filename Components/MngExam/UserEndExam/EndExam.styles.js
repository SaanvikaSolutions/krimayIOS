import { StyleSheet } from "react-native";

export const EndExamStyles = StyleSheet.create({
    //free trail exam cons
    FreeTrailCon:{
        flex:1,
        backgroundColor:'white',
        display:'flex',
        flexDirection:'column',
        alignItems:'center',
        justifyContent:'center',
        padding:10
    },
    TrailFirstText:{
        fontSize:16,
        fontWeight:500,
        color:'black',
        textAlign:'center',
        marginTop:10
    },
    TrailSecondText:{
        fontSize:12,
        fontWeight:400,
        color:'grey',
        textAlign:'center',
        marginTop:10
    },
    TrailButton:{
        height:30,
        padding:3,
        paddingHorizontal:10,
        marginTop:20,
        borderRadius:5,
        display:'flex',
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'center',
        backgroundColor:'#2148c0'
    },
    TrailBtnText:{
        color:'white',
        fontSize:12,
        fontWeight:500
    }
    //User Exam Styles

});