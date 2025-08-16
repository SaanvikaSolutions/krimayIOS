// import React, { useEffect } from 'react';
import 'react-native-get-random-values';
import {Platform, SafeAreaView, StatusBar, Text, View } from 'react-native';
import { Reduxprovider } from './Reduxstates/Reduxprovider';
import Navigation from './Components/Navigation/Navigation';
import ClientWrapper from './Components/Common/ClientWrapper';
// import NetInfo from '@react-native-community/netinfo';
import * as SplashScreen from 'expo-splash-screen';
import { useCallback, useEffect, useState } from 'react';

// Prevent auto-hiding of the splash screen
SplashScreen.preventAutoHideAsync();



export default function App() {
  const [appReady, setAppReady] = useState(false);

  useEffect(()=>{
    const prepareApp = async () => {
      await new Promise(resolve => setTimeout(resolve, 2000)); // 3 seconds delay
      setAppReady(true);
    };

    prepareApp();
  },[]);

  const onLayoutRootView = useCallback(async () => {
    if (appReady) {
      await SplashScreen.hideAsync();
    }
  }, [appReady]);

  if (!appReady) return null;

  return (
    <SafeAreaView style={{flex:1}} onLayout={onLayoutRootView}>
      <StatusBar barStyle={Platform.OS==='ios'?'dark-content':'light-content'} backgroundColor='#2148c0'/>
      <Reduxprovider>
        <ClientWrapper/>
        <Navigation/>
      </Reduxprovider>
    </SafeAreaView>
  );
}

