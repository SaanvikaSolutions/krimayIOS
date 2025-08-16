import * as Device from 'expo-device';;
import io from "socket.io-client";
// export const API_URL = 'http://192.168.0.104:8080';
export const API_URL = 'https://krimaybackend-363085140246.asia-south1.run.app';

export const userAgent = `${Device.manufacturer} ${Device.modelName} (${Device.osName} ${Device.osVersion})`;

let newSocket;
export const getSocket =()=>{
    if(!newSocket){
        newSocket = io(API_URL);
    }
    return newSocket;
}

export const RZ_KEYID = 'rzp_live_7Km4v4b99xcn40';
export const RZ_SECRETE_KEY ='vNDGKogxlKG0GXPQfiYdSaYY';



// export const API_URL  = 'http://192.168.43.52:8080';
export const ReportIssues = ["Incorrect Options" ,"Incomplete Information", "Typographical Errors", "Outdated Content","Other"];