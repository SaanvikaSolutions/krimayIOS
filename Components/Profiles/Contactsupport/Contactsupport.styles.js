import { StyleSheet } from "react-native";

export const contactStyles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'white',
        padding:15
    },
    eachView:{
        padding:10,
        display:'flex',
        flexDirection:'column',
        gap:5,
        width:'100%',
        backgroundColor:'#F3F5FA',
        marginTop:10,
        borderRadius:10
    },
    textOne:{
        fontSize:14,
        fontWeight:500,
        color:'black'
    },
    textTwo:{
        fontSize:12,
        color:'#636363',
        fontWeight:500
    },
    textThree:{
        color:'#2148c0',
        fontSize:12,
        textDecorationLine:'underline'
    },

    repoCon:{
        marginTop:10
    },
    repoHead:{
        color:'red',
        fontWeight:400,
        fontSize:14
    },
    listView:{
        display:'flex',
        flexDirection:'row',
        gap:5
    }

});