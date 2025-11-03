import { SafeAreaView, StyleSheet, View } from "react-native";
import React from "react";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import AllAbsenceScreen from "../Screens/Home/AbsenceManagement/AllAbsenceScreen";
import OnTimeAbsenceScreen from "../Screens/Home/AbsenceManagement/OnTimeAbsenceScreen";
import OverdueAbsenceScreen from "../Screens/Home/AbsenceManagement/OverdueAbsenceScreen";
import { Colors } from "../Resources/Colors";
import { TextFontSize } from "../Resources/TextFontSize";
import { AppFonts } from "../Resources/AppFonts";
import { Text } from "react-native-gesture-handler";
import { ScaleSize } from "../Resources/ScaleSize";
import Strings from "../Resources/Strings";

const Tab = createMaterialTopTabNavigator();

const MaterialTabNavigator = (navigationRef) => {
  return (
    <SafeAreaView removeClippedSubviews={false} style={{ flex: 1 }}>
      <Tab.Navigator
        removeClippedSubviews={false}
        screenOptions={{
          headerShown: false,
          tabBarLabelStyle: styles.tabBarLabelStyle,
          tabBarActiveTintColor: Colors.primary,
          tabBarInactiveTintColor: Colors.dark_gray,
          tabBarIndicatorStyle: styles.tabBarIndicatorStyle,
          tabBarItemStyle: styles.tabBarItemStyle,
          tabBarStyle: styles.tabBarStyle,
          swipeEnabled: true,
        }}
      >
        <Tab.Screen
          name="All"
          component={AllAbsenceScreen}
          options={{
            tabBarLabel: ({ focused }) => {
              return (
                <View
                  style={styles.labelContainer}
                  removeClippedSubviews={false}
                >
                  <Text style={styles.labelText}>{Strings.all}</Text>
                  {focused && (
                    <View style={styles.iconContainer}>
                      <Text style={styles.number}>12</Text>
                    </View>
                  )}
                </View>
              );
            },
          }}
        />
        <Tab.Screen
          name="On Time"
          component={OnTimeAbsenceScreen}
          options={{
            tabBarLabel: ({ focused }) => {
              return (
                <View
                  style={styles.labelContainer}
                  removeClippedSubviews={false}
                >
                  <Text style={styles.labelText}>{Strings.on_time}</Text>
                  {focused && (
                    <View style={styles.iconContainer}>
                      <Text style={styles.number}>555</Text>
                    </View>
                  )}
                </View>
              );
            },
          }}
        />
        <Tab.Screen
          name="Overdue"
          component={OverdueAbsenceScreen}
          options={{
            tabBarLabel: ({ focused }) => {
              return (
                <View
                  style={styles.labelContainer}
                  removeClippedSubviews={false}
                >
                  <Text style={styles.labelText}>{Strings.overdue}</Text>
                  {focused && (
                    <View style={styles.iconContainer}>
                      <Text style={styles.number}>100</Text>
                    </View>
                  )}
                </View>
              );
            },
          }}
        />
      </Tab.Navigator>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    backgroundColor: Colors.primary,
    paddingHorizontal: ScaleSize.spacing_small * 1.2,
    paddingVertical: ScaleSize.font_spacing,
    borderRadius: ScaleSize.small_border_radius,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: ScaleSize.font_spacing * 2,
  },
  number: {
    color: Colors.white,
  },
  labelContainer: {
    flex: 1,
    flexDirection: "row",
  },
  labelText: {
    fontSize: TextFontSize.small_text + 1,
    textAlign: "center",
    fontFamily: AppFonts.regular,
  },
  tabBarLabelStyle: {
    fontSize: TextFontSize.small_text + 1,
    textAlign: "center",
    fontFamily: AppFonts.regular,
  },
  tabBarIndicatorStyle: {
    backgroundColor: Colors.primary,
    height: ScaleSize.font_spacing,
  },
  tabBarItemStyle: {
    justifyContent: "space-between",
    alignItems: "center",
    alignSelf: "center",
    flexDirection: "row",
  },
  tabBarStyle: {
    justifyContent: "center",
    alignItems: "center",
    height: ScaleSize.spacing_large * 2,
    elevation: 0,
    width: "100%",
  },
});

export default MaterialTabNavigator;
