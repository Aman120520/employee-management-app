import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import InboxScreen from "../Screens/Inbox/InboxScreen";
import InboxDetailScreen from "../Screens/Inbox/InboxDetailScreen";

const Stack = createNativeStackNavigator();

const InboxNavigator = (navigationRef) => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="InboxScreen" component={InboxScreen} />
      <Stack.Screen name="InboxDetailScreen" component={InboxDetailScreen} />
    </Stack.Navigator>
  );
};

export default InboxNavigator;
