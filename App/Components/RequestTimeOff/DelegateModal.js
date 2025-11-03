import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  Image,
  FlatList,
} from "react-native";
import React from "react";
import { TextFontSize } from "../../Resources/TextFontSize";
import { ScaleSize } from "../../Resources/ScaleSize";
import { AppFonts } from "../../Resources/AppFonts";
import { Colors } from "../../Resources/Colors";
import { Images } from "../../Resources/Images";
import Strings from "../../Resources/Strings";

const DelegateModal = (props) => {
  const { string, data, popupOpen, closeModal } = props;

  const renderItem = ({ item, index }) => {
    return (
      <TouchableOpacity style={styles.itemEmployeeTab}>
        <Image source={item.profile} style={styles.itemEmployeeDp} />
        <View style={styles.itemEmployeeTextContainer}>
          <Text style={styles.itemEmployeeName}>{item.name}</Text>
          <Text style={styles.itemEmployeeRole}>{item.role}</Text>
        </View>
        <TouchableOpacity style={styles.arrowbutton}>
          <Image source={Images.enter_arrow_icon} style={styles.arrowIcon} />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };
  return (
    <View style={{ flex: 1 }}>
      <Modal
        animationType="slide"
        transparent={true}
        visible={popupOpen}
        onRequestClose={closeModal}
      >
        <TouchableOpacity
          style={styles.modalBg}
          activeOpacity={1}
          onPress={closeModal}
        >
          <View style={styles.modal}>
            <TouchableOpacity style={styles.topNotch} onPress={closeModal} />
            <Text style={styles.headerText}>{string}</Text>
            {data?.length === 0 ? (
              <View
                style={[
                  styles.flatList,
                  {
                    justifyContent: "center",
                    alignItems: "center",
                  },
                ]}
              >
                <Text style={styles.noDataText}>{Strings.no_data_found}</Text>
              </View>
            ) : (
              <FlatList
                contentContainerStyle={styles.flatList}
                data={data}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
                keyExtractor={(item, index) => index}
              />
            )}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default DelegateModal;

const styles = StyleSheet.create({
  modalBg: {
    flex: 1,
    width: "100%",
    justifyContent: "flex-end",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.7)",
  },
  modal: {
    backgroundColor: Colors.white,
    width: "100%",
    flex: 0.62,
    zIndex: 1,
    borderTopLeftRadius: ScaleSize.primary_border_radius,
    borderTopRightRadius: ScaleSize.primary_border_radius,
    padding: ScaleSize.spacing_medium,
    justifyContent: "center",
  },
  topNotch: {
    alignSelf: "center",
    width: "15%",
    backgroundColor: Colors.disable_button,
    borderRadius: 100,
    height: 5,
  },
  headerText: {
    color: Colors.black,
    fontFamily: AppFonts.semi_bold,
    fontSize: TextFontSize.medium_text - 3,
    width: "100%",
    marginTop: ScaleSize.spacing_large,
    marginBottom: ScaleSize.spacing_small,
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
    backgroundColor: Colors.light_gray,
    borderRadius: 100,
    resizeMode: "contain",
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
  flatList: {
    flexGrow: 1,
    width: "100%",
  },
  noDataText: {
    color: Colors.light_gray,
    alignSelf: "center",
    textAlign: "center",
    fontFamily: AppFonts.medium,
    fontSize: TextFontSize.medium_text,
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
