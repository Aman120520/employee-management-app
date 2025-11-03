import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import { ScaleSize } from "../../Resources/ScaleSize";
import { Images } from "../../Resources/Images";
import Strings from "../../Resources/Strings";
import { Colors } from "../../Resources/Colors";
import { AppFonts } from "../../Resources/AppFonts";
import { TextFontSize } from "../../Resources/TextFontSize";
import PrimaryButton from "../../Components/PrimaryButton";

const PasswordUpdatedScreen = ({ navigation, route }) => {
  const handleNavigation = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: "LoginScreen" }],
    });
  };

  const [timerCount, setTimer] = useState(6);

  useEffect(() => {
    let interval = setInterval(() => {
      setTimer((lastTimerCount) => {
        if (lastTimerCount === 1) {
          handleNavigation();
        } else {
          lastTimerCount <= 1 && clearInterval(interval);
          return lastTimerCount - 1;
        }
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <SafeAreaView style={{ backgroundColor: Colors.white, flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <View>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Image source={Images.back_icon} style={styles.backIcon} />
          </TouchableOpacity>
          <Image source={Images.check_icon} style={styles.checkIcon} />
          <Text style={styles.confirmationText}>
            {Strings.password_updated}
          </Text>
          <Text style={styles.confirmationDescriptionText}>
            {Strings.passeword_update_description}
          </Text>
        </View>
        <View>
          <PrimaryButton
            string={Strings.back_to_signin}
            onPress={handleNavigation}
          />
          <Text style={styles.footerText}>
            {Strings.redirect_to_signin}{" "}
            <Text style={{ color: Colors.primary }}>{timerCount}</Text>{" "}
            {Strings.second}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PasswordUpdatedScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: ScaleSize.spacing_large,
    backgroundColor: Colors.white,
    justifyContent: "space-between",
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
  checkIcon: {
    height: ScaleSize.large_image * 1.5,
    width: ScaleSize.large_image * 1.5,
    resizeMode: "contain",
    alignSelf: "center",
  },
  confirmationText: {
    textAlign: "center",
    marginTop: ScaleSize.spacing_large,
    marginVertical: ScaleSize.spacing_small,
    fontFamily: AppFonts.bold,
    color: Colors.black,
    fontSize: TextFontSize.large_text,
  },
  confirmationDescriptionText: {
    textAlign: "center",
    fontFamily: AppFonts.regular,
    fontSize: TextFontSize.small_text,
    color: Colors.dark_gray,
    top: ScaleSize.spacing_small,
  },
  footerText: {
    textAlign: "center",
    fontFamily: AppFonts.regular,
    fontSize: TextFontSize.small_text,
    color: "#616161",
  },
});
