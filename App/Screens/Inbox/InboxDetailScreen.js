import {
  Image,
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React from "react";
import { Images } from "../../Resources/Images";
import Header from "../../Components/Header";
import { Colors } from "../../Resources/Colors";
import { ScaleSize } from "../../Resources/ScaleSize";
import { AppFonts } from "../../Resources/AppFonts";
import { TextFontSize } from "../../Resources/TextFontSize";

const InboxDetailScreen = ({ navigation, route }) => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ImageBackground
        source={Images.homescreen_bg}
        style={styles.headerContainer}
      >
        <Header title={"Inbox"} goBack={() => navigation.goBack()} />
      </ImageBackground>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.titleText}>Your Time Off is Approved by Mars!</Text>
        <View style={styles.userDetailsTab}>
          <Image style={styles.profilePicture} source={Images.avatar1} />
          <View style={styles.userDetailsTextContainer}>
            <Text style={styles.userNameText}>Mars Exhumble</Text>
            <Text style={styles.dateText}>21 May 2024</Text>
          </View>
        </View>
        <View style={styles.descriptionContainer}>
          <Text style={styles.descriptionText}>
            notes : Enjoy your time off
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default InboxDetailScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: Colors.white,
    padding: ScaleSize.spacing_medium,
  },
  headerContainer: {
    height: ScaleSize.spacing_extra_large * 1.3,
    width: "100%",
    resizeMode: "contain",
    padding: ScaleSize.spacing_medium,
    backgroundColor: Colors.black,
    position: "relative",
    alignItems: "center",
  },
  titleText: {
    marginTop: ScaleSize.spacing_small,
    color: Colors.black,
    fontFamily: AppFonts.semi_bold,
    fontSize: TextFontSize.small_text + 2,
  },
  userDetailsTab: {
    flexDirection: "row",
    marginVertical: ScaleSize.spacing_medium,
    justifyContent: "flex-start",
    alignItems: "center",
    width: "100%",
  },
  profilePicture: {
    height: ScaleSize.large_icon * 1.6,
    width: ScaleSize.large_icon * 1.6,
    resizeMode: "contain",
    marginRight: ScaleSize.spacing_medium,
  },
  userNameText: {
    color: Colors.black,
    marginBottom: ScaleSize.font_spacing * 2,
    fontFamily: AppFonts.medium,
    fontSize: TextFontSize.small_text,
  },
  dateText: {
    color: Colors.dark_gray,
    marginTop: ScaleSize.font_spacing * 2,
    fontFamily: AppFonts.regular,
    fontSize: TextFontSize.small_text - 1,
  },
  userDetailsTextContainer: {
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  descriptionText: {
    color: Colors.dark_gray,
    marginTop: ScaleSize.spacing_small,
    fontFamily: AppFonts.regular,
    fontSize: TextFontSize.small_text - 1,
  },
});
