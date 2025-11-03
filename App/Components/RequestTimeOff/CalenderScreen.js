import React from "react";
import { StyleSheet, Image, Text, View, TouchableOpacity } from "react-native";
import {
  Colors,
  ScaleSize,
  TextFontSize,
  Images,
  AppFonts,
} from "../../Resources";
import moment from "moment";
import { Calendar } from "react-native-calendars";
import { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";

const CustomDay = ({ date, state, onPress }) => {
  const isSunday = new Date(date.dateString).getDay() === 0;
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        margin: -5,
        paddingHorizontal: ScaleSize.spacing_small,
        borderRadius: 100,
      }}
    >
      <Text
        style={{
          color: isSunday ? "red" : "black",
          fontSize: TextFontSize.small_text - 3,
          fontFamily: AppFonts.poppins_bold,
        }}
      >
        {date.day}
      </Text>
    </TouchableOpacity>
  );
};

const CalendarScreen = () => {
  const [currentDate, setCurrentDate] = useState(moment().format("YYYY-MM-DD"));
  const [month, setMonth] = useState(moment().format("MMMM"));

  useFocusEffect(useCallback(() => {}, [month]));

  const renderHeader = useCallback(
    (date) => {
      const monthName = moment(date).format("MMMM");
      return (
        <View style={styles.headerRootContainer}>
          <View style={styles.monthHeaderContainer}>
            <Text style={styles.monthHeaderText}>{month}</Text>
          </View>
          <View style={styles.sperator} />
          <View style={styles.dayHeaderContainer}>
            <Text style={[styles.dayHeaderText, { color: "red" }]}>Sun</Text>
            <Text style={styles.dayHeaderText}>Mon</Text>
            <Text style={styles.dayHeaderText}>Tue</Text>
            <Text style={styles.dayHeaderText}>Wed</Text>
            <Text style={styles.dayHeaderText}>Thu</Text>
            <Text style={styles.dayHeaderText}>Fri</Text>
            <Text style={styles.dayHeaderText}>Sat</Text>
          </View>
        </View>
      );
    },
    [month]
  );

  const handleMonthChange = useCallback((month) => {
    setMonth(moment(month).format("MMMM"));
  }, []);

  return (
    <View style={styles.calendarContainer}>
      <View style={styles.calendarTab}>
        <View style={styles.calendar}>
          <Calendar
            renderHeader={(data) => renderHeader(data)}
            dayComponent={({ date, state, onPress }) => (
              <CustomDay date={date} state={state} />
            )}
            current={currentDate}
            enableSwipeMonths={true}
            hideExtraDays={true}
            hideDayNames={true}
            onMonthChange={handleMonthChange}
            minDate={moment(currentDate).startOf("month").format("YYYY-MM-DD")}
            maxDate={moment(currentDate).endOf("month").format("YYYY-MM-DD")}
            renderArrow={(direction) =>
              direction === "left" ? (
                <Image
                  source={
                    direction === "left"
                      ? Images.enter_arrow_icon
                      : Images.enter_arrow_icon
                  }
                  style={styles.leftArrowIcon}
                />
              ) : (
                <Image
                  source={Images.enter_arrow_icon}
                  style={styles.rightArrowIcon}
                />
              )
            }
            theme={styles.theme}
            style={{ fontFamily: AppFonts.medium }}
          />
        </View>
      </View>
    </View>
  );
};
export default CalendarScreen;
const styles = StyleSheet.create({
  calendarContainer: {
    width: "100%",
  },
  calendarTab: {
    width: "100%",
    flexDirection: "row",
    backgroundColor: Colors.white,
    paddingHorizontal: ScaleSize.spacing_small,
    justifyContent: "space-between",
    overflow: "hidden",
    borderRadius: ScaleSize.small_border_radius - 10,
  },
  sperator: {
    width: "100%",
    borderBottomWidth: 0.5,
    borderColor: Colors.gray,
    marginVertical: ScaleSize.spacing_small,
  },
  scrollContainer: {
    flexGrow: 1,
    height: ScaleSize.spacing_extra_large * 3.9,
    paddingTop: ScaleSize.spacing_large * 1.4,
  },
  textContiner: {
    borderBottomWidth: 0.5,
    borderColor: Colors.black,
    alignSelf: "center",
    paddingBottom: ScaleSize.spacing_small,
  },
  headerText: {
    fontFamily: AppFonts.medium,
    color: Colors.primary,
    marginBottom: -ScaleSize.font_spacing - 3,
    fontSize: TextFontSize.small_text - 3,
  },

  dayHeaderContainer: {
    flexDirection: "row",
    width: "100%",
    paddingHorizontal: ScaleSize.font_spacing + 3,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "space-between",
  },
  dayHeaderText: {
    color: "black",
    fontFamily: AppFonts.medium,
    fontSize: TextFontSize.small_text,
  },
  theme: {
    backgroundColor: Colors.white,
    calendarBackground: Colors.white,
    textSectionTitleColor: Colors.black,
    selectedDayBackgroundColor: Colors.secondary,
    selectedDayTextColor: Colors.white,
    todayTextColor: Colors.black,
    textDayFontFamily: AppFonts.medium,
    textDisabledColor: Colors.black,
    textDayFontSize: TextFontSize.small_text,
    textDayHeaderFontFamily: AppFonts.medium,
    textDayHeaderFontSize: TextFontSize.very_small_text - 2,
    arrowColor: Colors.primary,
    textMonthFontFamily: AppFonts.medium,
  },
  leftArrowIcon: {
    height: ScaleSize.spacing_medium,
    width: ScaleSize.spacing_medium,
    position: "absolute",
    left: 0,
    bottom: -ScaleSize.spacing_small + 4,
    resizeMode: "contain",
    transform: [{ rotate: "180deg" }],
  },
  rightArrowIcon: {
    position: "absolute",
    right: ScaleSize.spacing_large * 2,
    bottom: -ScaleSize.spacing_small + 4,
    height: ScaleSize.spacing_medium,
    width: ScaleSize.spacing_medium,
    resizeMode: "contain",
  },
  eventHeader: {
    color: "black",
    alignSelf: "center",
    fontSize: TextFontSize.medium_text + 2,
    fontFamily: AppFonts.poppins_extra_bold,
    marginBottom: -ScaleSize.spacing_semi_medium,
  },
  monthHeaderText: {
    color: Colors.primary,
    top: ScaleSize.font_spacing,
    fontFamily: AppFonts.medium,
    fontSize: TextFontSize.small_text,
  },
  monthHeaderContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: -5,
    justifyContent: "center",
  },
  calendar: {
    fontFamily: AppFonts.medium,
    flex: 1,
    height: "100%",
  },
  headerRootContainer: {
    width: "105%",
    right: ScaleSize.spacing_large + 5,
  },
});
