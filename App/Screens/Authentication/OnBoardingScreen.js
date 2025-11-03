import {
  StyleSheet,
  Image,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  ScrollView,
  SafeAreaView,
} from "react-native";
import React, { useState, useRef } from "react";
import PagerView from "react-native-pager-view";
import { Colors, ScaleSize, TextFontSize, Images } from "../../Resources";
import Strings from "../../Resources/Strings";
import Indicator from "../../Components/Indicator";
import PrimaryButton from "../../Components/PrimaryButton";
import { useDispatch } from "react-redux";
import { useFocusEffect } from "@react-navigation/native";
import { clearSignUpList } from "../../Actions/AuthenticationAction";
import { AppFonts } from "../../Resources/AppFonts";
const { width } = Dimensions.get("window");
const isSmallDevice = width <= 375;

const OnBoardingScreen = ({ navigation, route }) => {
  const dispatch = useDispatch();

  ///////////////Refs///////////////////
  const ref = useRef();

  ///////////////States/////////////////
  const [index, setIndex] = useState(0);

  //////////////// useEffect ////////////////
  useFocusEffect(
    React.useCallback(() => {
      dispatch(clearSignUpList());
    }, [])
  );

  ///////////Pagerview Data///////////
  var arrayPage = [0, 1, 2];
  var arrayItems = [
    {
      image: Images.image_onboarding_screen_1,
      text1: Strings.onboarding_title_1,
      text2: Strings.onboarding_description_1,
      key: "1",
    },
    {
      image: Images.image_onboarding_screen_2,
      text1: Strings.onboarding_title_2,
      text2: Strings.onboarding_description_2,
      key: "2",
    },
    {
      image: Images.image_onboarding_screen_3,
      text1: Strings.onboarding_title_3,
      text2: Strings.onboarding_description_3,
      key: "3",
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <ScrollView contentContainerStyle={styles.container}>
        <StatusBar backgroundColor={Colors.white} barStyle={"dark-content"} />
        <PagerView
          style={styles.pagerView}
          initialPage={0}
          ref={ref}
          onPageSelected={(event) => setIndex(event.nativeEvent.position)}
          orientation="horizontal"
        >
          {arrayItems.map((item) => (
            <View key={item.key} style={styles.rootContainer}>
              <View style={styles.textContainer}>
                <Image source={item.image} style={styles.bgImg} />
                <Text style={styles.headerText}>{item.text1}</Text>
                <Text style={styles.descriptionText}>{item.text2}</Text>
              </View>
            </View>
          ))}
        </PagerView>
        <View style={styles.indicatorContainer}>
          <Indicator
            ref={ref}
            height={ScaleSize.very_small_icon / 1.5}
            activeWidth={ScaleSize.very_small_icon / 1.5}
            inActiveWidth={ScaleSize.very_small_icon / 1.5}
            index={index}
            totalPages={arrayPage}
            setIndex={index}
            indexPage={index}
          />
        </View>
        <View style={styles.footerContainer}>
          <View style={styles.primaryButton}>
            <PrimaryButton
              string={index === 2 ? Strings.create_account : Strings.signup}
              onPress={() => {
                navigation.navigate("PersonalInformationScreen", {
                  isFromSocial: false,
                });
              }}
            />
          </View>

          <View style={styles.signupArea}>
            <Text style={styles.dontHaveAccText}>
              {Strings.already_have_an_account}
            </Text>
            <TouchableOpacity
              style={styles.signupBtn}
              onPress={() => {
                navigation.navigate("LoginScreen");
              }}
            >
              <Text style={styles.signupBtnText}>{Strings.login}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default OnBoardingScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    backgroundColor: Colors.white,
    paddingTop: ScaleSize.spacing_large,
    paddingBottom: ScaleSize.spacing_small,
  },
  pagerView: {
    flexGrow: 1,
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerText: {
    fontSize: TextFontSize.large_text + 3,
    marginVertical: ScaleSize.spacing_large * 1.5,
    color: Colors.black,
    lineHeight: ScaleSize.spacing_large * 1.4,
    textAlign: "center",
    fontFamily: AppFonts.bold,
  },
  descriptionText: {
    fontSize: TextFontSize.small_text - 1,
    textAlign: "center",
    lineHeight: ScaleSize.spacing_semi_medium * 1.5,
    color: Colors.dark_gray,
    bottom: ScaleSize.spacing_large,
    paddingHorizontal: ScaleSize.spacing_medium,
    fontFamily: AppFonts.regular,
  },
  textContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  indicatorContainer: {
    position: "absolute",
    zIndex: 1,
    justifyContent: "center",
    alignItems: "center",
    top: isSmallDevice
      ? ScaleSize.largest_image * 1.6
      : ScaleSize.largest_image * 1.9,
  },
  rootContainer: {
    backgroundColor: Colors.white,
    paddingBottom: isSmallDevice ? ScaleSize.spacing_large : null,
  },
  bgImg: {
    width: isSmallDevice
      ? ScaleSize.largest_image * 1.3
      : ScaleSize.largest_image * 1.7,
    alignSelf: "center",
    height: isSmallDevice
      ? ScaleSize.largest_image * 1.4
      : ScaleSize.largest_image * 1.7,
    resizeMode: "contain",
  },
  footerContainer: {
    width: "100%",
    paddingHorizontal: ScaleSize.spacing_semi_medium - 3,
    justifyContent: "center",
    alignItems: "center",
  },
  primaryButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  signupArea: {
    flexDirection: "row",
    width: "100%",
    bottom: ScaleSize.spacing_small + 4,
    justifyContent: "center",
    alignItems: "center",
  },
  dontHaveAccText: {
    color: Colors.dark_gray,
    fontSize: TextFontSize.small_text - 1,
    fontFamily: AppFonts.regular,
  },
  signupBtn: {
    padding: ScaleSize.spacing_small,
  },
  signupBtnText: {
    color: Colors.primary,
    fontSize: TextFontSize.small_text,
    fontFamily: AppFonts.medium,
    textTransform: "capitalize",
  },
});
