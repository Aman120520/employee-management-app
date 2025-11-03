import React from "react";
import SplashScreen from "../Screens/SplashScreen";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AuthenticationNavigator from "./AuthenticationNavigator";
import BottomTabNavigator from "./BottomTabNavigator";
import HomeScreen from "../Screens/Home/HomeScreen";
import PaySlipScreen from "../Screens/Home/PaySlipScreen";
import OfficeAnnouncementScreen from "../Screens/Home/OfficeAnnouncementScreen";
import HomeNavigator from "./HomeNavigator";
import InboxDetailScreen from "../Screens/Inbox/InboxDetailScreen";
import AbsenceManagementScreen from "../Screens/Home/AbsenceManagementScreen";
import MaterialTabNavigator from "./MaterialTabNavigator";
import TimeOffScreen from "../Screens/Home/TimeOffScreen";
import RequestTimeOffScreen from "../Screens/Home/RequestTimeOffScreen";

const Stack = createNativeStackNavigator();

const AppNavigator = (navigationRef) => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: "slide_from_bottom",
      }}
    >
      <Stack.Screen name="SplashScreen" component={SplashScreen} />
      <Stack.Screen
        name="AuthenticationNavigator"
        component={AuthenticationNavigator}
      />
      <Stack.Screen name="BottomTabNavigator" component={BottomTabNavigator} />
      <Stack.Screen
        name="MaterialTabNavigator"
        component={MaterialTabNavigator}
      />
      <Stack.Screen name="HomeNavigator" component={HomeNavigator} />
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen
        name="OfficeAnnouncementScreen"
        component={OfficeAnnouncementScreen}
      />
      <Stack.Screen name="PaySlipScreen" component={PaySlipScreen} />
      <Stack.Screen name="InboxDetailScreen" component={InboxDetailScreen} />
      <Stack.Screen
        name="AbsenceManagementScreen"
        component={AbsenceManagementScreen}
      />
      <Stack.Screen name="TimeOffScreen" component={TimeOffScreen} />
      <Stack.Screen
        name="RequestTimeOffScreen"
        component={RequestTimeOffScreen}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
