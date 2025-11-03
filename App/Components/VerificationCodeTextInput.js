import { StyleSheet, TextInput } from "react-native";
import { ScaleSize } from "../Resources/ScaleSize";
import { TextFontSize } from "../Resources/TextFontSize";
import { Colors } from "../Resources/Colors";
import { AppFonts } from "../Resources/AppFonts";
import { useState } from "react";

const VerificationCodeTextinput = (props) => {
  const [isFocused, setIsFocused] = useState(false);

  const onFocus = () => {
    setIsFocused(true);
  };

  const onBlur = () => {
    setIsFocused(false);
  };

  return (
    <TextInput
      {...props}
      style={[
        styles.textInput,
        {
          borderWidth: isFocused ? 2 : 1,
          borderColor: props.error
            ? Colors.red
            : isFocused
            ? Colors.primary
            : Colors.disable_button,
        },
      ]}
      ref={props.refs}
      onFocus={onFocus}
      onBlur={onBlur}
    />
  );
};

export default VerificationCodeTextinput;

const styles = StyleSheet.create({
  textInput: {
    flexGrow: 3,
    paddingVertical: 0,
    margin: ScaleSize.spacing_small,
    height: ScaleSize.spacing_large * 2,
    width: ScaleSize.spacing_large * 2,
    alignItems: "center",
    textAlign: "center",
    fontSize: TextFontSize.very_large_text - 5,
    textAlignVertical: "center",
    justifyContent: "flex-end",
    fontFamily: AppFonts.bold,
    color: Colors.black,
    borderRadius: ScaleSize.smallest_border_radius - 3,
  },
});
