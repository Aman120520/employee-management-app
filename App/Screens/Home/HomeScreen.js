import {
  Dimensions,
  FlatList,
  Image,
  ImageBackground,
  Linking,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import { Colors } from "../../Resources/Colors";
import { AppFonts } from "../../Resources/AppFonts";
import { TextFontSize } from "../../Resources/TextFontSize";
import { ScaleSize } from "../../Resources/ScaleSize";
import { useDispatch, useSelector } from "react-redux";
import Utils from "../../Helpers/Utils";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Images } from "../../Resources/Images";
import { createShimmerPlaceholder } from "react-native-shimmer-placeholder";
import LinearGradient from "react-native-linear-gradient";
import SwipeButton from "../../Components/Home/SwipeButton";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import moment from "moment-timezone";
import {
  AddAttendance,
  officeAnnouncements,
  otherDocuments,
} from "../../Actions/HomeAction";
import Strings from "../../Resources/Strings";
const { width } = Dimensions.get("window");
const isSmallDevice = width <= 375;

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const HomeScreen = ({ navigation, route }) => {
  const {
    isLoading,
    otherDocumentsData,
    clockStatus,
    officeAnnouncementsData,
  } = useSelector((state) => state.Home);
  const { userData, userClockStatus } = useSelector(
    (state) => state.Authentication
  );
  const dispatch = useDispatch();
  const [isClockIn, setIsClockIn] = useState(
    clockStatus === 1 || userClockStatus === 1 ? true : false
  );

  useEffect(() => {
    getData();
    getAnnouncementsData();
  }, []);

  async function getData() {
    if (await Utils.isNetworkConnected()) {
      var id = await AsyncStorage.getItem("@id");
      var body = {
        user_id: id,
      };
      dispatch(
        otherDocuments(body, async (data, isSuccess) => {
          if (isSuccess) {
          } else {
            alert("Something Went Wrong");
          }
        })
      );
    }
  }

  async function getAnnouncementsData() {
    if (await Utils.isNetworkConnected()) {
      var body = {
        page: 1,
      };
      dispatch(
        officeAnnouncements(body, async (data, isSuccess) => {
          if (isSuccess) {
          } else {
            alert("Something Went Wrong");
          }
        })
      );
    }
  }

  const buttonData = isClockIn
    ? [
        {
          id: 1,
          title: "My Pay Roll",
          icon: Images.pay_stubs_icon,
        },
        { id: 2, title: "Absence", icon: Images.calendar_icon },
        { id: 3, title: "Time Off", icon: Images.traffic_manual },
        { id: 4, title: "Approval", icon: Images.t4_slips },
      ]
    : [
        {
          id: 1,
          title: "2020 Traffic Management Manual",
          icon: Images.traffic_manual,
        },
        { id: 2, title: "Time Off", icon: Images.time_off_icon },
        { id: 3, title: "Calendar", icon: Images.calendar_icon },
        { id: 4, title: "Documents", icon: Images.documents_icon },
        { id: 5, title: "Policies", icon: Images.policies_icon },
        {
          id: 6,
          title: "Collective\nAgreement",
          icon: Images.collective_agreement_icon,
        },
        { id: 7, title: "Pay Stubs", icon: Images.pay_stubs_icon },
        { id: 8, title: "T4 Slips", icon: Images.t4_slips },
      ];

  const handleOnButtonPress = async (item) => {
    switch (item) {
      case 1:
        navigation.navigate("WebViewScreen", {
          source: otherDocumentsData?.traffic_manual,
        });
        break;
      case 2:
        navigation.navigate("TimeOffScreen");
        break;
      case 3:
        console.log("3");
        break;
      case 4:
        navigation.navigate("DocumentsScreen");
        break;
      case 5:
        Linking.openURL(otherDocumentsData?.policies);
        break;
      case 6:
        Linking.openURL(otherDocumentsData?.collective_agreement);
        break;
      case 7:
        Linking.openURL(otherDocumentsData?.pay_stubs);
        break;
      case 8:
        Linking.openURL(otherDocumentsData?.t4_slips);
        break;
      default:
        break;
    }
  };

  const handleClockOutButtonPress = async (item) => {
    switch (item) {
      case 1:
        console.log("1");
        break;
      case 2:
        navigation.navigate("AbsenceManagementScreen");
        break;
      case 3:
        navigation.navigate("TimeOffScreen");
        break;
      case 4:
        console.log("4");
        break;
      default:
        break;
    }
  };

  const renderItem = ({ item, index }) => {
    const url = item.attachment_file;
    const fileName = url.substring(url.lastIndexOf("/") + 1);
    return (
      <TouchableOpacity
        style={styles.itemContainer}
        onPress={() => {
          if (item.attachment_type === 1) {
            navigation.navigate("WebViewScreen", {
              source: item.attachment_file,
            });
          } else {
            Linking.openURL(item.attachment_file);
          }
        }}
      >
        <View style={styles.itemHeaderContainer}>
          <ShimmerPlaceholder
            shimmerColors={Colors.shimmer}
            visible={!isLoading}
            style={[styles.itemProfile, { borderRadius: 100 }]}
          >
            <Image
              style={styles.itemProfile}
              source={{ uri: item.profile_picture_thumb }}
            />
          </ShimmerPlaceholder>
          <View style={styles.itemUserDetailContainer}>
            <ShimmerPlaceholder
              shimmerColors={Colors.shimmer}
              visible={!isLoading}
              style={
                isLoading && {
                  borderRadius: 15,
                  height: ScaleSize.spacing_semi_medium - 4,
                  marginBottom: ScaleSize.spacing_very_small,
                }
              }
            >
              <Text style={styles.itemUserNameText}>{item.full_name}</Text>
            </ShimmerPlaceholder>
            <ShimmerPlaceholder
              style={
                isLoading && {
                  borderRadius: 15,
                  height: ScaleSize.spacing_semi_medium - 4,
                  marginBottom: ScaleSize.spacing_very_small,
                }
              }
              visible={!isLoading}
              shimmerColors={Colors.shimmer}
            >
              {/* <Text style={styles.itemUserRoleText}>{"item.role"}</Text> */}
            </ShimmerPlaceholder>
          </View>
        </View>
        <ShimmerPlaceholder
          visible={!isLoading}
          shimmerColors={Colors.shimmer}
          style={
            isLoading && {
              borderRadius: 15,
              marginVertical: ScaleSize.spacing_small,
              height: ScaleSize.spacing_semi_medium - 4,
              width: "100%",
            }
          }
        >
          <Text style={styles.itemDescriptionText}>{item.description}</Text>
        </ShimmerPlaceholder>
        <ShimmerPlaceholder
          visible={!isLoading}
          style={
            isLoading && {
              borderRadius: 15,
              marginVertical: ScaleSize.spacing_small,
              height: ScaleSize.spacing_semi_medium - 4,
              width: "100%",
            }
          }
          shimmerColors={Colors.shimmer}
        />
        <ShimmerPlaceholder
          visible={!isLoading}
          style={
            isLoading && {
              borderRadius: 15,
              marginVertical: ScaleSize.spacing_small,
              height: ScaleSize.spacing_semi_medium - 4,
              width: "100%",
            }
          }
          shimmerColors={Colors.shimmer}
        />
        <View style={styles.itemFooterContainer}>
          <ShimmerPlaceholder
            shimmerColors={Colors.shimmer}
            visible={!isLoading}
            style={[styles.pdfIcon, { borderRadius: isLoading && 100 }]}
          >
            <Image style={styles.pdfIcon} source={Images.pdf} />
          </ShimmerPlaceholder>
          <ShimmerPlaceholder
            style={
              isLoading && {
                borderRadius: 15,
                height: ScaleSize.spacing_semi_medium - 4,
              }
            }
            shimmerColors={Colors.shimmer}
            visible={!isLoading}
          >
            <Text style={styles.pdfNameText}>{fileName}</Text>
          </ShimmerPlaceholder>
        </View>
      </TouchableOpacity>
    );
  };

  const handleAttendance = async () => {
    try {
      if (await Utils.isNetworkConnected()) {
        var id = await AsyncStorage.getItem("@id");
        var body = {
          user_id: id,
        };
        dispatch(
          AddAttendance(body, async (data, isSuccess) => {
            if (isSuccess) {
              getData();
              setIsClockIn(!isClockIn);
            } else {
              alert("Something Went Wrong");
            }
          })
        );
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <SafeAreaView style={{ backgroundColor: "black" }}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <StatusBar backgroundColor={Colors.black} barStyle={"light-content"} />
        <ImageBackground
          source={Images.homescreen_bg}
          style={styles.headerContainer}
        >
          <View style={styles.profileImageContainer}>
            <ShimmerPlaceholder
              visible={!isLoading}
              shimmerColors={Colors.shimmer}
              style={isLoading && styles.profileImageContainer}
            >
              <Image source={Images.avatar1} style={styles.profileImage} />
            </ShimmerPlaceholder>
          </View>
          <ShimmerPlaceholder
            visible={!isLoading}
            shimmerColors={Colors.shimmer}
            style={isLoading && styles.greetingsTextShimmer}
          >
            <Text style={styles.greetingsText}>
              Hello, {Utils.getCurrentGreetings()} 👋
            </Text>
          </ShimmerPlaceholder>
          <ShimmerPlaceholder
            visible={!isLoading}
            shimmerColors={Colors.shimmer}
            style={isLoading && styles.usernameTextShimmer}
          >
            <Text style={styles.usernameText}>
              {userData?.first_name + " " + userData?.last_name}
            </Text>
          </ShimmerPlaceholder>
        </ImageBackground>
        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            padding: ScaleSize.spacing_large,
            height: ScaleSize.spacing_extra_large * 2.5,
            borderBottomWidth: 4,
            borderColor: Colors.gray,
          }}
        >
          <View style={styles.attendanceContainer}>
            <ShimmerPlaceholder
              visible={!isLoading}
              shimmerColors={Colors.shimmer}
              style={isLoading && styles.attendanceTitleShimmer}
            >
              <Text style={styles.attendanceTitle}>{Strings.attendance}</Text>
            </ShimmerPlaceholder>
            <ShimmerPlaceholder
              visible={!isLoading}
              shimmerColors={Colors.shimmer}
              style={isLoading ? styles.workShiftTextShimmer : null}
            >
              <Text style={styles.workShiftText}>
                {Strings.work_shift} : 09:00 - 18:00
              </Text>
            </ShimmerPlaceholder>
            <View style={styles.clockConatiner}>
              <View style={styles.clockInContainer}>
                <ShimmerPlaceholder
                  visible={!isLoading}
                  shimmerColors={Colors.shimmer}
                  style={isLoading ? styles.clockInTimeShimmer : null}
                >
                  <Text style={styles.clockInTime}>
                    {otherDocumentsData?.attendances?.clock_in &&
                    otherDocumentsData?.attendances?.clock_in !== ""
                      ? moment(otherDocumentsData?.attendances?.clock_in)
                          .tz("Asia/Kolkata")
                          .format("HH:mm")
                      : "-- : --"}
                  </Text>
                </ShimmerPlaceholder>
                <ShimmerPlaceholder
                  visible={!isLoading}
                  style={isLoading ? styles.clockInTitleShimmer : null}
                >
                  <Text style={styles.clockInTitle}>{Strings.clock_in}</Text>
                </ShimmerPlaceholder>
              </View>
              <View style={styles.clockOutContainer}>
                <ShimmerPlaceholder
                  visible={!isLoading}
                  shimmerColors={Colors.shimmer}
                  style={isLoading ? styles.clockOutTimeShimmer : null}
                >
                  <Text style={styles.clockOutTime}>
                    {otherDocumentsData?.attendances?.clock_out &&
                    otherDocumentsData?.attendances?.clock_out !== ""
                      ? moment(otherDocumentsData?.attendances?.clock_out)
                          .tz("Asia/Kolkata")
                          .format("HH:mm")
                      : "-- : --"}
                  </Text>
                </ShimmerPlaceholder>
                <ShimmerPlaceholder
                  visible={!isLoading}
                  shimmerColors={Colors.shimmer}
                  style={isLoading ? styles.clockOutTitleShimmer : null}
                >
                  <Text style={styles.clockOutTitle}>{Strings.clock_out}</Text>
                </ShimmerPlaceholder>
              </View>
            </View>

            <GestureHandlerRootView style={{ flex: 1, width: "100%" }}>
              <SwipeButton
                isClockIn={true}
                onGestureEnd={(event) => handleAttendance()}
              />
            </GestureHandlerRootView>
          </View>
        </View>
        <View
          style={{
            flexDirection: "row",
            flexWrap: isClockIn ? null : "wrap",
            paddingTop: ScaleSize.spacing_medium,
            paddingHorizontal: isClockIn
              ? ScaleSize.spacing_large * 2.2
              : ScaleSize.spacing_large,
            alignItems: "center",
            justifyContent: "center",
            borderBottomWidth: 4,
            borderColor: Colors.gray,
          }}
        >
          {buttonData.map((item, index) => {
            return (
              <TouchableOpacity
                key={item.id}
                onPress={() => {
                  if (isClockIn) {
                    handleClockOutButtonPress(item.id);
                  } else {
                    handleOnButtonPress(item.id);
                  }
                }}
                style={[
                  styles.itemButton(isClockIn),
                  {
                    marginBottom: isClockIn ? 0 : ScaleSize.spacing_medium,
                  },
                ]}
              >
                <View style={styles.itemImgContainer}>
                  <ShimmerPlaceholder
                    visible={!isLoading}
                    shimmerColors={Colors.shimmer}
                    style={
                      isLoading
                        ? styles.itemImgShimmer
                        : { width: "100%", height: "100%" }
                    }
                  >
                    <Image source={item.icon} style={styles.itemImg} />
                  </ShimmerPlaceholder>
                </View>
                <ShimmerPlaceholder
                  visible={!isLoading}
                  shimmerColors={Colors.shimmer}
                  style={
                    isLoading
                      ? styles.itemButtonNameShimmer
                      : { paddingVertical: ScaleSize.spacing_small }
                  }
                >
                  <Text style={styles.itemButtonName}>{item.title}</Text>
                </ShimmerPlaceholder>
              </TouchableOpacity>
            );
          })}
        </View>
        <View style={styles.footerContainer}>
          <View
            visible={!isLoading}
            style={[styles.announcementHeaderContainer]}
          >
            <ShimmerPlaceholder
              visible={!isLoading}
              shimmerColors={Colors.shimmer}
              style={isLoading && styles.announcementHeaderTitleShimmer}
            >
              <Text style={styles.announcementHeaderTitle}>
                {Strings.office_announcements}
              </Text>
            </ShimmerPlaceholder>
            <TouchableOpacity
              style={styles.seeAllbtn}
              onPress={() => navigation.navigate("OfficeAnnouncementScreen")}
            >
              <ShimmerPlaceholder
                visible={!isLoading}
                shimmerColors={Colors.shimmer}
                style={isLoading && styles.seeAllbtnTextShimmer}
              >
                <Text style={styles.seeAllbtnText}>{Strings.see_all}</Text>
              </ShimmerPlaceholder>
            </TouchableOpacity>
          </View>
          {officeAnnouncementsData?.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Image
                style={styles.noAnnouncementsIcon}
                source={Images.big_search_icon}
              />
              <Text style={styles.noAnnouncementsText}>
                {Strings.no_annoucemnents_yet}
              </Text>
            </View>
          ) : (
            <FlatList
              contentContainerStyle={styles.flatList}
              showsVerticalScrollIndicator={false}
              data={officeAnnouncementsData?.slice(0, 2)}
              renderItem={renderItem}
              keyExtractor={(item, index) => index}
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: Colors.white,
  },
  headerContainer: {
    height: ScaleSize.spacing_extra_large * 4,
    width: "100%",
    paddingTop: ScaleSize.spacing_large,
    resizeMode: "contain",
    padding: ScaleSize.spacing_medium,
    backgroundColor: Colors.black,
    justifyContent: "flex-start",
    position: "relative",
    alignItems: "center",
  },
  profileImageContainer: {
    height: ScaleSize.large_icon * 1.8,
    width: ScaleSize.large_icon * 1.8,
    backgroundColor: Colors.white,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 100,
    marginVertical: ScaleSize.spacing_small,
  },
  profileImage: {
    height: ScaleSize.large_icon * 2,
    width: ScaleSize.large_icon * 2,
    resizeMode: "contain",
  },
  greetingsTextShimmer: {
    borderRadius: 15,
    width: "40%",
    height: ScaleSize.spacing_semi_medium - 4,
    alignItems: "center",
    marginBottom: ScaleSize.spacing_small,
  },
  greetingsText: {
    color: Colors.white,
    fontSize: TextFontSize.small_text - 2,
    fontFamily: AppFonts.regular,
    textAlign: "center",
  },
  usernameTextShimmer: {
    borderRadius: 10,
    height: ScaleSize.spacing_semi_medium - 4,
    width: "50%",
    alignItems: "center",
  },
  usernameText: {
    color: Colors.white,
    fontSize: TextFontSize.small_text - 1,
    fontFamily: AppFonts.semi_bold,
    bottom: ScaleSize.font_spacing + 2,
  },
  attendanceContainer: {
    flex: 1,
    position: "absolute",
    backgroundColor: Colors.white,
    paddingBottom: ScaleSize.spacing_small,
    paddingTop: ScaleSize.spacing_large,
    paddingHorizontal: ScaleSize.spacing_small * 2,
    width: "100%",
    justifyContent: "center",
    shadowRadius: 10,
    shadowOpacity: 0.5,
    alignItems: "center",
    elevation: 10,
    top: -ScaleSize.spacing_large * 4,
    borderRadius: ScaleSize.small_border_radius,
  },
  attendanceTitleShimmer: {
    width: "40%",
    height: ScaleSize.spacing_semi_medium - 4,
    borderRadius: 10,
    marginBottom: ScaleSize.spacing_very_small,
  },
  attendanceTitle: {
    color: Colors.black,
    fontFamily: AppFonts.bold,
    fontSize: TextFontSize.small_text - 2,
    textAlign: "center",
    bottom: ScaleSize.font_spacing,
  },
  workShiftTextShimmer: {
    borderRadius: 10,
    width: "50%",
    height: ScaleSize.spacing_semi_medium - 4,
    justifyContent: "flex-start",
  },
  workShiftText: {
    color: Colors.dark_gray,
    fontFamily: AppFonts.medium,
    fontSize: TextFontSize.small_text - 4,
    textAlign: "center",
    bottom: ScaleSize.font_spacing,
  },
  clockConatiner: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    justifyContent: "center",
  },
  clockInContainer: {
    alignItems: "flex-end",
    justifyContent: "center",
    marginVertical: ScaleSize.spacing_medium,
    marginHorizontal: ScaleSize.spacing_small,
  },
  clockOutContainer: {
    alignItems: "flex-start",
    justifyContent: "center",
    marginVertical: ScaleSize.spacing_medium,
    marginHorizontal: ScaleSize.spacing_small,
  },
  clockInTimeShimmer: {
    width: isSmallDevice ? "40%" : "60%",
    height: ScaleSize.spacing_large,
    borderRadius: 20,
    marginBottom: ScaleSize.spacing_very_small,
  },
  clockInTime: {
    color: Colors.black,
    fontFamily: AppFonts.extra_bold,
    fontSize: TextFontSize.large_text,
  },
  clockOutTimeShimmer: {
    width: isSmallDevice ? "40%" : "60%",
    height: ScaleSize.spacing_large,
    borderRadius: 20,
    marginBottom: ScaleSize.spacing_very_small,
  },
  clockOutTime: {
    color: Colors.black,
    fontFamily: AppFonts.extra_bold,
    fontSize: TextFontSize.large_text,
  },
  clockInTitleShimmer: {
    width: isSmallDevice ? "30%" : "50%",
    borderRadius: 10,
    height: ScaleSize.spacing_semi_medium - 4,
    right: ScaleSize.spacing_semi_medium - 5,
    marginBottom: ScaleSize.spacing_very_small,
  },
  clockInTitle: {
    color: Colors.dark_gray,
    marginTop: ScaleSize.spacing_very_small,
    fontFamily: AppFonts.regular,
    textAlign: "center",
    marginRight: ScaleSize.spacing_semi_medium - 7,
  },
  clockOutTitleShimmer: {
    width: isSmallDevice ? "30%" : "50%",
    left: ScaleSize.spacing_semi_medium - 2,
    borderRadius: 10,
    height: ScaleSize.spacing_semi_medium - 4,
    marginBottom: ScaleSize.spacing_very_small,
  },
  clockOutTitle: {
    color: Colors.dark_gray,
    marginTop: ScaleSize.spacing_very_small,
    fontFamily: AppFonts.regular,
    textAlign: "center",
    marginLeft: ScaleSize.spacing_small,
  },
  itemButton: (isClockIn) => ({
    justifyContent: "flex-start",
    alignItems: "center",
    width: "28%",
    height: ScaleSize.spacing_extra_large * 1.7,
    marginHorizontal: ScaleSize.spacing_small,
  }),
  itemImgContainer: {
    height: ScaleSize.large_icon * 2.6,
    width: ScaleSize.large_icon * 2.6,
    backgroundColor: "rgba(40,63,206,0.04)",
    borderRadius: ScaleSize.smallest_border_radius,
    padding: ScaleSize.spacing_medium - 3,
    justifyContent: "center",
    alignItems: "center",
  },
  itemImgShimmer: {
    width: "110%",
    height: "110%",
    borderRadius: 100,
    justifyContent: "center",
  },
  itemImg: {
    height: "100%",
    width: "100%",
    resizeMode: "contain",
    alignSelf: "center",
  },
  itemButtonNameShimmer: {
    width: "100%",
    height: ScaleSize.spacing_semi_medium - 4,
    borderRadius: 20,
    marginTop: 8,
  },
  itemButtonName: {
    textAlign: "center",
    top: ScaleSize.spacing_very_small,
    fontFamily: AppFonts.regular,
    color: Colors.black,
    fontSize: TextFontSize.small_text - 2,
  },
  footerContainer: {
    width: "100%",
    flex: 1,
    paddingHorizontal: ScaleSize.spacing_medium,
    paddingTop: ScaleSize.spacing_medium,
  },
  announcementHeaderContainer: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  announcementHeaderTitleShimmer: {
    borderRadius: 15,
    height: ScaleSize.spacing_semi_medium - 4,
  },
  announcementHeaderTitle: {
    color: Colors.black,
    fontSize: TextFontSize.medium_text,
    fontFamily: AppFonts.medium,
  },
  seeAllbtnTextShimmer: {
    borderRadius: 15,
    width: isSmallDevice ? "30" : "40%",
    right: isSmallDevice ? 10 : null,
    height: ScaleSize.spacing_semi_medium - 4,
  },
  seeAllbtnText: {
    color: Colors.primary,
    fontSize: TextFontSize.medium_text - 4,
    fontFamily: AppFonts.medium,
  },
  seeAllbtn: {
    justifyContent: "center",
    alignItems: "center",
    paddingLeft: ScaleSize.spacing_large,
    height: ScaleSize.spacing_large * 1.2,
  },
  flatList: {
    flex: 1,
    paddingTop: ScaleSize.spacing_medium,
    width: "100%",
  },
  itemContainer: {
    justifyContent: "center",
    borderWidth: 0.5,
    borderColor: Colors.light_gray,
    borderRadius: ScaleSize.small_border_radius,
    width: "100%",
    marginBottom: ScaleSize.spacing_medium,
    padding: ScaleSize.spacing_semi_medium,
  },
  itemHeaderContainer: {
    flexDirection: "row",
    width: "100%",
    alignSelf: "flex-start",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  itemProfile: {
    height: ScaleSize.large_icon * 2,
    width: ScaleSize.large_icon * 2,
    resizeMode: "contain",
    backgroundColor: Colors.light_gray,
    borderRadius: 100,
    marginRight: ScaleSize.spacing_small,
  },
  itemUserNameText: {
    color: Colors.black,
    fontFamily: AppFonts.semi_bold,
    fontSize: TextFontSize.small_text - 1,
  },
  itemUserRoleText: {
    color: Colors.dark_gray,
    fontFamily: AppFonts.regular,
    fontSize: TextFontSize.small_text - 1,
  },
  itemDescriptionText: {
    color: Colors.black,
    fontFamily: AppFonts.regular,
    fontSize: TextFontSize.small_text - 1,
    marginVertical: ScaleSize.spacing_small,
  },
  itemFooterContainer: {
    flexDirection: "row",
    width: "100%",
    alignSelf: "flex-start",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  pdfIcon: {
    height: ScaleSize.large_icon * 1.7,
    width: ScaleSize.large_icon * 1.7,
    resizeMode: "contain",
    marginRight: ScaleSize.spacing_small,
  },
  pdfNameText: {
    color: Colors.dark_gray,
    fontFamily: AppFonts.regular,
    fontSize: TextFontSize.small_text - 3,
  },
  emptyContainer: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
    paddingHorizontal: ScaleSize.spacing_medium,
    paddingVertical: ScaleSize.spacing_extra_large * 1.5,
  },
  noAnnouncementsIcon: {
    height: ScaleSize.medium_image * 1.4,
    width: ScaleSize.medium_image * 1.4,
    resizeMode: "contain",
  },
  noAnnouncementsText: {
    color: Colors.dark_gray,
    fontFamily: AppFonts.regular,
    fontSize: TextFontSize.medium_text,
    marginTop: ScaleSize.spacing_small,
  },
});
