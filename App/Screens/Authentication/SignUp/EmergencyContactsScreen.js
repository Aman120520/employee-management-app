import {
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { ScaleSize } from "../../../Resources/ScaleSize";
import { Colors } from "../../../Resources/Colors";
import { Images } from "../../../Resources/Images";
import Strings from "../../../Resources/Strings";
import { TextFontSize } from "../../../Resources/TextFontSize";
import { AppFonts } from "../../../Resources/AppFonts";
import SignUpFields from "../../../Components/SignUp/SignUpFields";

const EmergencyContactsScreen = ({ navigation, route }) => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
        >
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Image source={Images.back_icon} style={styles.backIcon} />
          </TouchableOpacity>
          <Text style={styles.headerText}>{Strings.emergency_contacts}</Text>

          <SignUpFields navigation={navigation} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default EmergencyContactsScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: ScaleSize.spacing_large,
    paddingTop: ScaleSize.spacing_large,
    paddingBottom: ScaleSize.spacing_semi_medium,
    backgroundColor: Colors.white,
  },
  backBtn: {
    paddingBottom: ScaleSize.spacing_large * 1.3,
    paddingRight: ScaleSize.spacing_large,
    justifyContent: "center",
    alignItems: "flex-start",
    alignSelf: "flex-start",
  },
  backIcon: {
    height: ScaleSize.large_icon * 1,
    width: ScaleSize.large_icon * 1,
    resizeMode: "contain",
    alignSelf: "flex-start",
  },
  headerText: {
    fontSize: TextFontSize.large_text + 1,
    color: Colors.black,
    letterSpacing: -0.1,
    fontFamily: AppFonts.bold,
  },
});
