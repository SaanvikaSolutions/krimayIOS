import { StyleSheet } from "react-native";

export const Styles = StyleSheet.create({
    homeHeaderCon:{
        padding:10
    },
    homeHeaderText:{
        fontSize:16,
        textTransform:'capitalize',
    },
    innerImage:{
        width:'100%',
        height:'100%',
        resizeMode:'contain'
    },
    MylearningsShadow:{
        shadowColor: "#000000",
        shadowOffset: {
        width: 0,
        height: 1,
        },
        shadowOpacity:  0.16,
        shadowRadius: 1.51,
        elevation: 2
    }
});