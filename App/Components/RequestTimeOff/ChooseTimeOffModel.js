import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from "react-native";
import React, { useState } from "react";
import { TextFontSize } from "../../Resources/TextFontSize";
import { ScaleSize } from "../../Resources/ScaleSize";
import { AppFonts } from "../../Resources/AppFonts";
import { Colors } from "../../Resources/Colors";
import PrimaryButton from "../PrimaryButton";
const { width } = Dimensions.get("window");
const isSmallDevice = width <= 375;

const ChooseTimeOffModel = (props) => {
  const { string, data, popupOpen, closeModal } = props;
  const [selected, setIsSelected] = useState(false);

  const renderItem = ({ item, index }) => {
    var isSelected = item.key === selected;
    return (
      <TouchableOpacity
        style={styles.itemEmployeeTab}
        onPress={() => setIsSelected(item.key)}
      >
        <TouchableOpacity
          style={[
            styles.checkBox,
            {
              borderColor: isSelected ? Colors.primary : Colors.disable_button,
              backgroundColor: Colors.white,
            },
          ]}
        >
          {isSelected && <View style={styles.dot} />}
        </TouchableOpacity>
        <Text style={styles.itemEmployeeRole}>{item.role}</Text>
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
              <View style={styles.flatList}>
                <Text style={styles.noDataText}>No Data Found</Text>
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
            <View style={{ height: ScaleSize.spacing_extra_large * 1.2 }}>
              <PrimaryButton string={"Submit"} onPress={closeModal} />
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default ChooseTimeOffModel;

const styles = StyleSheet.create({
  modalBg: {
    flex: 1,
    width: "100%",
    justifyContent: "flex-end",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modal: {
    backgroundColor: Colors.white,
    width: "100%",
    flex: isSmallDevice ? 0.63 : 0.44,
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
    fontSize: TextFontSize.medium_text - 1,
    width: "100%",
    marginVertical: ScaleSize.spacing_medium,
  },
  checkBox: {
    height: ScaleSize.spacing_medium * 1.4,
    width: ScaleSize.spacing_medium * 1.4,
    borderRadius: 100,
    marginRight: ScaleSize.spacing_semi_medium,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
  },
  dot: {
    height: ScaleSize.very_small_icon + 2,
    width: ScaleSize.very_small_icon + 2,
    backgroundColor: Colors.primary,
    borderRadius: 100,
  },
  itemEmployeeTab: {
    width: "100%",
    justifyContent: "flex-start",
    alignItems: "center",
    alignSelf: "flex-start",
    flexDirection: "row",
    marginVertical: ScaleSize.spacing_very_small + 3,
  },
  itemEmployeeRole: {
    color: Colors.dark_gray,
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
});
