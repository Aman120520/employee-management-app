import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { Colors, ScaleSize, TextFontSize, AppFonts } from "../Resources";
import { Images } from "../Resources/Images";
import Strings from "../Resources/Strings";

const DocumentDilog = (props) => {
  return (
    <View style={[styles.container, { width: props.width }]}>
      <Text style={styles.titleText}>{props.title}</Text>
      <Text style={styles.attachFileText}>
        {props.size ? props.size : Strings.attach_file}
      </Text>
      <View>
        {props.source && (
          <TouchableOpacity style={styles.closeBtn} onPress={props.onClose}>
            <Image source={Images.close_icon} style={styles.closeIcon} />
          </TouchableOpacity>
        )}
        {props.isMuliple ? (
          <View
            style={{
              width: "105%",
              right: 5,
              flexWrap: "wrap",
              paddingVertical: ScaleSize.spacing_small,
              justifyContent: "flex-start",
              alignItems: "center",
              flexDirection: "row",
            }}
          >
            {props.data.map((image, index) => (
              <View style={styles.selectedImageTab} key={index}>
                <Image
                  source={{ uri: image.path }}
                  style={styles.selectedImage}
                />
              </View>
            ))}

            <TouchableOpacity
              style={styles.documentPickButton}
              onPress={props.onPress}
            >
              {props.source ? (
                <Image
                  source={
                    props.source !== null
                      ? { uri: props.source }
                      : Images.add_icon
                  }
                  style={styles.image}
                />
              ) : (
                <Image source={Images.add_icon} style={styles.addIcon} />
              )}
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.documentPickButton}
            onPress={props.onPress}
          >
            {props.source ? (
              <Image
                source={
                  props.source !== null
                    ? { uri: props.source }
                    : Images.add_icon
                }
                style={styles.image}
              />
            ) : (
              <Image source={Images.add_icon} style={styles.addIcon} />
            )}
          </TouchableOpacity>
        )}
      </View>
      {props.error === true && <Text style={styles.errorText}>Required</Text>}
    </View>
  );
};

export default DocumentDilog;

const styles = StyleSheet.create({
  container: {
    alignItems: "flex-start",
    marginVertical: ScaleSize.spacing_small,
    justifyContent: "center",
  },
  titleText: {
    color: Colors.black,
    fontFamily: AppFonts.regular,
    fontSize: TextFontSize.small_text - 1,
  },
  attachFileText: {
    color: Colors.light_gray,
    marginVertical: ScaleSize.spacing_very_small - 2,
    fontFamily: AppFonts.regular,
    fontSize: TextFontSize.small_text - 2,
  },
  documentPickButton: {
    justifyContent: "center",
    alignItems: "center",
    height: ScaleSize.small_image - 4,
    width: ScaleSize.small_image - 4,
    margin: ScaleSize.spacing_small,
    // marginVertical: ScaleSize.spacing_small,
  },
  addIcon: {
    height: "100%",
    width: "100%",
    resizeMode: "contain",
  },
  image: {
    height: "100%",
    width: "100%",
    resizeMode: "cover",
    overflow: "hidden",
    borderRadius: ScaleSize.smallest_border_radius,
  },
  closeBtn: {
    position: "absolute",
    zIndex: 1,
    top: 0,
    right: -ScaleSize.font_spacing,
    backgroundColor: Colors.primary,
    borderRadius: ScaleSize.spacing_small,
    padding: 2,
    height: ScaleSize.small_icon * 1.3,
    width: ScaleSize.small_icon * 1.3,
  },
  closeIcon: {
    height: "100%",
    width: "100%",
    resizeMode: "contain",
    tintColor: Colors.white,
  },
  errorText: {
    fontFamily: AppFonts.regular,
    color: Colors.red,
    fontSize: TextFontSize.small_text - 2,
    marginHorizontal: ScaleSize.spacing_medium,
    alignSelf: "flex-start",
  },
  selectedImageTab: {
    justifyContent: "center",
    alignItems: "center",
    height: ScaleSize.small_image - 4,
    width: ScaleSize.small_image - 4,
    // margin: ScaleSize.spacing_very_small,
    margin: ScaleSize.spacing_small,
  },
  selectedImage: {
    height: "100%",
    width: "100%",
    resizeMode: "cover",
    overflow: "hidden",
    borderRadius: ScaleSize.smallest_border_radius,
  },
});
