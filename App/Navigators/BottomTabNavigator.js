import {
  StyleSheet,
  Image,
  Dimensions,
  StatusBar,
  Platform,
} from "react-native";
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Colors } from "../Resources/Colors";
import { ScaleSize } from "../Resources/ScaleSize";
import { AppFonts } from "../Resources/AppFonts";
import { TextFontSize } from "../Resources/TextFontSize";
import { Images } from "../Resources/Images";
import HomeNavigator from "./HomeNavigator";
import ProfileScreen from "../Screens/Profile/ProfileScreen";
import InboxScreen from "../Screens/Inbox/InboxScreen";
import EmployeeScreen from "../Screens/Employee/EmployeeScreen";

const { width } = Dimensions.get("window");
const Tab = createBottomTabNavigator();

const BottomTabNavigator = ({ navigation, route }) => {
  return (
    <>
      <StatusBar backgroundColor={Colors.white} barStyle={"dark-content"} />
      <Tab.Navigator
        screenOptions={{
          animation: "shift",
          headerShown: false,
          tabBarHideOnKeyboard: true,
          tabBarStyle: {
            backgroundColor: Colors.white,
            width,
            height:
              Platform.OS === "ios"
                ? ScaleSize.spacing_very_large * 2.1
                : ScaleSize.tab_height,
            justifyContent: "center",
            alignItems: "center",
            borderTopWidth: 1,
          },
        }}
      >
        <Tab.Screen
          options={{
            tabBarActiveTintColor: Colors.primary,
            tabBarInactiveTintColor: Colors.dark_gray,
            tabBarShowLabel: true,
            tabBarLabelStyle: {
              textAlignVertical: "center",
              fontFamily: AppFonts.medium,
              fontSize: TextFontSize.tabLabelText,
              marginTop: ScaleSize.spacing_small * 2,
            },
            tabBarIcon: ({ focused, color, size }) => (
              <>
                <Image
                  source={focused ? Images.activeHome : Images.inActiveHome}
                  style={[
                    styles.tabIcon,
                    {
                      tintColor: focused ? Colors.primary : Colors.dark_gray,
                    },
                  ]}
                />
              </>
            ),
          }}
          name={"Home"}
          component={HomeNavigator}
        />
        <Tab.Screen
          options={{
            tabBarActiveTintColor: Colors.primary,
            tabBarInactiveTintColor: Colors.dark_gray,
            tabBarShowLabel: true,
            tabBarLabelStyle: {
              textAlignVertical: "center",
              fontFamily: AppFonts.medium,
              fontSize: TextFontSize.tabLabelText,
              marginTop: ScaleSize.spacing_small * 2,
            },
            tabBarIcon: ({ focused, color, size }) => (
              <>
                <Image
                  source={
                    focused ? Images.activeEmployee : Images.inActiveEmployee
                  }
                  style={[
                    styles.tabIcon,
                    { tintColor: focused ? Colors.primary : Colors.dark_gray },
                  ]}
                />
              </>
            ),
          }}
          name={"Employee"}
          component={EmployeeScreen}
        />
        <Tab.Screen
          options={{
            tabBarActiveTintColor: Colors.primary,
            tabBarInactiveTintColor: Colors.dark_gray,
            tabBarShowLabel: true,
            tabBarLabelStyle: {
              textAlignVertical: "center",
              fontFamily: AppFonts.medium,
              fontSize: TextFontSize.tabLabelText,
              marginTop: ScaleSize.spacing_small * 2,
            },
            tabBarIcon: ({ focused, color, size }) => (
              <>
                <Image
                  source={focused ? Images.activeInbox : Images.inActiveInbox}
                  style={[
                    styles.tabIcon,
                    { tintColor: focused ? Colors.primary : Colors.dark_gray },
                  ]}
                />
              </>
            ),
          }}
          name={"Inbox"}
          component={InboxScreen}
        />
        <Tab.Screen
          options={{
            tabBarActiveTintColor: Colors.primary,
            tabBarInactiveTintColor: Colors.dark_gray,
            tabBarShowLabel: true,
            tabBarLabelStyle: {
              textAlignVertical: "center",
              fontFamily: AppFonts.medium,
              fontSize: TextFontSize.tabLabelText,
              marginTop: ScaleSize.spacing_small * 2,
            },
            tabBarIcon: ({ focused, color, size }) => (
              <>
                <Image
                  source={
                    focused ? Images.activeProfile : Images.inActiveProfile
                  }
                  style={[
                    styles.tabIcon,
                    { tintColor: focused ? Colors.primary : Colors.dark_gray },
                  ]}
                />
              </>
            ),
          }}
          name={"Profile"}
          component={ProfileScreen}
        />
      </Tab.Navigator>
    </>
  );
};

export default BottomTabNavigator;

const styles = StyleSheet.create({
  tabIcon: {
    height: ScaleSize.tab_icon,
    width: ScaleSize.tab_icon,
    marginTop: ScaleSize.spacing_large,
    resizeMode: "contain",
  },
});
