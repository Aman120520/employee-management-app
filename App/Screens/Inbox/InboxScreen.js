import {
  FlatList,
  Image,
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import { AppFonts } from "../../Resources/AppFonts";
import { TextFontSize } from "../../Resources/TextFontSize";
import { Colors } from "../../Resources/Colors";
import { Images } from "../../Resources/Images";
import Header from "../../Components/Header";
import { ScaleSize } from "../../Resources/ScaleSize";

const InboxScreen = ({ navigation, route }) => {
  const data = [
    {
      key: 1,
      profile: Images.avatar1,
      title: "Your Time Off is Approved by Mars",
      descripiton: "notes: Enjoy your time off",
    },
    {
      key: 2,
      profile: Images.avatar2,
      title: "Your reimbursement Approved",
      descripiton:
        "Reimbursement will paid along with reimbursement will paid along with reimbursement will paid along with",
    },
    {
      key: 3,
      profile: Images.avatar2,
      title: "Information for work from home",
      descripiton:
        "During winter season, we recomend to During winter season, we recomend to During winter season, we recomend to",
    },
  ];

  const renderItem = ({ item, index }) => {
    return (
      <TouchableOpacity
        style={styles.itemEmployeeTab}
        onPress={() => navigation.navigate("InboxDetailScreen")}
      >
        <View style={{ flexDirection: "row" }}>
          <Image source={item.profile} style={styles.itemEmployeeDp} />
          <View style={styles.itemEmployeeTextContainer}>
            <Text style={styles.itemEmployeeName} numberOfLines={1}>
              {item.title}
            </Text>
            <Text style={styles.itemEmployeeRole} numberOfLines={1}>
              {item.descripiton}
            </Text>
          </View>
        </View>
        <TouchableOpacity
          style={styles.arrowbutton}
          onPress={() => navigation.navigate("InboxDetailScreen")}
        >
          <Image source={Images.enter_arrow_icon} style={styles.arrowIcon} />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ImageBackground
        source={Images.homescreen_bg}
        style={styles.headerContainer}
      >
        <Header title={"Inbox"} goBack={() => navigation.goBack()} />
      </ImageBackground>
      <ScrollView
        style={styles.container}
        removeClippedSubviews={false}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity style={styles.markAllbtn}>
          <Text style={styles.markAllbtnText}>Mark All Read</Text>
        </TouchableOpacity>
        <FlatList
          contentContainerStyle={styles.flatList}
          showsVerticalScrollIndicator={false}
          data={data}
          removeClippedSubviews={false}
          renderItem={renderItem}
          keyExtractor={(item, index) => index}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default InboxScreen;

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
  markAllbtn: {
    justifyContent: "center",
    alignItems: "center",
    paddingLeft: ScaleSize.spacing_large,
    height: ScaleSize.spacing_large * 1.2,
    alignSelf: "flex-end",
  },
  markAllbtnText: {
    color: Colors.primary,
    fontSize: TextFontSize.small_text - 2,
    fontFamily: AppFonts.medium,
  },
  flatList: {
    flex: 1,
    backgroundColor: Colors.white,
    width: "100%",
  },
  itemEmployeeTab: {
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center",
    alignSelf: "flex-start",
    flexDirection: "row",
    marginVertical: ScaleSize.spacing_very_small + 3,
  },
  itemEmployeeDp: {
    height: ScaleSize.large_icon * 2,
    width: ScaleSize.large_icon * 2,
    resizeMode: "contain",
    borderRadius: 100,
    backgroundColor: Colors.light_gray,
    marginRight: ScaleSize.spacing_semi_medium,
  },
  itemEmployeeTextContainer: {
    width: "76%",
    justifyContent: "center",
    alignItems: "flex-start",
  },
  itemEmployeeName: {
    color: Colors.black,
    width: "100%",
    fontFamily: AppFonts.medium,
    fontSize: TextFontSize.small_text,
  },
  itemEmployeeRole: {
    color: Colors.dark_gray,
    width: "100%",
    fontFamily: AppFonts.regular,
    fontSize: TextFontSize.small_text - 2,
  },
  arrowbutton: {
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    right: 0,
  },
  arrowIcon: {
    height: ScaleSize.small_icon * 1.4,
    width: ScaleSize.small_icon * 1.4,
    resizeMode: "contain",
    alignSelf: "flex-end",
  },
});
