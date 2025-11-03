import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";
import React from "react";
import { TextFontSize } from "../../Resources/TextFontSize";
import { ScaleSize } from "../../Resources/ScaleSize";
import { AppFonts } from "../../Resources/AppFonts";
import { Colors } from "../../Resources/Colors";
import { Images } from "../../Resources/Images";
import PrimaryButton from "../PrimaryButton";
import Strings from "../../Resources/Strings";

const { width } = Dimensions.get("window");
const isSmallDevice = width <= 375;

const RequestConfirmationModal = (props) => {
  const { string, popupOpen, closeModal } = props;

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
            <Image
              source={Images.calendar_image}
              style={styles.calendarImage}
            />
            <Text style={styles.headerText}>
              {Strings.your_request_for_time_off_has_been_received}
            </Text>
            <Text style={styles.descriptionText}>
              {Strings.now_just_wait_approval_from_your_team_lead}
            </Text>
            <View style={styles.primaryButtonContainer}>
              <PrimaryButton
                string={Strings.back_to_home}
                onPress={props.closeModal}
              />
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default RequestConfirmationModal;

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
    flex: isSmallDevice ? 0.62 : 0.5,
    zIndex: 1,
    borderTopLeftRadius: ScaleSize.primary_border_radius,
    borderTopRightRadius: ScaleSize.primary_border_radius,
    padding: ScaleSize.spacing_medium,
    justifyContent: "space-between",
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
    textAlign: "center",
  },
  descriptionText: {
    color: Colors.dark_gray,
    fontFamily: AppFonts.regular,
    fontSize: TextFontSize.small_text - 1,
    width: "100%",
    textAlign: "center",
  },
  checkBox: {
    height: ScaleSize.spacing_medium * 1.4,
    width: ScaleSize.spacing_medium * 1.4,
    borderRadius: ScaleSize.smallest_border_radius - 5,
    marginRight: ScaleSize.spacing_semi_medium,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
  },
  checkIcon: {
    height: ScaleSize.small_icon - 1,
    width: ScaleSize.small_icon - 1,
  },
  itemEmployeeTab: {
    width: "100%",
    justifyContent: "flex-start",
    alignItems: "center",
    alignSelf: "flex-start",
    flexDirection: "row",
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
  calendarImage: {
    height: ScaleSize.small_image * 1.8,
    width: ScaleSize.small_image * 1.8,
    resizeMode: "contain",
    alignSelf: "center",
    marginTop: ScaleSize.spacing_semi_medium,
  },
  primaryButtonContainer: {
    height: ScaleSize.spacing_extra_large * 1.2,
  },
});
