import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  Animated,
  Platform,
} from "react-native";
import {
  Colors,
  ScaleSize,
  Images,
  TextFontSize,
  AppFonts,
} from "../Resources";
import Utils from "../Helpers/Utils";
import Strings from "../Resources/Strings";

const Textinput = (props) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isSecureEntry, setIsSecuredEntry] = useState(props.secureTextEntry);

  const onFocus = () => {
    setIsFocused(true);
  };

  const onBlur = () => {
    if (props.value === "") {
      setIsFocused(false);
    }
  };

  const onChangeText = (text) => {
    if (Utils.isEmojis(text)) {
      const filteredText = Utils.emojiRegex(text);
      props.onChangeText(filteredText);
    } else {
      props.onChangeText(text);
    }
  };

  return (
    <>
      <Text style={styles.titleText}>
        {" "}
        {props.isRequired && <Text style={{ color: "red" }}>* </Text>}
        {props.title}
      </Text>
      <Animated.View
        style={[
          props.textInputTabStyle
            ? props.textInputTabStyle
            : [
                styles.container,
                {
                  backgroundColor: Colors.white,
                  borderColor: props.error ? Colors.red : Colors.disable_button,
                  paddingLeft: props.source ? ScaleSize.spacing_large : -5,
                  justifyContent: props.source ? "flex-start" : "center",
                },
              ],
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

        <TextInput
          {...props}
          style={[
            props.textInputStyle ? props.textInputStyle : styles.textInput,
            {
              color: props.customStyle
                ? props.customFont
                : isFocused || props.value
                ? props.isSecondary
                  ? Colors.black
                  : Colors.black
                : Colors.black,
              paddingRight: props.secureTextEntry
                ? ScaleSize.large_icon + ScaleSize.spacing_large
                : ScaleSize.spacing_medium,
              textAlignVertical: props.multiline ? "top" : "center",
              height:
                Platform.OS === "ios"
                  ? "100%"
                  : props.multiline
                  ? "100%"
                  : null,
            },
          ]}
          ref={props.refs}
          secureTextEntry={isSecureEntry}
          onFocus={onFocus}
          onBlur={onBlur}
          onChangeText={onChangeText}
        />

        {props.isOptional && !props.value ? (
          <Text
            style={[
              props.textInputTabStyle
                ? styles.customOptional
                : styles.optionalInputPlaceholder,
              { left: props.source ? 55 : 25 },
            ]}
            onPress={() => props.refs.current.focus()}
          >
            {props.placeholderText}{" "}
            <Text style={styles.optionalTextInline}>{t("optional")}</Text>
          </Text>
        ) : null}

        {props.isMultiOpional && !props.value ? (
          <Text
            style={[
              props.textInputTabStyle
                ? styles.customOptional
                : styles.optionalInputPlaceholder,
            ]}
            onPress={() => props.refs.current.focus()}
          >
            {props.placeholderText}{" "}
            <Text style={styles.optionalTextInline}>{Strings.optional}</Text>
          </Text>
        ) : null}

        {props.secureTextEntry ? (
          <TouchableOpacity
            {...props}
            onPress={() => {
              setIsSecuredEntry(!isSecureEntry);
            }}
            style={styles.hideBtn}
          >
            <Image
              style={[
                styles.hideIcon,
                { tintColor: props.error ? Colors.red : null },
              ]}
              source={isSecureEntry ? Images.hide_icon : Images.unhide_icon}
            />
          </TouchableOpacity>
        ) : null}
      </Animated.View>

      {props.error ? <Text style={styles.errorText}>{props.error}</Text> : null}
    </>
  );
};

export default Textinput;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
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
  textInput: {
    flex: 1,
    zIndex: -1,
    justifyContent: "center",
    alignItems: "center",
    textAlignVertical: "center",
    fontSize: TextFontSize.very_small_text - 1,
    fontFamily: AppFonts.regular,
    paddingLeft: ScaleSize.spacing_semi_medium,
  },
  hideBtn: {
    height: ScaleSize.large_icon,
    width: ScaleSize.large_icon,
    position: "absolute",
    right: ScaleSize.spacing_medium,
    justifyContent: "center",
    alignItems: "center",
  },
  hideIcon: {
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
  optionalInputPlaceholder: {
    fontSize: TextFontSize.very_small_text,
    fontFamily: AppFonts.semi_bold,
    position: "absolute",
    color: Colors.black,
  },
  optionalTextInline: {
    fontFamily: AppFonts.medium_italic,
    color: Colors.gray,
    fontSize: TextFontSize.extra_small_text,
  },
  customOptional: {
    bottom: 25,
    right: 173,
  },
});
