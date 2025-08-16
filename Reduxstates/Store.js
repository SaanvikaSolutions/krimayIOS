import { configureStore } from "@reduxjs/toolkit";
import Coursestate from './Courses/Coursestate';
import Subjectstate from './Subjects/Subjectstate';
import Userdata from './Userdata/Userdata';
import Cartdata from './Userdata/Cartdata';
import Userlearnings from './Userdata/Userlearnings';
import Userpersonaldetails from './Userdata/Userpersonaldetails';
import Wishlistdata from './Userdata/Wishlistdata';

import Userquestions from './Userquestions/Userquestions';
import Pricesstate from './Prices/Pricesstate';
import InternetState from './InternetState';


export const Store = configureStore({
    reducer:{
        userdata:Userdata,
        subjectstate:Subjectstate,
        userquestions: Userquestions,
        cartdata:Cartdata,
        userlearnings:Userlearnings,
        userpersonaldetails:Userpersonaldetails,
        wishlistdata:Wishlistdata,
        coursestate: Coursestate,
        pricesstate:Pricesstate,
        internetstate:InternetState
    }
});