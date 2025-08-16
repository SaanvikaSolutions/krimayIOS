import { StyleSheet } from 'react-native';

export const BookmarkStyles = StyleSheet.create({
    bmcon: {
        flex: 1,
        backgroundColor: 'white'
    },
    selectCon: {
        backgroundColor: "#f6f7fb",
        borderRadius: 3, // Apply border-radius here
        overflow: "hidden",
        height: 40, // Set fixed height
        paddingLeft: 5, // Add padding if needed
        justifyContent: "center",
        margin: 10,
    },
    startPageView:{
        flex:1,
        backgroundColor:'white',
        display:'flex',
        flexDirection:'column',
        alignItems:'center',
        justifyContent:'center'
    },
    startPageText:{
        fontSize:12,
        textAlign:'center',
        margin:5
    },
    flatlistStyle:{
        padding:10,
        gap:5,
        paddingTop:0
    },
    eachItem:{
        borderWidth:1,
        borderRadius:5,
        borderColor:'#DEDEDE',
        padding:5,
        display:'flex',
        flexDirection:'row',
        gap:5,
        justifyContent:'space-between',
        marginTop:10
    },
    eachItemInner:{
        display:'flex',
        flexDirection:'row',
        gap:5,
        flex:1,
    },
    eachItemQuestion:{
        fontSize:12,
        flex:1
    },
    eachQueOptionCon:{
        padding:5,
        borderWidth:1,
        borderColor:'#A6BCFF',
        backgroundColor:'#F2F6FC'
    },
    eachQuesOptionText:{
        fontSize:12,
        color:'grey',
        marginTop:2
    }
});