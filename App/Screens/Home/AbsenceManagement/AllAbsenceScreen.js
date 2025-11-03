import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import { Colors } from "../../../Resources/Colors";
import { Images } from "../../../Resources/Images";
import { AppFonts } from "../../../Resources/AppFonts";
import { TextFontSize } from "../../../Resources/TextFontSize";
import { ScaleSize } from "../../../Resources/ScaleSize";
import Strings from "../../../Resources/Strings";

const AllAbsenceScreen = ({ navigation, route }) => {
  const data = [
    {
      key: 1,
      profile: Images.avatar1,
      title: "Jessica Veranda",
      descripiton: "Jr. UI/UX Designer",
      isOnTime: true,
    },
    {
      key: 2,
      profile: Images.avatar2,
      title: "Melvin Og",
      descripiton: "Product Manager",
      isOnTime: true,
    },
    {
      key: 3,
      profile: Images.avatar3,
      title: "Jessica Veranda",
      descripiton: "Jr. UI/UX Designer",
      isOnTime: false,
    },
    {
      key: 4,
      profile: Images.avatar4,
      title: "Jessica Veranda",
      descripiton: "Jr. UI/UX Designer",
      isOnTime: true,
    },
    {
      key: 5,
      profile: Images.avatar5,
      title: "Melvin Og",
      descripiton: "Product Manager",
      isOnTime: true,
    },
    {
      key: 6,
      profile: Images.avatar6,
      title: "Jessica Veranda",
      descripiton: "Jr. UI/UX Designer",
      isOnTime: false,
    },
    {
      key: 7,
      profile: Images.avatar7,
      title: "Jessica Veranda",
      descripiton: "Jr. UI/UX Designer",
      isOnTime: true,
    },
    {
      key: 8,
      profile: Images.avatar1,
      title: "Melvin Og",
      descripiton: "Product Manager",
      isOnTime: true,
    },
    {
      key: 9,
      profile: Images.avatar2,
      title: "Jessica Veranda",
      descripiton: "Jr. UI/UX Designer",
      isOnTime: false,
    },
    {
      key: 10,
      profile: Images.avatar3,
      title: "Jessica Veranda",
      descripiton: "Jr. UI/UX Designer",
      isOnTime: true,
    },
    {
      key: 11,
      profile: Images.avatar4,
      title: "Melvin Og",
      descripiton: "Product Manager",
      isOnTime: true,
    },
    {
      key: 12,
      profile: Images.avatar5,
      title: "Jessica Veranda",
      descripiton: "Jr. UI/UX Designer",
      isOnTime: false,
    },
    {
      key: 13,
      profile: Images.avatar6,
      title: "Jessica Veranda",
      descripiton: "Jr. UI/UX Designer",
      isOnTime: true,
    },
    {
      key: 14,
      profile: Images.avatar7,
      title: "Melvin Og",
      descripiton: "Product Manager",
      isOnTime: true,
    },
    {
      key: 15,
      profile: Images.avatar1,
      title: "Jessica Veranda",
      descripiton: "Jr. UI/UX Designer",
      isOnTime: false,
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
            <View style={styles.timeContainer}>
              <View style={styles.horizontalTimeContainer}>
                <Image
                  source={Images.green_clock_icon}
                  style={styles.clockIcon}
                />
                <Text style={styles.timeText}>08.50</Text>
              </View>
              <View style={styles.horizontalTimeContainer}>
                <Image
                  source={Images.red_clock_icon}
                  style={styles.clockIcon}
                />
                <Text style={styles.timeText}>18.12</Text>
              </View>
            </View>
          </View>
        </View>
        <View
          style={[
            styles.statusTab,
            {
              backgroundColor: item.isOnTime
                ? Colors.low_opacity_green
                : Colors.low_opacity_red,
            },
          ]}
        >
          <View
            style={[
              styles.statusBatch,
              { backgroundColor: item.isOnTime ? "green" : "red" },
            ]}
          />

          <Text style={styles.statusText}>
            {item.isOnTime ? "On Time" : "Overdue"}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };
  return (
    <View removeClippedSubviews={false} style={styles.safeArea}>
      {data.length === 0 ? (
        <View style={styles.emptyContainer} removeClippedSubviews={false}>
          <Image source={Images.empty_folder_icon} style={styles.folderIcon} />
          <Text style={styles.noDataText}>
            {Strings.absence_data_not_found}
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
  );
};

export default AllAbsenceScreen;

const styles = StyleSheet.create({
  flatList: {
    paddingBottom: ScaleSize.spacing_medium,
  },
  itemEmployeeTab: {
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center",
    alignSelf: "flex-start",
    flexDirection: "row",
    marginTop: ScaleSize.spacing_semi_medium,
    borderWidth: 0.5,
    borderColor: Colors.disable_button,
    borderRadius: ScaleSize.smallest_border_radius,
    padding: ScaleSize.spacing_semi_medium,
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
    marginVertical: ScaleSize.spacing_small,
    fontFamily: AppFonts.regular,
    fontSize: TextFontSize.small_text - 2,
  },
  emptyContainer: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  folderIcon: {
    height: ScaleSize.medium_image,
    width: ScaleSize.medium_image,
  },
  noDataText: {
    textAlign: "center",
    color: Colors.dark_gray,
    width: "100%",
    fontFamily: AppFonts.regular,
    marginTop: ScaleSize.spacing_medium,
    fontSize: TextFontSize.medium_text - 2,
  },
  timeContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  horizontalTimeContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  timeText: {
    marginHorizontal: ScaleSize.font_spacing * 2,
    color: Colors.new_gray,
    fontFamily: AppFonts.regular,
    fontSize: TextFontSize.small_text,
  },
  clockIcon: {
    height: ScaleSize.small_icon,
    width: ScaleSize.small_icon,
    resizeMode: "contain",
  },
  statusTab: {
    flexDirection: "row",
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
  },
  statusText: {
    color: Colors.dark_gray,
    fontFamily: AppFonts.regular,
    fontSize: TextFontSize.very_small_text - 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: Colors.white,
  },
});
