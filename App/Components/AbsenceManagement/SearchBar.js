import React, { useState } from "react";
import {
  StyleSheet,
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
} from "../../Resources";
import Utils from "../../Helpers/Utils";

const SearchBar = (props) => {
  const [isFocused, setIsFocused] = useState(false);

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
      <Animated.View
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

        <TextInput
          {...props}
          style={[
            styles.textInput,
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
          onFocus={onFocus}
          onBlur={onBlur}
          onChangeText={onChangeText}
        />

        <TouchableOpacity
          {...props}
          onPress={() => {
            props.onFilterPress();
          }}
          style={styles.filterBtn}
        >
          <Image
            style={[
              styles.filterIcon,
              { tintColor: props.error ? Colors.red : null },
            ]}
            source={Images.filter_icon}
          />
        </TouchableOpacity>
      </Animated.View>
    </>
  );
};

export default SearchBar;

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
    backgroundColor: Colors.white,
    alignItems: "center",
  },
  iconContainerStyle: {
    width: ScaleSize.large_icon - 2,
    height: ScaleSize.large_icon - 2,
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
    fontSize: TextFontSize.very_small_text + 1,
    fontFamily: AppFonts.regular,
    paddingLeft: ScaleSize.spacing_medium,
  },
  filterBtn: {
    height: ScaleSize.large_icon,
    width: ScaleSize.large_icon,
    position: "absolute",
    right: 0,
    justifyContent: "center",
    alignItems: "center",
    padding: ScaleSize.spacing_large,
  },
  filterIcon: {
    position: "absolute",
    width: ScaleSize.large_icon - 3,
    height: ScaleSize.large_icon - 3,
    resizeMode: "contain",
    tintColor: Colors.primary,
  },
});
