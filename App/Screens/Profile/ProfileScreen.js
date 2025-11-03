import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { ScaleSize } from "../../Resources/ScaleSize";
import { AppFonts } from "../../Resources/AppFonts";
import { Colors } from "../../Resources/Colors";
import { TextFontSize } from "../../Resources/TextFontSize";
import Utils from "../../Helpers/Utils";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LogOut } from "../../Actions/AuthenticationAction";
import { useDispatch } from "react-redux";

const ProfileScreen = ({ navigation, route }) => {
  const dispatch = useDispatch();
  async function doLogout() {
    if (await Utils.isNetworkConnected()) {
      var id = await AsyncStorage.getItem("@id");
      var body = {
        user_id: id,
      };
      dispatch(
        LogOut(body, async (data, isSuccess) => {
          if (isSuccess) {
            await AsyncStorage.clear();
            navigation.reset({
              index: 0,
              routes: [{ name: "AuthenticationNavigator" }],
            });
          } else {
            alert("Something Went Wrong");
          }
        })
      );
    }
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: ScaleSize.spacing_large,
      }}
    >
      <Text
        style={{
          color: Colors.light_gray,
          alignSelf: "center",
          textAlign: "center",
          fontFamily: AppFonts.medium,
          fontSize: TextFontSize.medium_text,
        }}
      >
        Profile Screen
      </Text>
      <TouchableOpacity style={styles.PrimaryBtn} onPress={doLogout}>
        <Text style={styles.PrimaryBtnText}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  PrimaryBtn: {
    height: ScaleSize.spacing_large * 1.7,
    // flex: 1,
    backgroundColor: Colors.primary,
    width: "100%",
    margin: ScaleSize.spacing_semi_medium,
    alignSelf: "center",
    borderRadius: ScaleSize.smallest_border_radius - 3,
    justifyContent: "center",
    alignItems: "center",
  },
  PrimaryBtnText: {
    fontFamily: AppFonts.medium,
    color: Colors.white,
    fontSize: TextFontSize.small_text,
  },
});
