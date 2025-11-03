import { ImageBackground, SafeAreaView, StyleSheet, View } from "react-native";
import React, { useState } from "react";
import { Colors } from "../../Resources/Colors";
import { Images } from "../../Resources/Images";
import Header from "../../Components/Header";
import { ScaleSize } from "../../Resources/ScaleSize";
import MaterialTabNavigator from "../../Navigators/MaterialTabNavigator";
import SearchBar from "../../Components/AbsenceManagement/SearchBar";
import FilterModal from "../../Components/AbsenceManagement/FilterModal";
import Strings from "../../Resources/Strings";

const AbsenceManagementScreen = ({ navigation, route }) => {
  const [popupOpen, setPopupOpen] = useState(false);
  const data = [
    { key: 1, role: Strings.product_manager },
    { key: 2, role: Strings.UI_UX_designer },
    { key: 3, role: Strings.product_manager },
    { key: 4, role: Strings.fullstack_developer },
  ];

  return (
    <SafeAreaView style={{ flex: 1 }} removeClippedSubviews={false}>
      <ImageBackground
        source={Images.homescreen_bg}
        style={styles.headerContainer}
      >
        <Header
          title={Strings.absence_management}
          goBack={() => navigation.goBack()}
        />
      </ImageBackground>

      <View style={styles.container} removeClippedSubviews={false}>
        <View style={styles.searchBarContainer}>
          <SearchBar
            placeholder={Strings.search_here}
            placeholderTextColor={Colors.light_gray}
            source={Images.search_icon}
            onFilterPress={() => setPopupOpen(true)}
          />
        </View>
        <MaterialTabNavigator />
        {popupOpen && (
          <FilterModal
            string={Strings.filter_by_role}
            data={data}
            popupOpen={popupOpen}
            closeModal={() => setPopupOpen(false)}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default AbsenceManagementScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: Colors.white,
    paddingHorizontal: ScaleSize.spacing_medium,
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
  searchBarContainer: {
    height: ScaleSize.spacing_extra_large * 1.1,
    marginTop: ScaleSize.spacing_medium,
  },
});
