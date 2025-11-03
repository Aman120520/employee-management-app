import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../Screens/Home/HomeScreen";
import PaySlipScreen from "../Screens/Home/PaySlipScreen";
import DocumentsScreen from "../Screens/Home/DocumentsScreen";
import WebViewScreen from "../Screens/Home/WebViewScreen";

const Stack = createNativeStackNavigator();

const HomeNavigator = (navigationRef) => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen name="PaySlipScreen" component={PaySlipScreen} />
      <Stack.Screen name="DocumentsScreen" component={DocumentsScreen} />
      <Stack.Screen name="WebViewScreen" component={WebViewScreen} />
    </Stack.Navigator>
  );
};

export default HomeNavigator;
