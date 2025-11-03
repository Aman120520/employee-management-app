import { StyleSheet, View } from "react-native";
import React from "react";
import { Colors, ScaleSize } from "../Resources";

const Indicator = (props) => {
  //////////// Props /////////////
  const { index, totalPages } = props;
  const visiblePages = totalPages <= 3 ? totalPages.length : 3;
  const adjustedIndex = index % visiblePages;

  return (
    <>
      <View style={styles.pageIndicator}>
        {totalPages.slice(0, visiblePages).map((indexPage, idx) => {
          const isActive = idx === adjustedIndex;
          const width = isActive ? props.activeWidth : props.inActiveWidth;

          return (
            <View
              key={idx}
              style={[
                styles.indicatorTab,
                {
                  backgroundColor: isActive ? Colors.primary : "#fc7b2c85",
                  width: width,
                  height: props.height,
                },
              ]}
            />
          );
        })}
      </View>
    </>
  );
};

export default Indicator;

const styles = StyleSheet.create({
  pageIndicator: {
    flexDirection: "row",
  },
  indicatorTab: {
    marginHorizontal: ScaleSize.spacing_very_small - 1,
    borderRadius: ScaleSize.primary_border_radius,
  },
});
