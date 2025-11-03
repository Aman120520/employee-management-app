import {
  ActivityIndicator,
  FlatList,
  Image,
  ImageBackground,
  RefreshControl,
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
import { Images } from "../../Resources/Images";
import Header from "../../Components/Header";
import EmployeeModal from "../../Components/Employee/EmployeeModal";
import {
  GetAllEmployeeList,
  GetAwayFromOffice,
  GetScheduledToday,
} from "../../Actions/EmployeeAction";
import Strings from "../../Resources/Strings";

const EmployeeScreen = ({ navigation, route }) => {
  const {
    isLoading,
    scheduledUserData,
    awayFromOfcUserData,
    allEmployeesData,
    employeeListLoading,
    employeeListPage,
    employeeListTotalPage,
  } = useSelector((state) => state.Employee);
  const dispatch = useDispatch();
  const [popupOpen, setPopupOpen] = useState(false);
  const [isAway, setIsAway] = useState(false);
  const [refreshingData, setRefreshingData] = useState(false);

  useEffect(() => {
    if (Utils.isNetworkConnected()) {
      dispatch(GetScheduledToday());
      dispatch(GetAwayFromOffice());
      getUsers(1);
    }
  }, []);

  const getUsers = async (page) => {
    try {
      if (await Utils.isNetworkConnected()) {
        var body = {
          page: page,
        };
        dispatch(
          GetAllEmployeeList(body, async (data, isSuccess) => {
            if (isSuccess) {
              setRefreshingData(false);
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

  const renderItem = ({ item, index }) => {
    return (
      <TouchableOpacity style={styles.itemEmployeeTab}>
        <Image
          source={{ uri: item.profile_picture_thumb }}
          style={styles.itemEmployeeDp}
        />
        <View style={styles.itemEmployeeTextContainer}>
          <Text style={styles.itemEmployeeName}>
            {item.first_name + " " + item.last_name}
          </Text>
          <Text style={styles.itemEmployeeRole}>{item.role}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const handleEndReached = () => {
    if (
      allEmployeesData?.length > 0 &&
      employeeListPage < employeeListTotalPage
    ) {
      getUsers(employeeListPage + 1);
    } else {
      null;
    }
  };

  /////////// Function for refresh //////////
  const refresh = () => {
    setRefreshingData(true);
    getUsers(1);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ImageBackground
        source={Images.homescreen_bg}
        style={styles.headerContainer}
      >
        <Header title={"Employees"} goBack={() => navigation.goBack()} />
      </ImageBackground>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <StatusBar backgroundColor={Colors.black} barStyle={"light-content"} />

        <View style={styles.mainContainer}>
          {scheduledUserData?.length !== 0 && (
            <>
              <View>
                <Text style={styles.questionText}>
                  {Strings.whos_scheduled_today}{" "}
                </Text>
                <View style={styles.horizontalUserContainer}>
                  <View style={styles.horizontalUserTab}>
                    {scheduledUserData?.map((item, index) => {
                      return (
                        <TouchableOpacity
                          key={item.id}
                          style={styles.itemUserBtn}
                          onPress={() => {
                            setIsAway(false);
                            setPopupOpen(true);
                          }}
                        >
                          <Image
                            style={styles.itemUserDp}
                            source={{ uri: item.profile_picture_thumb }}
                          />
                          <Text
                            style={styles.itemUserNameText}
                            numberOfLines={1}
                          >
                            {item.first_name +
                              " " +
                              item.middle_name +
                              " " +
                              item.last_name}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                  <TouchableOpacity
                    style={styles.enterBtn}
                    onPress={() => {
                      setIsAway(false);
                      setPopupOpen(true);
                    }}
                  >
                    <Image
                      source={Images.enter_arrow_icon}
                      style={styles.enterBtnIcon}
                    />
                  </TouchableOpacity>
                </View>
              </View>
              <View style={styles.seprator} />
            </>
          )}
          {awayFromOfcUserData?.length !== 0 && (
            <>
              <View>
                <Text style={styles.questionText}>
                  {Strings.away_from_office}
                </Text>
                <View style={styles.horizontalUserContainer}>
                  <View style={styles.horizontalUserTab}>
                    {awayFromOfcUserData.map((item, index) => {
                      return (
                        <TouchableOpacity
                          key={item.id}
                          style={styles.itemUserBtn}
                          onPress={() => {
                            setIsAway(true);
                            setPopupOpen(true);
                          }}
                        >
                          <Image
                            style={styles.itemUserDp}
                            source={{ uri: item.profile_picture_thumb }}
                          />
                          <Text
                            style={styles.itemUserNameText}
                            numberOfLines={1}
                          >
                            {item.first_name +
                              " " +
                              item.middle_name +
                              " " +
                              item.last_name}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                  <TouchableOpacity
                    style={styles.enterBtn}
                    onPress={() => {
                      setIsAway(true);
                      setPopupOpen(true);
                    }}
                  >
                    <Image
                      source={Images.enter_arrow_icon}
                      style={styles.enterBtnIcon}
                    />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.seprator} />
            </>
          )}

          <Text style={styles.allEmployeesTitle}>
            {Strings.all_employees} (58)
          </Text>
          <FlatList
            contentContainerStyle={styles.flatList}
            showsVerticalScrollIndicator={false}
            data={allEmployeesData}
            renderItem={renderItem}
            onEndReached={() => handleEndReached()}
            refreshControl={
              <RefreshControl refreshing={refreshingData} onRefresh={refresh} />
            }
            ListFooterComponent={() =>
              employeeListPage > 1 &&
              employeeListLoading && (
                <ActivityIndicator
                  animating
                  size={ScaleSize.spacing_medium * 2}
                  color={Colors.primary}
                />
              )
            }
            keyExtractor={(item, index) => index.toString()}
          />
        </View>
        <EmployeeModal
          string={
            isAway ? Strings.away_from_office : Strings.whos_scheduled_today
          }
          data={isAway ? awayFromOfcUserData : scheduledUserData}
          popupOpen={popupOpen}
          closeModal={() => setPopupOpen(false)}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default EmployeeScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: Colors.white,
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
  mainContainer: {
    padding: ScaleSize.spacing_medium,
    flex: 1,
    width: "100%",
  },
  horizontalUserContainer: {
    flexDirection: "row",
    width: "100%",
    alignItems: "center",
    justifyContent: "space-between",
  },
  horizontalUserTab: {
    flexDirection: "row",
    width: "80%",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  seprator: {
    width: "110%",
    height: 4,
    right: ScaleSize.spacing_medium,
    backgroundColor: Colors.border,
    marginBottom: ScaleSize.spacing_small,
  },
  questionText: {
    color: Colors.black,
    fontFamily: AppFonts.medium,
    fontSize: TextFontSize.medium_text - 3,
  },
  itemUserBtn: {
    justifyContent: "center",
    alignItems: "center",
    marginRight: ScaleSize.spacing_semi_medium,
    width: ScaleSize.spacing_extra_large * 1.3,
    paddingVertical: ScaleSize.spacing_medium,
  },
  itemUserDp: {
    height: ScaleSize.large_icon * 2.3,
    width: ScaleSize.large_icon * 2.3,
    resizeMode: "contain",
    borderRadius: 100,
    backgroundColor: Colors.light_gray,
  },
  itemUserNameText: {
    color: Colors.new_gray,
    fontFamily: AppFonts.regular,
    textAlign: "center",
    marginTop: ScaleSize.spacing_semi_medium,
    width: "100%",
  },
  enterBtn: {
    paddingVertical: ScaleSize.spacing_large,
  },
  enterBtnIcon: {
    height: ScaleSize.medium_icon * 1.5,
    width: ScaleSize.medium_icon * 1.5,
    tintColor: Colors.new_gray,
    resizeMode: "contain",
  },
  allEmployeesTitle: {
    color: Colors.black,
    fontFamily: AppFonts.medium,
    fontSize: TextFontSize.medium_text - 1,
  },
  flatList: {
    flex: 1,
    backgroundColor: Colors.white,
    width: "100%",
    marginTop: ScaleSize.spacing_semi_medium,
  },
  itemEmployeeTab: {
    width: "100%",
    justifyContent: "flex-start",
    alignItems: "center",
    alignSelf: "flex-start",
    flexDirection: "row",
    marginVertical: ScaleSize.spacing_very_small + 3,
  },
  itemEmployeeDp: {
    height: ScaleSize.large_icon * 2.3,
    width: ScaleSize.large_icon * 2.3,
    resizeMode: "contain",
    borderRadius: 100,
    backgroundColor: Colors.light_gray,
    marginRight: ScaleSize.spacing_semi_medium,
  },
  itemEmployeeName: {
    color: Colors.black,
    fontFamily: AppFonts.regular,
    fontSize: TextFontSize.small_text,
  },
  itemEmployeeRole: {
    color: Colors.light_gray,
    fontFamily: AppFonts.regular,
    fontSize: TextFontSize.small_text - 1,
  },
});
