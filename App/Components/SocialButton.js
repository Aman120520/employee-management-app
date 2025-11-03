import {
  StyleSheet,
  Text,
  TouchableOpacity,
  Platform,
  View,
  Image,
} from "react-native";
import React from "react";
import Strings from "../Resources/Strings";
import { Images } from "../Resources/Images";
import { ScaleSize } from "../Resources/ScaleSize";
import { Colors } from "../Resources/Colors";
import { AppFonts } from "../Resources/AppFonts";
import { TextFontSize } from "../Resources/TextFontSize";

const SocialButton = ({ onGoogleSignInPress, onAppleSignInPress }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.socialBtn} onPress={onGoogleSignInPress}>
        <Image style={styles.socialMediaIcon} source={Images.google_icon} />
        <Text style={styles.connectText}>{Strings.google}</Text>
      </TouchableOpacity>

      {Platform.OS === "ios" && (
        <TouchableOpacity style={styles.socialBtn} onPress={onAppleSignInPress}>
          <Image style={styles.socialMediaIcon} source={Images.apple_icon} />
          <Text style={styles.connectText}>{Strings.apple}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default SocialButton;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  socialBtn: {
    width: "100%",
    margin: ScaleSize.spacing_small,
    alignSelf: "center",
    flexDirection: "row",
    padding: ScaleSize.spacing_semi_medium,
    borderRadius: ScaleSize.smallest_border_radius - 3,
    borderWidth: 1,
    borderColor: Colors.disable_button,
    justifyContent: "center",
    alignItems: "center",
  },
  socialMediaIcon: {
    height: ScaleSize.large_icon,
    width: ScaleSize.large_icon,
    resizeMode: "contain",
    marginRight: ScaleSize.spacing_small + 4,
  },
  connectText: {
    fontFamily: AppFonts.medium,
    color: Colors.black,
    fontSize: TextFontSize.small_text,
  },
});
