import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
} from "react-native";
import React, { useState, useEffect } from "react";
import { Colors, ScaleSize, TextFontSize, AppFonts } from "../../Resources";
import moment from "moment";
import { Calendar } from "react-native-calendars";
import { Images } from "../../Resources/Images";
import Strings from "../../Resources/Strings";

const RequestTimeOffCalendar = (props) => {
  const [openDate, setOpenDate] = useState(false);
  const [selectedDates, setSelectedDate] = useState(
    props.value instanceof Date
      ? { [moment(props.value).format("YYYY-MM-DD")]: { selected: true } }
      : {}
  );

  const handleDateSelect = (day) => {
    const selectedDateString = day.dateString;
    const newSelectedDates = { ...selectedDates };

    // Check if the selected date is part of a range
    if (newSelectedDates[selectedDateString]) {
      delete newSelectedDates[selectedDateString]; // Unselect if it's already selected
    } else {
      // Mark the date as selected
      newSelectedDates[selectedDateString] = { selected: true };
    }

    // Sort the selected dates to identify the range
    const selectedDatesArray = Object.keys(newSelectedDates).sort();

    if (selectedDatesArray.length > 1) {
      const startingDate = selectedDatesArray[0];
      const endingDate = selectedDatesArray[selectedDatesArray.length - 1];

      // Mark all dates in between as selected
      let currentDate = moment(startingDate);
      while (
        currentDate.isBefore(endingDate, "day") ||
        currentDate.isSame(endingDate, "day")
      ) {
        newSelectedDates[currentDate.format("YYYY-MM-DD")] = { selected: true };
        currentDate = currentDate.add(1, "day");
      }

      // Apply starting and ending day logic
      Object.keys(newSelectedDates).forEach((date) => {
        if (date === startingDate) {
          newSelectedDates[date] = {
            ...newSelectedDates[date],
            starting: true,
            color: Colors.primary,
            textColor: "white",
            borderRadius: 100,
          };
        } else if (date === endingDate) {
          newSelectedDates[date] = {
            ...newSelectedDates[date],
            ending: true,
            color: Colors.primary,
            textColor: "white",
            borderRadius: 100,
          };
        } else {
          newSelectedDates[date] = {
            ...newSelectedDates[date],
            color: Colors.disable_button,
            borderWidth: 1,
            borderColor: "blue",
            textColor: Colors.dark_gray,
          };
        }
      });
    } else {
      // If only one date is selected, just apply it without range styling
      newSelectedDates[selectedDateString] = {
        ...newSelectedDates[selectedDateString],
        color: Colors.primary,
        textColor: "white",
        borderRadius: 100,
      };
    }

    // Update the state with the modified selected dates
    setSelectedDate(newSelectedDates);
  };

  const getSelectedDateRange = () => {
    // Get the sorted dates
    const selectedDatesArray = Object.keys(selectedDates).sort();

    if (selectedDatesArray.length > 1) {
      const startingDate = selectedDatesArray[0];
      const endingDate = selectedDatesArray[selectedDatesArray.length - 1];

      // Format the start and end dates as "DD MMM"
      const startFormatted = moment(startingDate).format("DD MMM");
      const endFormatted = moment(endingDate).format("DD MMM");

      return `${startFormatted} - ${endFormatted}`;
    } else if (selectedDatesArray.length === 1) {
      // If only one date is selected, display that date
      return moment(selectedDatesArray[0]).format("DD MMM");
    } else {
      // If no dates are selected, return a placeholder
      return props.placeholder || "Select a date";
    }
  };

  const getMarkedDates = () => {
    const markedDates = {};

    // Iterate over selectedDates to apply styles
    Object.keys(selectedDates).forEach((date) => {
      const selectedDate = selectedDates[date];

      markedDates[date] = {
        ...selectedDate, // Preserve the existing selected date properties like color, textColor, etc.

        // Apply starting and ending day styles dynamically
        ...(selectedDate.starting && {
          startingDay: true,
          borderColor: Colors.primary,
          borderWidth: 2,
          borderRadius: 100,
          backgroundColor: Colors.primary,
          textColor: "white",
        }),

        ...(selectedDate.ending && {
          endingDay: true,
          borderColor: Colors.primary,
          borderWidth: 2,
          borderRadius: 100,
          backgroundColor: Colors.primary,
          textColor: "white",
        }),

        // Set the background color and text color for the selected dates
        color: selectedDate.color || Colors.primary,
        textColor: selectedDate.textColor || Colors.dark_gray,

        // Apply border radius to all selected dates
        borderRadius: selectedDate.borderRadius || 100,
        borderColor: selectedDate.borderColor || "blue",
      };
    });

    // Add a dot for today's date
    const today = moment().format("YYYY-MM-DD");
    if (!markedDates[today]) {
      markedDates[today] = {
        dotColor: Colors.primary,
        selected: false,
      };
    }

    return markedDates;
  };

  // const getMarkedDates = () => {
  //   const markedDates = {};

  //   // Iterate over selectedDates to apply styles
  //   Object.keys(selectedDates).forEach((date) => {
  //     const selectedDate = selectedDates[date];

  //     markedDates[date] = {
  //       ...selectedDate, // Preserve the existing selected date properties like color, textColor, etc.

  //       // Apply starting and ending day styles dynamically
  //       ...(selectedDate.starting && {
  //         startingDay: true,
  //         borderColor: Colors.primary,
  //         borderWidth: 2,
  //         borderRadius: 100,
  //         backgroundColor: Colors.primary,
  //         textColor: "white",
  //       }),

  //       ...(selectedDate.ending && {
  //         endingDay: true,
  //         borderColor: Colors.primary,
  //         borderWidth: 2,
  //         borderRadius: 100,
  //         backgroundColor: Colors.primary,
  //         textColor: "white",
  //       }),

  //       // Set the background color and text color for the selected dates
  //       color: selectedDate.color || Colors.primary,
  //       textColor: selectedDate.textColor || Colors.dark_gray,

  //       // Apply border radius to all selected dates
  //       borderRadius: selectedDate.borderRadius || 100,
  //       borderColor: selectedDate.borderColor || "blue",
  //     };
  //   });

  //   // Add a dot for today's date
  //   const today = moment().format("YYYY-MM-DD");
  //   if (!markedDates[today]) {
  //     markedDates[today] = {
  //       dotColor: Colors.primary,
  //       selected: false,
  //     };
  //   }

  //   return markedDates;
  // };

  useEffect(() => {
    if (props.value instanceof Date) {
      setSelectedDate(props.value);
    }
  }, [props.value]);

  const [currentMonth, setCurrentMonth] = useState(
    moment().format("YYYY-MM-DD")
  );

  // Step 2: Create function to move to previous or next month
  const handlePrevMonth = () => {
    setCurrentMonth((prevMonth) =>
      moment(prevMonth).subtract(1, "month").format("YYYY-MM-DD")
    );
  };

  const handleNextMonth = () => {
    console.log("here");
    setCurrentMonth((prevMonth) =>
      moment(prevMonth).add(1, "month").format("YYYY-MM-DD")
    );
  };

  // // Get Dates for Calendar
  // useEffect(() => {
  //   const today = new Date();

  //   const monthName = today.toLocaleString("default", { month: "long" });
  //   setCurrentMonth(monthName);
  // }, []);

  useEffect(() => console.log("CUreentMonthhhh", currentMonth), [currentMonth]);
  return (
    <>
      <Text style={styles.titleText}>
        {" "}
        {props.isRequired && <Text style={{ color: "red" }}>* </Text>}
        {props.title}
      </Text>
      <TouchableOpacity
        style={[
          styles.container,
          {
            borderColor: props.error ? Colors.red : Colors.disable_button,
            paddingLeft: props.source ? ScaleSize.spacing_large : -5,
            justifyContent: props.source ? "flex-start" : "center",
          },
        ]}
        disabled={props.disabled}
        onPress={() => setOpenDate(true)}
      >
        {props.source ? (
          <Image
            style={[
              styles.dateIcon,
              { tintColor: props.error ? Colors.red : Colors.light_gray },
            ]}
            source={props.source}
          />
        ) : null}

        <Text numberOfLines={1} style={styles.textStyle}>
          {getSelectedDateRange()}
        </Text>
        {props.isFilter ? (
          <TouchableOpacity
            {...props}
            style={styles.arrowBtn}
            onPress={props.onFilterPress}
          >
            <Image
              style={[
                styles.arrowIcon,
                { tintColor: props.error ? Colors.red : null },
              ]}
              source={Images.filter_icon}
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity {...props} style={styles.arrowBtn}>
            <Image
              style={[
                styles.arrowIcon,
                { tintColor: props.error ? Colors.red : null },
              ]}
              source={Images.dropdown_arrow_icon}
            />
          </TouchableOpacity>
        )}
        <Modal animationType="slide" transparent={true} visible={openDate}>
          <TouchableOpacity
            style={styles.multipleDateSelectContainer}
            onPress={() => {
              setSelectedDate({});
              setOpenDate(false);
            }}
          >
            <View style={styles.multipleDateSelectContainerModal}>
              <TouchableOpacity style={styles.topNotch} />
              <Text style={styles.modalTitleText}>{Strings.select_date}</Text>
              <Calendar
                onDayPress={handleDateSelect}
                markingType={"period"}
                markedDates={getMarkedDates()}
                enableSwipeMonths={true}
                hideArrows={true}
                current={currentMonth}
                theme={{
                  todayDotColor: Colors.primary,
                  dotColor: Colors.primary,
                  backgroundColor: Colors.white,
                  calendarBackground: Colors.white,
                  textSectionTitleColor: Colors.dark_gray,
                  selectedDayBackgroundColor: Colors.primary,
                  selectedDayTextColor: Colors.white,
                  todayTextColor: Colors.dark_gray,
                  textDayFontFamily: AppFonts.medium,
                  textDayFontSize: TextFontSize.small_text,
                  textDayHeaderFontFamily: AppFonts.regular,
                  textDayHeaderFontSize: TextFontSize.very_small_text + 2,
                  arrowColor: Colors.black,
                  arrowHeight: 30,
                  arrowWidth: 30,
                  monthTextColor: Colors.black,
                  textMonthFontSize: TextFontSize.small_text + 2,
                  textMonthFontFamily: AppFonts.semi_bold,
                }}
                style={{
                  fontFamily: AppFonts.medium,
                  width: "105%",
                  right: "2%",
                  zIndex: 100,
                }}
                // renderArrow={(Directions) => {
                //   return (
                //     <View style={styles.arrowsContainer}>
                //       {/* <TouchableOpacity
                //         style={{
                //           padding: ScaleSize.spacing_small,
                //         }}
                //         // onPress={() => console.log("DATEEEEEEEEE", date)}
                //       >
                //         <Image
                //           source={Images.enter_arrow_icon}
                //           style={styles.leftArrowIcon}
                //         />
                //       </TouchableOpacity> */}
                //       <TouchableOpacity
                //         style={{
                //           marginLeft: ScaleSize.spacing_very_small,
                //           padding: ScaleSize.spacing_small,
                //         }}
                //         // onPress={handleRightArrowPress}
                //       >
                //         <Image
                //           source={Images.enter_arrow_icon}
                //           style={styles.rightArrowIcon}
                //         />
                //       </TouchableOpacity>
                //     </View>
                //   );
                // }}
                renderHeader={(date) => {
                  const monthName = moment(date).format("MMMM YYYY");
                  return (
                    <View style={styles.headerContainer}>
                      <Text style={styles.monthTitle}>{monthName}</Text>
                      <View style={styles.arrowsContainer}>
                        <TouchableOpacity
                          style={{
                            padding: ScaleSize.spacing_small,
                          }}
                          onPress={handlePrevMonth}
                        >
                          <Image
                            source={Images.enter_arrow_icon}
                            style={styles.leftArrowIcon}
                          />
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={{
                            marginLeft: ScaleSize.spacing_very_small,
                            padding: ScaleSize.spacing_small,
                          }}
                          onPress={handleNextMonth}
                        >
                          <Image
                            source={Images.enter_arrow_icon}
                            style={styles.rightArrowIcon}
                          />
                        </TouchableOpacity>
                      </View>
                    </View>
                  );
                }}
              />
              <View style={styles.buttonContainer}>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => {
                    setSelectedDate({});
                    setOpenDate(false);
                    props.onCancel();
                  }}
                >
                  <Text style={styles.cancelText}>{Strings.cancel}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.multipleDateBtnContainer}
                  onPress={() => {
                    setOpenDate(false);
                    props.onConfirm(selectedDates);
                  }}
                >
                  <Text style={styles.primaryBtnText}>{Strings.submit}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        </Modal>
      </TouchableOpacity>
      {props.error ? <Text style={styles.errorText}>{props.error}</Text> : null}
    </>
  );
};

