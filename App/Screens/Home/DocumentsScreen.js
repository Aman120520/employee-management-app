import {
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
import React, { useEffect } from "react";
import { Colors } from "../../Resources/Colors";
import { AppFonts } from "../../Resources/AppFonts";
import { TextFontSize } from "../../Resources/TextFontSize";
import { ScaleSize } from "../../Resources/ScaleSize";
import { useDispatch, useSelector } from "react-redux";
import Utils from "../../Helpers/Utils";
import { Images } from "../../Resources/Images";
import { createShimmerPlaceholder } from "react-native-shimmer-placeholder";
import LinearGradient from "react-native-linear-gradient";
import Header from "../../Components/Header";
import { getDocuments } from "../../Actions/HomeAction";
import Strings from "../../Resources/Strings";

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const DocumentsScreen = ({ navigation, route }) => {
  const { isLoading, documentsData } = useSelector((state) => state.Home);
  const dispatch = useDispatch();

  useEffect(() => {
    getDocumentsData();
  }, []);

  async function getDocumentsData() {
    if (await Utils.isNetworkConnected()) {
      var body = {
        page: 1,
      };
      dispatch(
        getDocuments(body, async (data, isSuccess) => {
          if (isSuccess) {
          } else {
            alert("Something Went Wrong");
          }
        })
      );
    }
  }

  const renderItem = ({ item, index }) => {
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
        <View style={styles.itemFooterContainer}>
          <ShimmerPlaceholder
            shimmerColors={Colors.shimmer}
            visible={!isLoading}
            style={isLoading && styles.itemUserNameTextShimmer}
          >
            <Text style={styles.itemUserNameText}>{item.document_name}</Text>
          </ShimmerPlaceholder>
          <ShimmerPlaceholder
            shimmerColors={Colors.shimmer}
            visible={!isLoading}
            style={[styles.pdfIcon, { borderRadius: isLoading && 100 }]}
          >
            <Image style={styles.pdfIcon} source={Images.pdf} />
          </ShimmerPlaceholder>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ImageBackground
        source={Images.homescreen_bg}
        style={styles.headerContainer}
      >
        <Header title={Strings.documents} goBack={() => navigation.goBack()} />
      </ImageBackground>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <StatusBar backgroundColor={Colors.black} barStyle={"light-content"} />

        <View style={styles.footerContainer}>
          {documentsData?.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Image
                style={styles.noAnnouncementsIcon}
                source={Images.big_search_icon}
              />
              <Text style={styles.noAnnouncementsText}>
                {Strings.no_documents_yet}
              </Text>
            </View>
          ) : (
            <FlatList
              contentContainerStyle={styles.flatList}
              showsVerticalScrollIndicator={false}
              data={documentsData}
              renderItem={renderItem}
              keyExtractor={(item, index) => index}
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DocumentsScreen;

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
  footerContainer: {
    width: "100%",
    flex: 1,
    paddingHorizontal: ScaleSize.spacing_medium,
    paddingTop: ScaleSize.spacing_medium,
  },
  flatList: {
    flex: 1,
    width: "100%",
  },
  itemContainer: {
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 0.5,
    borderColor: Colors.light_gray,
    borderRadius: ScaleSize.small_border_radius,
    width: "100%",
    marginBottom: ScaleSize.spacing_medium,
    padding: ScaleSize.spacing_semi_medium,
  },
  itemUserNameTextShimmer: {
    borderRadius: 15,
    height: ScaleSize.spacing_semi_medium - 4,
    marginBottom: ScaleSize.spacing_very_small,
  },
  itemUserNameText: {
    color: Colors.black,
    width: "100%",
    fontFamily: AppFonts.semi_bold,
    fontSize: TextFontSize.small_text - 1,
  },
  itemFooterContainer: {
    flexDirection: "row",
    width: "100%",
    alignSelf: "flex-start",
    alignItems: "center",
    justifyContent: "space-between",
  },
  pdfIcon: {
    height: ScaleSize.large_icon * 1.5,
    width: ScaleSize.large_icon * 1.5,
    resizeMode: "contain",
    marginRight: ScaleSize.spacing_small,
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
