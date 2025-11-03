import React from "react";
import { StyleSheet, Text, Image, TouchableOpacity } from "react-native";
import {
  Colors,
  ScaleSize,
  Images,
  TextFontSize,
  AppFonts,
} from "../../Resources";

const RequestTimeOffButton = (props) => {
  return (
    <>
      <Text style={styles.titleText}>
        {" "}
        {props.isRequired && <Text style={{ color: "red" }}>* </Text>}
        {props.title}
      </Text>
      <TouchableOpacity
        onPress={props.onPress}
        style={[
          styles.container,
          {
            borderColor: props.error ? Colors.red : Colors.disable_button,
            paddingLeft: props.source ? ScaleSize.spacing_large : -5,
            justifyContent: props.source ? "flex-start" : "center",
          },
        ]}
      >
        {props.source ? (
          <Image
            style={[
              styles.iconContainerStyle,
              {
                tintColor: props.error ? Colors.red : null,
              },
            ]}
            source={props.source}
          />
        ) : null}

        <Text style={styles.mainText}>
          {props.value ? props.value : props.placeholder}
        </Text>

        <TouchableOpacity {...props} style={styles.arrowBtn}>
          <Image
            style={[
              styles.arrowIcon,
              { tintColor: props.error ? Colors.red : null },
            ]}
            source={Images.dropdown_arrow_icon}
          />
        </TouchableOpacity>
      </TouchableOpacity>

      {props.error ? <Text style={styles.errorText}>{props.error}</Text> : null}
    </>
  );
};

export default RequestTimeOffButton;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: Colors.white,
    height: ScaleSize.spacing_large * 1.9,
    marginVertical: ScaleSize.spacing_small * 1.2,
    borderRadius: ScaleSize.smallest_border_radius - 3,
    borderWidth: ScaleSize.primary_border_width,
    borderColor: Colors.primary,
    borderWidth: 1,
    alignItems: "center",
  },
  titleText: {
    fontFamily: AppFonts.regular,
    color: Colors.black,
    fontSize: TextFontSize.small_text,
    marginTop: ScaleSize.spacing_small,
  },
  iconContainerStyle: {
    width: ScaleSize.large_icon - 3,
    height: ScaleSize.large_icon - 3,
    left: ScaleSize.spacing_medium - 3,
    resizeMode: "contain",
    position: "absolute",
  },
  mainText: {
    flex: 1,
    zIndex: -1,
    justifyContent: "center",
    alignItems: "center",
    textAlignVertical: "center",
    fontSize: TextFontSize.very_small_text - 1,
    fontFamily: AppFonts.regular,
    paddingLeft: ScaleSize.spacing_semi_medium,
  },
  arrowBtn: {
    height: ScaleSize.large_icon,
    width: ScaleSize.large_icon,
    position: "absolute",
    right: ScaleSize.spacing_medium,
    justifyContent: "center",
    alignItems: "center",
  },
  arrowIcon: {
    position: "absolute",
    width: ScaleSize.large_icon - 3,
    height: ScaleSize.large_icon - 3,
    resizeMode: "contain",
    tintColor: Colors.primary,
  },
  errorText: {
    fontFamily: AppFonts.regular,
    color: Colors.red,
    fontSize: TextFontSize.small_text - 2,
    marginHorizontal: ScaleSize.spacing_small,
    marginBottom: ScaleSize.spacing_medium,
    alignSelf: "flex-start",
  },
});
