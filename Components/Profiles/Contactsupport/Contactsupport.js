import React from "react";
import { Image, ScrollView, Text, View } from "react-native";
import { contactStyles } from "./Contactsupport.styles";

function Contactsupport(){
    return(
        <>
            <ScrollView style={contactStyles.container}>
                <Image source={require('../../../Images/profiles/contactsupport.png')} style={{width:170,height:170,resizeMode:'contain',margin:'auto'}}/>
                <View style={contactStyles.eachView}>
                    <Text style={contactStyles.textOne}>Email Support</Text>
                    <Text style={contactStyles.textTwo}>Email Us  and we will get back to you within 24hr.</Text>
                    <Text style={contactStyles.textThree}>krimaylearning@gmail.com</Text>
                </View>
                <View style={contactStyles.eachView}>
                    <Text style={contactStyles.textOne}>Call Us</Text>
                    <Text style={contactStyles.textTwo}>Mon-Fri, 9:00 AM-5:00 PM</Text>
                    <Text style={contactStyles.textThree}>+91-8956237456</Text>
                </View>

                <View style={contactStyles.repoCon}>
                    <Text style={contactStyles.repoHead}>To report an issue via email:</Text>
                    <View style={{display:'flex',flexDirection:'column',gap:5,marginTop:10,flex:1}}>
                        <View style={contactStyles.listView}>
                            <Text>-</Text>
                            <Text style={{flex:1}}>Use a clear subject line (e.g., "Login Issue – Unable to Access Account").</Text>
                        </View>

                        <View style={contactStyles.listView}>
                            <Text>-</Text>
                            <Text style={{flex:1}}>Describe the problem in detail, including any error messages.</Text>
                        </View>

                        <View style={contactStyles.listView}>
                            <Text>-</Text>
                            <Text style={{flex:1}}>Attach relevant screenshots or proof (if applicable).</Text>
                        </View>

                        <View style={contactStyles.listView}>
                            <Text>-</Text>
                            <Text style={{flex:1}}>Include your registered email, username, and contact details.</Text>
                        </View>

                        <View style={contactStyles.listView}>
                            <Text>-</Text>
                            <Text style={{flex:1}}>Send the email to <Text style={contactStyles.textThree}>[krimaylearning@gmail.com]</Text> and wait for a response.</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </>
    );
}

export default Contactsupport;