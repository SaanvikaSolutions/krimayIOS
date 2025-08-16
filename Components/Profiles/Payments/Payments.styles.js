import { StyleSheet } from "react-native";

export const PaymentStyles = StyleSheet.create({
    paymentsCon: {
        flex: 1,
        backgroundColor: 'white',
        padding: 10
    },
    emptyCard: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
    },
    eachCard: {
        padding: 10,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        elevation: 5,
        minHeight:70,
        backgroundColor:'white',
        marginBottom:10,
        width:'92%',
        margin:'auto',
        borderRadius:10
    },
    cardFirst:{
        display:'flex',
        flexDirection:'row',
        justifyContent:'space-between'
    },
    cardSecond:{
        display:'flex',
        flexDirection:'row',
        gap:20,
        marginTop:5
    },
    cardLabel:{
        fontSize:12,
        color:'#6e6e6eff'
    },
    ansLabel:{
        fontSize:14,
        color:'black'
    }
});