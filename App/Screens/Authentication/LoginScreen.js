import {
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { ScaleSize } from "../../Resources/ScaleSize";
import { Images } from "../../Resources/Images";
import Strings from "../../Resources/Strings";
import { TextFontSize } from "../../Resources/TextFontSize";
import { Colors } from "../../Resources/Colors";
import { AppFonts } from "../../Resources/AppFonts";
import Textinput from "../../Components/TextInput";
import PrimaryButton from "../../Components/PrimaryButton";
import SocialButton from "../../Components/SocialButton";
import Utils from "../../Helpers/Utils";
import {
  SignIn,
  checkSocialId,
  getGoogleVerificationToken,
} from "../../Actions/AuthenticationAction";
import LoaderDialog from "../../Components/LoaderDialog";
import { useDispatch, useSelector } from "react-redux";
import SocialLoginHelperService from "../../Helpers/SocialLoginHelper";
import messaging from "@react-native-firebase/messaging";
import {
  GoogleSignin,
  GoogleSigninButton,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import AsyncStorage from "@react-native-async-storage/async-storage";
const { sha512 } = require("js-sha512");
import {
  AppleButton,
  AppleRequestResponseFullName,
  appleAuth,
} from "@invertase/react-native-apple-authentication";
import { jwtDecode } from "jwt-decode";

const LoginScreen = ({ navigation, route }) => {
  ////////////// States /////////////
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isDisable, setIsDisable] = useState(true);

  ////////////// Erros //////////////
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);

  ////////////// Refs ///////////////
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const dispatch = useDispatch();
  const { isLoading } = useSelector((state) => state.Authentication);

  useEffect(() => {
    if (email && password) {
      setIsDisable(false);
    } else {
      setIsDisable(true);
    }
  }, [email, password]);

  useEffect(() => {
    if (emailError || passwordError) {
      setIsDisable(true);
    } else {
      setIsDisable(true);
    }
  }, [emailError, passwordError]);

  async function doLogin() {
    if (await Utils.isNetworkConnected()) {
      var body = {
        email: email.trim(),
        password: sha512(password.trim()),
      };
      dispatch(
        SignIn(body, (data, isSuccess) => {
          if (isSuccess && data?.data?.user_id) {
            navigation.navigate("EmailVerificationScreen", { ...data.data });
          } else {
            if (data && data?.message) {
              setEmailError(data?.message);
              setPasswordError(data?.message);
            }
          }
        })
      );
    }
  }

  /////////////// Functions for social login //////////////
  //////// For Google ///////
  async function doGoogleLogin() {
    //await requestUserPermission();
    SocialLoginHelperService.signInGoogle()
      .then((socialData) => {
        doSocialGoogleLogin(1, socialData);
      })
      .catch(function (error) {
        if (error.code === statusCodes.SIGN_IN_CANCELLED) {
          Utils.DialogBox(t("you_have_cancel_login"));
        } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
          Utils.DialogBox(t("unable_to_support_device_login"));
        } else {
          Utils.DialogBox(t("some_thing_went_wrong_please_try_later"));
        }
      });
  }

  async function doSocialGoogleLogin(type, socialData) {
    // if (Platform.OS === "android") {
    //   await messaging().registerDeviceForRemoteMessages();
    // } else {
    // }
    var token = Platform.OS === "ios" ? "iOS" : "android";
    //await messaging().getToken();
    var body = {
      idToken: socialData?.idToken,
      device_token: token,
      device_type: Platform.OS === "ios" ? 0 : 1,
    };
    dispatch(
      getGoogleVerificationToken(body, async (data, isSuccess) => {
        if (isSuccess === true) {
          if (data?.data?.is_exists === 0) {
            navigation.navigate("PersonalInformationScreen", {
              isFromSocial: true,
              social_id: socialData?.user?.social_id,
              lastName: socialData?.user?.familyName,
              firstName: socialData?.user?.givenName,
              email: socialData?.user?.email,
              social_type: type,
            });
          } else {
            await AsyncStorage.setItem("@userData", JSON.stringify(data.data));
            await AsyncStorage.setItem("@id", data?.data?.id + "");
            await AsyncStorage.setItem("@isSocialLogin", "true");
            await AsyncStorage.setItem(
              "@authorization_token",
              data.data.authorization_token
            );
            navigation.reset({
              index: 0,
              routes: [{ name: "BottomTabNavigator" }],
            });
          }
        }
      })
    );
  }

  async function doAppleLogin() {
    //await requestUserPermission();
    doSocialLogin(2, {
      email: "jdyjns2f7m@privaterelay.appleid.com",
      social_id: "001248.40c63db53edf41e78e3722b378a10931.0649",
    });
    return;
    SocialLoginHelperService.onAppleButtonPress()
      .then((socialData) => {
        doSocialLogin(2, socialData);
      })
      .catch(function (error) {
        if (error.code === statusCodes.SIGN_IN_CANCELLED) {
          Utils.DialogBox(t("you_have_cancel_login"));
        } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
          Utils.DialogBox(t("unable_to_support_device_login"));
        } else {
          Utils.DialogBox(t("some_thing_went_wrong_please_try_later"));
        }
      });
  }

  async function requestUserPermission() {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      console.log("Authorization status:", authStatus);
    }
  }

  async function doSocialLogin(type, socialData) {
    // if (Platform.OS === "android") {
    //   await messaging().registerDeviceForRemoteMessages();
    // } else {
    // }
    var token = Platform.OS === "ios" ? "iOS" : "android";
    //await messaging().getToken();
    var body = {
      social_type: type,
      social_id: socialData?.social_id,
      device_token: token,
      device_type: Platform.OS === "ios" ? 0 : 1,
      email: socialData?.email,
    };
    dispatch(
      checkSocialId(body, async (data, isSuccess) => {
        if (isSuccess === true) {
          if (data?.data?.is_exists === 0) {
            navigation.navigate("PersonalInformationScreen", {
              isFromSocial: true,
              social_id: socialData?.social_id,
              lastName: socialData?.first_name,
              firstName: socialData?.last_name,
              email: socialData?.email,
              social_type: type,
            });
          } else {
            await AsyncStorage.setItem("@userData", JSON.stringify(data.data));
            await AsyncStorage.setItem("@id", data?.data?.id + "");
            await AsyncStorage.setItem("@isSocialLogin", "true");
            await AsyncStorage.setItem(
              "@authorization_token",
              data.data.authorization_token
            );
            navigation.reset({
              index: 0,
              routes: [{ name: "BottomTabNavigator" }],
            });
          }
        }
      })
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <LoaderDialog visible={isLoading} />
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.navigate("OnBoardingScreen")}
          >
            <Image source={Images.back_icon} style={styles.backIcon} />
          </TouchableOpacity>
          <Text style={styles.welcomeBackText}>
            {Strings.signin_screen_header} 🚧
          </Text>
          <Text style={styles.headerDescriptionText}>
            {Strings.signin_screen_header_description}
          </Text>
          <View
            style={{
              width: "100%",
              marginVertical: ScaleSize.spacing_semi_large - 5,
            }}
          >
            <Textinput
              placeholder={Strings.placeholder_email}
              placeholderTextColor={Colors.placeholder}
              source={Images.email_icon}
              refs={emailRef}
              value={email}
              title={Strings.username + " / " + Strings.email}
              inputMode={"email"}
              error={emailError}
              isRequired={true}
              autoCapitalize="none"
              keyboardType="email-address"
              returnKeyType={"next"}
              onChangeText={(text) => {
                setEmail(text.trim());
                setEmailError(false);
                setPasswordError(false);
              }}
              onSubmitEditing={() => {
                passwordRef.current.focus();
              }}
            />

            <Textinput
              placeholder={Strings.placeholder_password}
              placeholderTextColor={Colors.placeholder}
              source={Images.password_icon}
              title={Strings.password}
              value={password}
              error={passwordError}
              isRequired={true}
              autoCapitalize="none"
              refs={passwordRef}
              secureTextEntry={true}
              keyboardType="default"
              onChangeText={(text) => {
                setPassword(text.trim());
                setPasswordError(false);
                setEmailError(false);
              }}
              onSubmitEditing={() => doLogin()}
            />
            <TouchableOpacity
              style={styles.forgotBtn}
              onPress={() => navigation.navigate("ForgotPasswordScreen")}
            >
              <Text style={styles.forgotBtnText}>
                {Strings.forget_password}
              </Text>
            </TouchableOpacity>
            <PrimaryButton
              string={Strings.login}
              isDisable={isDisable}
              onPress={() => doLogin()}
            />
          </View>
          <View style={styles.sepraterArea}>
            <View style={styles.sepraterLine}></View>
            <Text style={styles.sepraterHeadingText}>
              {Strings.or_signin_with}
            </Text>
            <View style={styles.sepraterLine}></View>
          </View>
          <SocialButton
            onGoogleSignInPress={doGoogleLogin}
            onAppleSignInPress={doAppleLogin}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: ScaleSize.spacing_large,
    paddingVertical: ScaleSize.spacing_large,
    backgroundColor: Colors.white,
  },
  backBtn: {
    paddingBottom: ScaleSize.spacing_large * 1.3,
    paddingRight: ScaleSize.spacing_large,
    justifyContent: "center",
    alignItems: "flex-start",
    alignSelf: "flex-start",
  },
  backIcon: {
    height: ScaleSize.large_icon * 1,
    width: ScaleSize.large_icon * 1,
    resizeMode: "contain",
    alignSelf: "flex-start",
  },
  welcomeBackText: {
    fontSize: TextFontSize.large_text + 1,
    color: Colors.black,
    letterSpacing: -0.1,
    fontFamily: AppFonts.bold,
  },
  headerDescriptionText: {
    fontSize: TextFontSize.small_text - 1,
    color: Colors.dark_gray,
    fontFamily: AppFonts.regular,
    marginVertical: ScaleSize.spacing_small,
  },
  forgotBtn: {
    alignSelf: "flex-end",
    paddingBottom: ScaleSize.spacing_small,
  },
  forgotBtnText: {
    color: Colors.primary,
    top: ScaleSize.font_spacing + 2,
    fontFamily: AppFonts.medium,
    fontSize: TextFontSize.small_text - 1,
  },
  sepraterArea: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: ScaleSize.spacing_medium,
  },
  sepraterLine: {
    backgroundColor: Colors.disable_button,
    height: 2,
    flex: 1,
  },
  sepraterHeadingText: {
    color: Colors.black,
    fontFamily: AppFonts.regular,
    fontSize: TextFontSize.small_text,
    marginHorizontal: ScaleSize.spacing_medium,
  },
});
