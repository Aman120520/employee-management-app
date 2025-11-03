import React, { useState } from "react";
import { View, Text, StyleSheet, Image, Vibration } from "react-native";
import {
  PanGestureHandler,
  GestureHandlerRootView,
} from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
} from "react-native-reanimated";
import { Colors } from "../../Resources/Colors";
import { ScaleSize } from "../../Resources/ScaleSize";
import { Images } from "../../Resources/Images";
import { TextFontSize } from "../../Resources/TextFontSize";
import { AppFonts } from "../../Resources/AppFonts";
import { useSelector } from "react-redux";

const SwipeButton = (props) => {
  const { clockStatus } = useSelector((state) => state.Home);
  const { userClockStatus } = useSelector((state) => state.Authentication);
  const [isSwiped, setIsSwiped] = useState(
    clockStatus === 1 || userClockStatus === 1 ? true : false
  );
  const panX = useSharedValue(10);

  const onGestureEvent = (event) => {
    const { translationX } = event.nativeEvent;
    panX.value = translationX > 0 ? translationX : 0;
  };

  const onGestureEnd = (event) => {
    const { translationX } = event.nativeEvent;
    if (translationX > 150) {
      setIsSwiped(!isSwiped);
      props.onGestureEnd();
      panX.value = withSpring(10);
      const ONE_SECOND_IN_MS = 500;
      Vibration.vibrate(0.5 * ONE_SECOND_IN_MS);
    } else {
      panX.value = withSpring(10);
    }
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: panX.value }],
    };
  });

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={styles.container}>
        <View
          style={[
            styles.buttonWrapper,
            {
              backgroundColor: isSwiped ? Colors.blue : Colors.primary,
            },
          ]}
        >
          <PanGestureHandler
            onGestureEvent={onGestureEvent}
            onHandlerStateChange={onGestureEnd}
          >
            <Animated.View style={[styles.button, animatedStyle]}>
              <Image
                style={styles.buttonIcon}
                source={Images.enter_arrow_icon}
              />
            </Animated.View>
          </PanGestureHandler>
          <Text style={styles.labelText}>
            {isSwiped ? "Swipe To Clock out 🌙" : "Swipe To Clock in 🌤️"}
          </Text>
        </View>
      </View>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: ScaleSize.spacing_small,
  },
  buttonWrapper: {
    width: "100%",
    height: ScaleSize.spacing_large * 2,
    borderRadius: ScaleSize.small_border_radius - 5,
    justifyContent: "center",
    overflow: "hidden",
  },
  button: {
    height: ScaleSize.spacing_large * 1.5,
    width: ScaleSize.spacing_large * 1.5,
    backgroundColor: Colors.white,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: ScaleSize.smallest_border_radius,
    position: "absolute",
  },
  buttonIcon: {
    height: ScaleSize.small_icon * 1.2,
    width: ScaleSize.small_icon * 1.2,
    tintColor: Colors.black,
  },
  labelText: {
    alignSelf: "center",
    textAlign: "center",
    fontFamily: AppFonts.regular,
    left: ScaleSize.spacing_very_small,
    color: Colors.white,
    zIndex: -1,
    fontSize: TextFontSize.small_text - 1,
  },
});

export default SwipeButton;
