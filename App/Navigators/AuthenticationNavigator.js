import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import OnBoardingScreen from "../Screens/Authentication/OnBoardingScreen";
import LoginScreen from "../Screens/Authentication/LoginScreen";
import EmailVerificationScreen from "../Screens/Authentication/EmailVerificationScreen";
import ForgotPasswordScreen from "../Screens/Authentication/ForgotPasswordScreen";
import CreatePasswordScreen from "../Screens/Authentication/CreatePasswordScreen";
import PasswordUpdatedScreen from "../Screens/Authentication/PasswordUpdatedScreen";
import PersonalInformationScreen from "../Screens/Authentication/SignUp/PersonalInformationScreen";
import EmergencyContactsScreen from "../Screens/Authentication/SignUp/EmergencyContactsScreen";
import DocumentsScreen from "../Screens/Authentication/SignUp/DocumentsScreen";
import BottomTabNavigator from "./BottomTabNavigator";

const Stack = createNativeStackNavigator();

const AuthenticationNavigator = (navigationRef) => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      {/* <Stack.Screen name="OnBoardingScreen" component={OnBoardingScreen} />
      <Stack.Screen name="LoginScreen" component={LoginScreen} />
      <Stack.Screen
        name="PersonalInformationScreen"
        component={PersonalInformationScreen}
      />
      <Stack.Screen
        name="EmergencyContactsScreen"
        component={EmergencyContactsScreen}
      /> */}
      <Stack.Screen name="DocumentsScreen" component={DocumentsScreen} />
      <Stack.Screen
        name="ForgotPasswordScreen"
        component={ForgotPasswordScreen}
      />
      <Stack.Screen
        name="EmailVerificationScreen"
        component={EmailVerificationScreen}
      />
      <Stack.Screen
        name="CreatePasswordScreen"
        component={CreatePasswordScreen}
      />
      <Stack.Screen
        name="PasswordUpdatedScreen"
        component={PasswordUpdatedScreen}
      />
      <Stack.Screen name="BottomTabNavigator" component={BottomTabNavigator} />
    </Stack.Navigator>
  );
};

export default AuthenticationNavigator;
