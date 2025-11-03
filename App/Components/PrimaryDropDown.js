import { StyleSheet, View, Text, Image } from "react-native";
import React from "react";
import SelectDropdown from "react-native-select-dropdown";
import { ScaleSize } from "../Resources/ScaleSize";
import { Colors } from "../Resources/Colors";
import { TextFontSize } from "../Resources/TextFontSize";
import { AppFonts } from "../Resources/AppFonts";
import { Images } from "../Resources/Images";

const PrimaryDropDown = (props) => {
  /////////////// States //////////////
  const {
    data,
    onSelect,
    renderItem,
    error,
    value,
    disabled,
    string,
    source,
    isForEdit,
    isCustom,
  } = props;

  const renderPickupCityDropDownButton = (selectedItem) => {
    return (
      <View style={styles.dropSelectedItemContainer(source)}>
        {isForEdit ? (
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={[
              styles.dropDownSelectedItemText(source),
              { color: selectedItem || value ? Colors.primary : Colors.black },
            ]}
          >
            {isCustom === true ? string : renderItem(selectedItem) || value}
          </Text>
        ) : (
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={[
              styles.dropDownSelectedItemText(source),
              {
                color: selectedItem || value ? Colors.black : Colors.black,
              },
            ]}
          >
            {isCustom === true ? string : renderItem(selectedItem) || string}
          </Text>
        )}

        <Image
          source={Images.dropdown_arrow_icon}
          style={[
            styles.dropDownIcon,
            { tintColor: error ? Colors.red : Colors.dark_gray },
          ]}
        />
      </View>
    );
  };

  const renderPickupCityDropDownItem = (item, index) => {
    return (
      <View key={index} style={styles.dropDownMenuStyle}>
        <Text style={styles.dropDownMenuText}>{renderItem(item)}</Text>
      </View>
    );
  };

  return (
    <>
      <View
        style={[
          styles.dropDownTab,
          {
            backgroundColor: value ? Colors.textinput_low_opacity : null,
            borderColor: error ? Colors.red : Colors.light_gray,
          },
        ]}
      >
        {source ? (
          <Image
            source={source}
            style={[
              styles.genderTabIcon,
              { tintColor: error ? Colors.red : Colors.dark_gray },
            ]}
          />
        ) : null}

        <SelectDropdown
          style={{ flex: 1, width: "100%" }}
          data={data}
          value={props.selectedId}
          onSelect={onSelect}
          defaultButtonText={value}
          renderButton={(selectedItem) =>
            renderPickupCityDropDownButton(selectedItem)
          }
          renderItem={(item, index) =>
            renderPickupCityDropDownItem(item, index)
          }
          showsVerticalScrollIndicator={true}
          disabled={disabled}
          disableAutoScroll={false}
          dropdownStyle={{
            ...styles.dropDownStyle,
            height: data.length > 3 ? 220 : null,
          }}
        />
      </View>
      {props.error ? <Text style={styles.errorText}>{props.error}</Text> : null}
    </>
  );
};

export default PrimaryDropDown;

const styles = StyleSheet.create({
  dropDownTab: {
    flexDirection: "row",
    flex: 1,
    width: "100%",
    height: ScaleSize.spacing_extra_large - 15,
    margin: ScaleSize.spacing_small,
    paddingVertical: ScaleSize.spacing_very_small,
    paddingLeft: ScaleSize.spacing_medium,
    borderRadius: ScaleSize.smallest_border_radius,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  dropSelectedItemContainer: (source) => ({
    flex: 1,
    height: "100%",
    top: ScaleSize.font_spacing - 1,
    justifyContent: "center",
    alignItems: "center",
    textAlignVertical: "center",
    fontSize: TextFontSize.very_small_text,
    fontFamily: AppFonts.semi_bold,
  }),
  dropDownSelectedItemText: (source) => ({
    width: "80%",
    alignSelf: "flex-start",
    left: source ? ScaleSize.spacing_large + 2 : 0,
    fontSize: TextFontSize.very_small_text,
    fontFamily: AppFonts.medium,
    borderRadius: ScaleSize.smallest_border_radius,
    justifyContent: "center",
    alignItems: "center",
  }),
  dropDownMenuStyle: {
    margin: ScaleSize.spacing_small + 2,
    width: "100%",
  },
  dropDownMenuText: {
    color: "black",
    fontSize: TextFontSize.very_small_text,
    fontFamily: AppFonts.semi_bold,
  },
  dropDownStyle: {
    flex: 1,
    justifyContent: "center",
    marginTop: ScaleSize.spacing_medium,
    alignSelf: "center",
    borderWidth: 0,
    borderRadius: ScaleSize.smallest_border_radius,
    elevation: 10,
    padding: ScaleSize.spacing_small + 2,
  },
  dropDownIcon: {
    height: ScaleSize.small_icon,
    tintColor: Colors.primary,
    width: ScaleSize.small_icon,
    position: "absolute",
    resizeMode: "contain",
    right: ScaleSize.spacing_medium,
  },
  genderTabIcon: {
    width: ScaleSize.large_icon,
    height: ScaleSize.large_icon,
    position: "absolute",
    left: ScaleSize.spacing_medium + 2,
    resizeMode: "contain",
  },
  errorText: {
    fontFamily: AppFonts.medium,
    color: Colors.red,
    marginHorizontal: ScaleSize.spacing_medium,
    alignSelf: "flex-start",
  },
});
