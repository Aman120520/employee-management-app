import {
  ActivityIndicator,
  FlatList,
  Image,
  ImageBackground,
  Linking,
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
import { officeAnnouncements } from "../../Actions/HomeAction";
import Strings from "../../Resources/Strings";

const OfficeAnnouncementScreen = ({ navigation, route }) => {
  const {
    officeAnnouncementsData,
    announcementsLoading,
    announcementsPage,
    announcementsTotalPage,
  } = useSelector((state) => state.Home);
  const dispatch = useDispatch();
  const [refreshingData, setRefreshingData] = useState(false);

  useEffect(() => {
    getAnnouncementsData(1);
  }, []);

  const getAnnouncementsData = async (page) => {
    if (await Utils.isNetworkConnected()) {
      var body = {
        page: page,
      };
      dispatch(
        officeAnnouncements(body, async (data, isSuccess) => {
          if (isSuccess) {
            setRefreshingData(false);
          } else {
            alert("Something Went Wrong");
          }
        })
      );
    }
  };

  const handleEndReached = () => {
    if (
      officeAnnouncementsData?.length > 0 &&
      announcementsPage < announcementsTotalPage
    ) {
      getAnnouncementsData(announcementsPage + 1);
    } else {
      null;
    }
  };

  /////////// Function for refresh //////////
  const refresh = () => {
    setRefreshingData(true);
    getAnnouncementsData(1);
  };

  const renderItem = ({ item, index }) => {
    const url = item.attachment_file;
    const fileName = url.substring(url.lastIndexOf("/") + 1);
    return (
      <TouchableOpacity
        style={styles.itemContainer}
        onPress={() => {
          if (item.attachment_type === 1) {
            navigation.navigate("HomeNavigator", {
              screen: "WebViewScreen",
              params: { source: item.attachment_file },
            });
          } else {
            Linking.openURL(item.attachment_file);
          }
        }}
      >
        <View style={styles.itemHeaderContainer}>
          <Image
            style={styles.itemProfile}
            source={{ uri: item.profile_picture_thumb }}
          />
          <View style={styles.itemUserDetailContainer}>
            <Text style={styles.itemUserNameText}>{item.full_name}</Text>
          </View>
        </View>
        <Text style={styles.itemDescriptionText}>{item.description}</Text>
        <View style={styles.itemFooterContainer}>
          <Image style={styles.pdfIcon} source={Images.pdf} />
          <Text style={styles.pdfNameText}>{fileName}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView>
      <ImageBackground
        source={Images.homescreen_bg}
        style={styles.headerContainer}
      >
        <Header
          title={Strings.office_announcements}
          goBack={() => navigation.goBack()}
        />
      </ImageBackground>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <StatusBar backgroundColor={Colors.black} barStyle={"light-content"} />
        <View style={styles.footerContainer}>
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
              data={officeAnnouncementsData}
              renderItem={renderItem}
              onEndReached={() => handleEndReached()}
              removeClippedSubviews={false}
              refreshControl={
                <RefreshControl
                  refreshing={refreshingData}
                  onRefresh={refresh}
                />
              }
              ListFooterComponent={() =>
                announcementsPage > 1 &&
                announcementsLoading && (
                  <ActivityIndicator
                    animating
                    size={ScaleSize.spacing_medium * 2}
                    color={Colors.primary}
                  />
                )
              }
              keyExtractor={(item, index) => index}
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default OfficeAnnouncementScreen;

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
  usernameText: {
    color: Colors.white,
    fontSize: TextFontSize.small_text - 1,
    fontFamily: AppFonts.semi_bold,
    bottom: ScaleSize.font_spacing + 2,
  },
  footerContainer: {
    width: "100%",
    justifyContent: "center",
    flex: 1,
    paddingHorizontal: ScaleSize.spacing_medium,
    paddingTop: ScaleSize.spacing_medium,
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
    paddingBottom: ScaleSize.spacing_extra_large * 1.2,
    width: "100%",
  },
  itemContainer: {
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
