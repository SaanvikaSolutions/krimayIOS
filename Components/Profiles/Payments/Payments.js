import React, { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { PaymentStyles } from "./Payments.styles";
import { useSelector } from "react-redux";
import userDetails from "../../Customhooks/userDetails";
import { API_URL } from "../../../Data/Data";

function Payments() {
    userDetails();
    const [paymentsData, setPaymentsData] = useState([]);
    const personalDetails = useSelector(state => state.userpersonaldetails.details);

    const CardItems = ({ item }) => (
        <View style={PaymentStyles.eachCard}>
            <View style={PaymentStyles.cardFirst}>
                <View>
                    <Text style={PaymentStyles.cardLabel}>Billing Date</Text>
                    <Text style={PaymentStyles.ansLabel}>{item.Date?String(item.Date.split('T')[0]):''}</Text>
                </View>
                <View>
                    <Text style={PaymentStyles.cardLabel}>Total Subjects</Text>
                    <Text style={PaymentStyles.ansLabel}>{String(item.subjects?.length)}</Text>
                </View>
                <View>
                    <Text style={PaymentStyles.cardLabel}>Amount Paid</Text>
                    <Text style={PaymentStyles.ansLabel}>₹{String(item.amount)}</Text>
                </View>
            </View>
            <View style={PaymentStyles.cardSecond}>
            <View>
                <Text style={PaymentStyles.cardLabel}>Payment Status</Text>
                <Text style={PaymentStyles.ansLabel}>Success</Text>
            </View>
            {/* <View>
                <Text style={PaymentStyles.cardLabel}>Payment Type</Text>
                <Text style={PaymentStyles.ansLabel}>-</Text>
            </View> */}
            </View>
        </View>
    );

    

    useEffect(() => {

        //add real time updates for this one
        const handlePayments = async () => { 
            try {
                const response = await fetch(`${API_URL}/payments/getpaymenthistory/${personalDetails.uid}`, {
                    method: 'GET',
                });
                const resData = await response.json();
                // console.log('payment response data: ',resData);
                if (resData.success && resData.paymentData.length>0) {
                    setPaymentsData(prev => ([...resData.paymentData]))
                } else {
                    console.log(resData.message);
                }
            } catch (err) {
                console.log(err.message);
            }
        }
        handlePayments();
    }, [personalDetails.uid]);


    return (
        <>
            <View style={PaymentStyles.paymentsCon}>
                {
                    paymentsData.length>0 ?
                        <FlatList
                            contentContainerStyle={{paddingTop:10}}
                            data={paymentsData}
                            renderItem={({item}) => <CardItems item={item} />}
                            keyExtractor={(item, idx) => idx + 1}
                        />
                        :
                        <View style={PaymentStyles.emptyCard}>
                            <Text>Still You Didn't buy any subject.</Text>
                        </View>
                }
            </View>
        </>
    );
}

export default Payments;