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
import Strings from "../Resources/Strings";
import { Images } from "../Resources/Images";
import { TextFontSize } from "../Resources/TextFontSize";
import { ScaleSize } from "../Resources/ScaleSize";
import { AppFonts } from "../Resources/AppFonts";
import { Colors } from "../Resources/Colors";
const { width } = Dimensions.get("window");
const isSmallDevice = width <= 375;

const ImagePickerDilouge = (props) => {
  const { popupOpen, handlePopup, handleTakePicture, handleChooseFromGallery } =
    props;

  return (
    <Modal animationType="slide" transparent={true} visible={popupOpen}>
      <TouchableOpacity
        activeOpacity={1}
        style={styles.modalBg}
        onPress={handlePopup}
      >
        <View style={styles.modal}>
          <TouchableOpacity style={styles.topNotch} onPress={handlePopup} />
          <View style={styles.modalTopBar}>
            <Text style={styles.headerText}>{Strings.attach_file}</Text>
          </View>

          <View style={styles.optionArea}>
            <TouchableOpacity
              style={styles.options}
              onPress={handleTakePicture}
            >
              <Image source={Images.camera_icon} style={styles.cameraIcon} />
              <Text style={styles.takePictureBtnText}>
                {Strings.open_camera}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.options}
              onPress={handleChooseFromGallery}
            >
              <Image source={Images.gallery_icon} style={styles.galleryIcon} />
              <Text style={styles.uploadBtnText}>{Strings.upload_photos}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

export default ImagePickerDilouge;

const styles = StyleSheet.create({
  takePictureBtnText: {
    fontSize: TextFontSize.extra_small_text + 1,
    marginTop: ScaleSize.spacing_very_small,
    fontFamily: AppFonts.regular,
    color: Colors.dark_gray,
  },
  uploadBtnText: {
    marginTop: ScaleSize.spacing_very_small,
    fontSize: TextFontSize.extra_small_text + 1,
    fontFamily: AppFonts.regular,
    color: Colors.dark_gray,
  },
  topNotch: {
    alignSelf: "center",
    width: "10%",
    backgroundColor: Colors.disable_button,
    borderRadius: 100,
    height: 5,
  },
  modalBg: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modal: {
    backgroundColor: Colors.white,
    width: "100%",
    flex: isSmallDevice ? 0.32 : 0.25,
    borderTopLeftRadius: ScaleSize.small_border_radius * 1.5,
    borderTopRightRadius: ScaleSize.small_border_radius * 1.5,
    paddingHorizontal: ScaleSize.spacing_medium,
    paddingBottom: ScaleSize.spacing_medium,
    justifyContent: "center",
    alignItems: "center",
  },
  headerText: {
    fontFamily: AppFonts.semi_bold,
    fontSize: TextFontSize.semi_medium_text - 2,
    alignSelf: "flex-start",
    marginBottom: ScaleSize.spacing_small,
    color: Colors.black,
  },
  galleryIcon: {
    height: ScaleSize.large_icon,
    width: ScaleSize.large_icon,
    resizeMode: "contain",
    marginBottom: ScaleSize.spacing_small,
  },
  cameraIcon: {
    height: ScaleSize.large_icon,
    width: ScaleSize.large_icon,
    resizeMode: "contain",
    marginBottom: ScaleSize.spacing_small,
  },
  optionArea: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  options: {
    width: "40%",
    borderWidth: 0.5,
    borderColor: Colors.disable_button,
    paddingVertical: ScaleSize.spacing_semi_large,
    margin: ScaleSize.spacing_minimum + 1,
    marginHorizontal: ScaleSize.spacing_small,
    borderRadius: ScaleSize.small_border_radius,
    justifyContent: "center",
    alignItems: "center",
  },
  modalTopBar: {
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
    width: "100%",
    paddingVertical: ScaleSize.spacing_small,
    borderRadius: ScaleSize.small_border_radius,
  },
});
