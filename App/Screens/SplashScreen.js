import { Image, StatusBar, StyleSheet, View } from "react-native";
import React, { useEffect } from "react";
import { Colors } from "../Resources";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Utils from "../Helpers/Utils";
import { Images } from "../Resources/Images";
import { useDispatch } from "react-redux";
import { ScaleSize } from "../Resources/ScaleSize";
import { userDetails } from "../Actions/AuthenticationAction";

const SplashScreen = ({ navigation, route }) => {
  const dispatch = useDispatch();

  ///////// UseEffect ///////////
  useEffect(() => {
    setTimeout(() => {
      getUser();
    }, 3000);
  });

  const handleTabNavigation = async () => {
    try {
      const UserId = await AsyncStorage.getItem("@id");
      var body = {
        user_id: UserId,
      };
      if (await Utils.isNetworkConnected()) {
        dispatch(
          userDetails(body, async (data, isSuccess) => {
            if (isSuccess === true) {
              navigation.replace("BottomTabNavigator");
            } else {
              navigation.replace("AuthenticationNavigator");
            }
          })
        );
      } else {
        navigation.replace("BottomTabNavigator");
      }
    } catch {}
  };

  const getUser = async () => {
    try {
      const UserId = await AsyncStorage.getItem("@id");
      if (UserId === null) {
        navigation.replace("AuthenticationNavigator");
      } else if (UserId !== null && !Utils.isNetworkConnected()) {
        navigation.replace("BottomTabNavigator");
      } else {
        handleTabNavigation();
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <View style={[styles.container]}>
      <StatusBar backgroundColor={Colors.white} barStyle={"light-content"} />
      <Image source={Images.splash_screen_logo} style={styles.splashLogo} />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    justifyContent: "center",
    alignItems: "center",
    padding: ScaleSize.spacing_large,
  },
  splashLogo: {
    width: "100%",
    resizeMode: "contain",
  },
});
