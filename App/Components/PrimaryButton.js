import { Image, StyleSheet, Text, TouchableOpacity } from "react-native";
import React from "react";
import { Colors, ScaleSize, TextFontSize, AppFonts } from "../Resources";

const PrimaryButton = (props) => {
  return (
    <TouchableOpacity
      disabled={props.isDisable}
      style={[
        styles.PrimaryBtn,
        {
          backgroundColor: props.isDisable
            ? Colors.disable_button
            : Colors.primary,
        },
      ]}
      {...props}
    >
      {props.isIcon === true ? (
        <Image source={props.source} style={props.iconStyle} />
      ) : null}
      <Text style={props.customStyle ? props.textStyle : styles.PrimaryBtnText}>
        {props.string}
      </Text>
    </TouchableOpacity>
  );
};

export default PrimaryButton;

const styles = StyleSheet.create({
  PrimaryBtn: {
    height: ScaleSize.spacing_large * 1.7,
    flex: 1,
    width: "100%",
    margin: ScaleSize.spacing_semi_medium,
    alignSelf: "center",
    borderRadius: ScaleSize.smallest_border_radius - 3,
    justifyContent: "center",
    alignItems: "center",
  },
  PrimaryBtnText: {
    fontFamily: AppFonts.medium,
    color: Colors.white,
    fontSize: TextFontSize.small_text,
  },
});