export default RequestTimeOffCalendar;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: Colors.white,
    height: ScaleSize.spacing_large * 1.9,
    marginVertical: ScaleSize.spacing_small * 1.2,
    borderRadius: ScaleSize.smallest_border_radius - 3,
    borderWidth: ScaleSize.primary_border_width,
    borderColor: Colors.primary,
    borderWidth: 1,
    alignItems: "center",
  },
  textStyle: {
    flex: 1,
    zIndex: -1,
    justifyContent: "center",
    alignItems: "center",
    textAlignVertical: "center",
    fontSize: TextFontSize.very_small_text - 1,
    fontFamily: AppFonts.regular,
    paddingLeft: ScaleSize.spacing_semi_medium,
  },
  buttonContainer: {
    flexDirection: "row",
    marginVertical: ScaleSize.spacing_medium,
    width: "100%",
    zIndex: 100,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  dateTimeButtonContainer: {
    flexDirection: "row",
    marginTop: ScaleSize.spacing_medium,
    alignItems: "center",
    width: "100%",
    justifyContent: "space-between",
  },
  cancelText: {
    fontSize: TextFontSize.small_text,
    fontFamily: AppFonts.medium,
    position: "absolute",
    color: Colors.dark_gray,
  },
  multipleDateSelectContainer: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    zIndex: 100,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  multipleDateSelectContainerModal: {
    backgroundColor: "white",
    padding: ScaleSize.spacing_medium,
    width: "100%",
    borderTopLeftRadius: ScaleSize.primary_border_radius,
    borderTopRightRadius: ScaleSize.primary_border_radius,
  },
  dateTimeSelectContainer: {
    flex: 1,
    backgroundColor: Colors.modal_bg,
    borderRadius: ScaleSize.spacing_semi_medium,
    padding: ScaleSize.spacing_medium,
    justifyContent: "center",
    alignItems: "center",
  },
  dateTimeSelectContainerModal: {
    backgroundColor: "white",
    paddingHorizontal: 30,
    flex: 0.45,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    width: ScaleSize.spacing_extra_large * 5.2,
    borderRadius: ScaleSize.primary_border_radius,
  },
  cancelButton: {
    alignSelf: "center",
    backgroundColor: Colors.white,
    borderWidth: 0.5,
    borderColor: Colors.dark_gray,
    borderRadius: ScaleSize.small_border_radius - 5,
    padding: ScaleSize.spacing_medium + 2,
    justifyContent: "center",
    height: ScaleSize.spacing_medium * 2,
    alignItems: "center",
    width: "40%",
    marginRight: ScaleSize.spacing_small,
    alignItems: "center",
  },
  multipleDateBtnContainer: {
    alignSelf: "center",
    backgroundColor: Colors.primary,
    borderRadius: ScaleSize.small_border_radius - 5,
    padding: ScaleSize.spacing_medium + 2,
    justifyContent: "center",
    height: ScaleSize.spacing_medium * 2,
    alignItems: "center",
    width: "40%",
    alignItems: "center",
  },
  header: {
    fontSize: 20,
    marginBottom: 10,
  },
  selectedDates: {
    marginTop: 10,
  },
  datePickerAreaStyles: {
    // flex: 1,
    // height: ScaleSize.spacing_extra_large - 5,
    // flexDirection: "row",
    // backgroundColor: Colors.white,
    // marginVertical: ScaleSize.spacing_small,
    // alignSelf: "center",
    // borderRadius: ScaleSize.primary_border_radius,
    // borderWidth: 0.5,
    // borderColor: Colors.primary,
    // paddingVertical: ScaleSize.spacing_semi_medium + 3,
    // paddingHorizontal: ScaleSize.spacing_medium / 2,
    // justifyContent: "flex-start",
    // alignItems: "center",
    flex: 1,
    flexDirection: "row",
    backgroundColor: Colors.white,
    height: ScaleSize.spacing_large * 1.9,
    marginVertical: ScaleSize.spacing_small * 1.2,
    borderRadius: ScaleSize.smallest_border_radius - 3,
    borderWidth: ScaleSize.primary_border_width,
    borderColor: Colors.disable_button,
    borderWidth: 1,
    alignItems: "center",
  },
  titleText: {
    fontFamily: AppFonts.regular,
    color: Colors.black,
    fontSize: TextFontSize.small_text,
    marginTop: ScaleSize.spacing_small,
  },
  modalTitleText: {
    fontFamily: AppFonts.semi_bold,
    color: Colors.black,
    fontSize: TextFontSize.small_text + 2,
    marginTop: ScaleSize.spacing_small,
    left: ScaleSize.spacing_small * 1.3,
  },
  primaryBtnText: {
    fontSize: TextFontSize.small_text,
    fontFamily: AppFonts.medium,
    position: "absolute",
    color: Colors.white,
  },
  dateIcon: {
    width: ScaleSize.large_icon - 3,
    height: ScaleSize.large_icon - 3,
    left: ScaleSize.spacing_medium - 3,
    resizeMode: "contain",
    position: "absolute",
  },
  errorText: {
    fontFamily: AppFonts.medium,
    color: Colors.red,
    marginHorizontal: ScaleSize.spacing_medium,
    alignSelf: "flex-start",
  },
  optionalText: {
    textAlign: "center",
    textAlignVertical: "center",
    color: Colors.gray,
    fontSize: ScaleSize.extra_small_text,
    fontFamily: AppFonts.medium_italic,
  },
  optionalTextInline: {
    fontFamily: AppFonts.medium_italic,
    color: Colors.gray,
    fontSize: TextFontSize.extra_small_text,
  },
  leftArrowIcon: {
    height: ScaleSize.small_icon,
    width: ScaleSize.small_icon,
    resizeMode: "contain",
    // transform:{}
  },
  rightArrowIcon: {
    height: ScaleSize.small_icon,
    width: ScaleSize.small_icon,
    resizeMode: "contain",
  },
  headerContainer: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    marginVertical: ScaleSize.spacing_semi_medium,
    justifyContent: "space-between",
  },
  monthTitle: {
    fontSize: TextFontSize.small_text + 2,
    fontFamily: AppFonts.semi_bold,
    color: Colors.black,
    alignSelf: "flex-start",
  },
  arrowsContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  topNotch: {
    alignSelf: "center",
    width: "15%",
    backgroundColor: Colors.disable_button,
    borderRadius: 100,
    height: 5,
  },
  arrowBtn: {
    height: "100%",
    width: ScaleSize.large_icon * 2.7,
    position: "absolute",
    right: 0,
    justifyContent: "center",
    alignItems: "center",
  },
  arrowIcon: {
    position: "absolute",
    width: ScaleSize.large_icon - 3,
    height: ScaleSize.large_icon - 3,
    resizeMode: "contain",
    tintColor: Colors.primary,
  },
});
