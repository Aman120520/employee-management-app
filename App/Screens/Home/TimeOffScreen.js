import {
  FlatList,
  Image,
  ImageBackground,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useRef, useState } from "react";
import { Images } from "../../Resources/Images";
import Header from "../../Components/Header";
import { Colors } from "../../Resources/Colors";
import { ScaleSize } from "../../Resources/ScaleSize";
import { AppFonts } from "../../Resources/AppFonts";
import { TextFontSize } from "../../Resources/TextFontSize";
import PrimaryButton from "../../Components/PrimaryButton";
import Strings from "../../Resources/Strings";
import RequestTimeOffCalendar from "../../Components/RequestTimeOff/RequestTimeOffCalendar";

const TimeOffScreen = ({ navigation, route }) => {
  const dateRef = useRef(null);
  const [date, setDate] = useState();
  const data = [
    {
      key: 1,
      date: "18 - 22 May 2024",
      type: "Annual Leave",
      status: "Pending",
    },
    {
      key: 1,
      date: "18 - 22 May 2024",
      type: "Annual Leave",
      status: "Pending",
    },
    {
      key: 1,
      date: "18 - 22 May 2024",
      type: "Annual Leave",
      status: "Pending",
    },
    {
      key: 1,
      date: "18 - 22 May 2024",
      type: "Annual Leave",
      status: "Pending",
    },
    {
      key: 1,
      date: "18 - 22 May 2024",
      type: "Annual Leave",
      status: "Pending",
    },
    {
      key: 1,
      date: "18 - 22 May 2024",
      type: "Annual Leave",
      status: "Pending",
    },
    {
      key: 1,
      date: "18 - 22 May 2024",
      type: "Annual Leave",
      status: "Pending",
    },
    {
      key: 1,
      date: "18 - 22 May 2024",
      type: "Annual Leave",
      status: "Pending",
    },
  ];

  const renderItem = ({ item, index }) => {
    return (
      <TouchableOpacity style={styles.itemTabContainer}>
        <View style={styles.itemTextContainer}>
          <View style={styles.statusContainer}>
            <View style={styles.statusBatch} />
            <Text style={styles.statusText}>{item.status}</Text>
          </View>
          <Text style={styles.dateText}>{item.date}</Text>
          <Text style={styles.leaveTypeText}>{item.type}</Text>
        </View>
        <TouchableOpacity style={styles.arrowbutton}>
          <Image style={styles.arrowIcon} source={Images.enter_arrow_icon} />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <ImageBackground
        source={Images.homescreen_bg}
        style={styles.headerContainer}
      >
        <Header title={Strings.time_off} goBack={() => navigation.goBack()} />
      </ImageBackground>
      <View style={styles.calendarContainer}>
        <RequestTimeOffCalendar
          value={date}
          mode="datetime"
          isFilter={true}
          placeholder={Strings.date}
          ref={dateRef}
          source={Images.date_icon}
          onFilterPress={() => console.log("Pressed")}
          // minimumDate={
          //   timeZone
          //     ? new Date(
          //         moment()
          //           .tz(timeZone)
          //           .format("YYYY-MM-DDTHH:mm:ss")
          //       )
          //     : new Date()
          // }
          placeholderText={"Date"}
          isMultiple={true}
          // timeZone={timeZone}
          disabled={false}
          // error={dateError}
          onConfirm={(value) => {
            setDate(value);
          }}
          onCancel={() => setDate("")}
        />
      </View>
      <View style={styles.flatListContainer}>
        {data.length === 0 ? (
          <View style={styles.emptyDataContainer}>
            <Image
              style={styles.emptyDataImg}
              source={Images.empty_folder_icon}
            />
            <Text style={styles.emptyNoteText}>
              {Strings.theres_no_time_off_yet}
            </Text>
          </View>
        ) : (
          <FlatList
            contentContainerStyle={styles.flatList}
            showsVerticalScrollIndicator={false}
            data={data}
            removeClippedSubviews={false}
            renderItem={renderItem}
            keyExtractor={(item, index) => index}
          />
        )}
      </View>
      <View style={styles.requestBtnContainer}>
        <PrimaryButton
          string={Strings.request_time_off}
          onPress={() => navigation.navigate("RequestTimeOffScreen")}
        />
      </View>
    </SafeAreaView>
  );
};

export default TimeOffScreen;

const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    paddingBottom: ScaleSize.spacing_semi_medium - 5,
    backgroundColor: Colors.white,
  },
  calendarContainer: {
    paddingHorizontal: ScaleSize.spacing_medium,
    height: ScaleSize.spacing_large * 3.5,
    marginTop: -ScaleSize.spacing_small,
  },
  flatList: {
    flexGrow: 1,
    backgroundColor: Colors.white,
  },
  requestBtnContainer: {
    backgroundColor: Colors.white,
    paddingHorizontal: ScaleSize.spacing_medium,
    height: ScaleSize.spacing_extra_large * 1.2,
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
  itemTabContainer: {
    justifyContent: "flex-start",
    alignItems: "center",
    width: "100%",
    flexDirection: "row",
    marginBottom: ScaleSize.spacing_medium,
    paddingRight: ScaleSize.spacing_small,
  },
  itemTextContainer: {
    justifyContent: "center",
    alignItems: "flex-start",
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
  },
  flatListContainer: {
    paddingHorizontal: ScaleSize.spacing_medium,
    paddingTop: ScaleSize.spacing_medium,
    flex: 1,
    backgroundColor: "white",
  },
  statusContainer: {
    flexDirection: "row",
    backgroundColor: Colors.low_opacity_yellow,
    paddingHorizontal: ScaleSize.spacing_small,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: ScaleSize.spacing_very_small,
    borderRadius: ScaleSize.smallest_border_radius - 5,
  },
  statusBatch: {
    height: ScaleSize.spacing_small,
    width: ScaleSize.spacing_small,
    marginRight: ScaleSize.spacing_small,
    borderRadius: 100,
    backgroundColor: "yellow",
  },
  statusText: {
    color: Colors.dark_gray,
    fontFamily: AppFonts.regular,
    fontSize: TextFontSize.very_small_text - 2,
  },
  dateText: {
    fontFamily: AppFonts.regular,
    color: Colors.black,
    fontSize: TextFontSize.small_text - 1,
    marginVertical: ScaleSize.font_spacing * 2,
  },
  leaveTypeText: {
    color: Colors.light_gray,
    fontFamily: AppFonts.regular,
    fontSize: TextFontSize.very_small_text,
  },
  emptyDataContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyDataImg: {
    marginBottom: ScaleSize.spacing_medium,
    height: ScaleSize.medium_image,
    width: ScaleSize.medium_image,
    resizeMode: "contain",
  },
  emptyNoteText: {
    textAlign: "center",
    fontFamily: AppFonts.regular,
    fontSize: TextFontSize.small_text + 2,
    marginBottom: ScaleSize.spacing_large,
    color: Colors.dark_gray,
  },
});
