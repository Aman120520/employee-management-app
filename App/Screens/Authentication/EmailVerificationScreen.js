import {
  Image,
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
import { Colors } from "../../Resources/Colors";
import { AppFonts } from "../../Resources/AppFonts";
import { TextFontSize } from "../../Resources/TextFontSize";
import VerificationCodeTextinput from "../../Components/VerificationCodeTextInput";
import PrimaryButton from "../../Components/PrimaryButton";
import { useDispatch, useSelector } from "react-redux";
import Utils from "../../Helpers/Utils";
import { ResendCode, VerifyCode } from "../../Actions/AuthenticationAction";
import AsyncStorage from "@react-native-async-storage/async-storage";
import LoaderDialog from "../../Components/LoaderDialog";

const EmailVerificationScreen = ({ navigation, route }) => {
  const dispatch = useDispatch();
  ////////////////// States //////////////////
  const [firstDigit, setFirstDigit] = useState("");
  const [secondDigit, setSecondDigit] = useState("");
  const [thirdDigit, setThirdDigit] = useState("");
  const [isDisable, setIsDisable] = useState(true);
  const [fourthDigit, setFourthDigit] = useState("");
  const [error, setError] = useState(false);

  ////////////////// Refs //////////////////
  const FirstDigitRef = useRef(null);
  const SecondDigitRef = useRef(null);
  const ThirdDigitRef = useRef(null);
  const FourthDigitRef = useRef(null);
  const { isLoading } = useSelector((state) => state.Authentication);

  const isFromForgotPassword = route?.params?.isFromForgotPassword;

  const email = route?.params?.email;
  const phone = route?.params?.phone;

  useEffect(() => {
    if (firstDigit && secondDigit && thirdDigit && fourthDigit) {
      setIsDisable(false);
    } else {
      setIsDisable(true);
    }
  }, [fourthDigit]);

  useEffect(() => {
    if (error) {
      setIsDisable(true);
    } else {
      setIsDisable(true);
    }
  }, [error]);

  async function doVerify() {
    if (await Utils.isNetworkConnected()) {
      var body = {
        user_id: route?.params?.user_id,
        verification_code: firstDigit + secondDigit + thirdDigit + fourthDigit,
        device_type: Platform.OS === "ios" ? 1 : 0,
        device_token: "android",
      };
      if (isFromForgotPassword) {
        body.email_phone = phone ? phone.trim() : email.trim();
        body.type = phone ? 2 : 1;
      } else {
        body.email = email.trim();
      }
      dispatch(
        VerifyCode(
          isFromForgotPassword ? true : false,
          body,
          (data, isSuccess) => {
            if (isSuccess) {
              if (isFromForgotPassword) {
                navigation.replace("CreatePasswordScreen", {
                  token: data?.data?.token,
                });
              } else {
                storeData(data);
              }
            } else {
              setError(data?.message);
            }
          }
        )
      );
    }
  }

  async function resendCode() {
    if (await Utils.isNetworkConnected()) {
      var body = {
        type: phone ? 0 : 1,
        email_phone: phone ? phone.trim() : email.trim(),
      };
      dispatch(
        ResendCode(body, (data, isSuccess) => {
          if (isSuccess) {
            setFirstDigit("");
            setSecondDigit("");
            setThirdDigit("");
            setFourthDigit("");
          }
          alert(data?.message);
        })
      );
    }
  }

  async function storeData(data) {
    await AsyncStorage.setItem(
      "@authorization_token",
      data.data.authorization_token
    );
    await AsyncStorage.setItem("@id", JSON.stringify(data.data.id));
    await AsyncStorage.setItem("userData", JSON.stringify(data.data));

    setTimeout(
      () => {
        navigation.reset({
          index: 0,
          routes: [{ name: "BottomTabNavigator" }],
        });
      },
      Platform.OS === "ios" ? 1000 : 0
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <LoaderDialog visible={isLoading} />
        <View>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Image source={Images.back_icon} style={styles.backIcon} />
          </TouchableOpacity>
          <Text style={styles.welcomeBackText}>
            {phone ? Strings.phone_verification : Strings.email_verification} 📬
          </Text>
          <Text style={styles.headerDescriptionText}>
            {Strings.we_sent_a_verification_code_to} {"\n"}
            {phone ? phone : email}
          </Text>

          <View style={styles.textInputArea}>
            <VerificationCodeTextinput
              keyboardType="numeric"
              textAlignVertical="center"
              textAlign="center"
              returnKeyType="next"
              value={firstDigit}
              refs={FirstDigitRef}
              error={error}
              maxLength={1}
              autoFocus={false}
              onSubmitEditing={() => SecondDigitRef.current.focus()}
              onChangeText={(text) => {
                setFirstDigit(text);
                if (text.length === 1) {
                  SecondDigitRef.current.focus();
                  setError(false);
                }
              }}
            />

            <VerificationCodeTextinput
              keyboardType="numeric"
              returnKeyType="next"
              refs={SecondDigitRef}
              textAlignVertical="center"
              textAlign="center"
              value={secondDigit}
              error={error}
              maxLength={1}
              autoFocus={false}
              onChangeText={(text) => {
                setSecondDigit(text);
                if (text.length === 1) {
                  ThirdDigitRef.current.focus();
                  setError(false);
                }
              }}
              onSubmitEditing={() => ThirdDigitRef.current.focus()}
              onKeyPress={(event) => {
                if (
                  event.nativeEvent.key === "Backspace" &&
                  secondDigit === ""
                ) {
                  FirstDigitRef.current.focus();
                } else if (event.nativeEvent.key === "Backspace") {
                  setSecondDigit("");
                }
              }}
            />

            <VerificationCodeTextinput
              keyboardType="numeric"
              returnKeyType="next"
              refs={ThirdDigitRef}
              textAlignVertical="center"
              error={error}
              textAlign="center"
              value={thirdDigit}
              maxLength={1}
              onSubmitEditing={() => FourthDigitRef.current.focus()}
              onChangeText={(text) => {
                setThirdDigit(text);
                if (text.length === 1) {
                  FourthDigitRef.current.focus();
                  setError(false);
                }
              }}
              onKeyPress={(event) => {
                if (
                  event.nativeEvent.key === "Backspace" &&
                  thirdDigit === ""
                ) {
                  SecondDigitRef.current.focus();
                }
              }}
            />

            <VerificationCodeTextinput
              keyboardType="numeric"
              returnKeyType="next"
              error={error}
              refs={FourthDigitRef}
              maxLength={1}
              textAlignVertical="center"
              value={fourthDigit}
              textAlign="center"
              onChangeText={(text) => {
                setFourthDigit(text);
                setError(false);
              }}
              onKeyPress={(event) => {
                if (
                  event.nativeEvent.key === "Backspace" &&
                  fourthDigit === ""
                ) {
                  ThirdDigitRef.current.focus();
                }
              }}
            />
          </View>
          {error && <Text style={styles.errorText}>{error}</Text>}
          <View style={styles.resendArea}>
            <Text style={styles.dontGetOtpText}>
              {Strings.didnt_receive_the_code}
            </Text>
            <TouchableOpacity style={styles.resendBtn} onPress={resendCode}>
              <Text
                style={[
                  styles.resendBtnText,
                  {
                    color: error ? Colors.blue : Colors.primary,
                  },
                ]}
              >
                {Strings.resend}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View>
          <PrimaryButton
            string={Strings.confirm}
            onPress={doVerify}
            isDisable={isDisable}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default EmailVerificationScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: ScaleSize.spacing_large,
    backgroundColor: Colors.white,
    justifyContent: "space-between",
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
    alignSelf: "center",
    letterSpacing: -0.1,
    fontFamily: AppFonts.bold,
  },
  headerDescriptionText: {
    fontSize: TextFontSize.small_text - 1,
    color: Colors.dark_gray,
    alignSelf: "center",
    lineHeight: ScaleSize.spacing_medium * 1.1,
    textAlign: "center",
    fontFamily: AppFonts.regular,
    marginVertical: ScaleSize.spacing_small,
  },
  textInputArea: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignSelf: "center",
    paddingHorizontal: ScaleSize.spacing_medium,
    marginTop: ScaleSize.spacing_medium,
    width: "100%",
  },
  resendArea: {
    flexDirection: "row",
    width: "100%",
    bottom: ScaleSize.spacing_small + 4,
    marginTop: ScaleSize.spacing_medium,
    justifyContent: "center",
    alignItems: "center",
  },
  dontGetOtpText: {
    color: Colors.dark_gray,
    fontSize: TextFontSize.small_text - 1,
    fontFamily: AppFonts.regular,
  },
  resendBtn: {
    padding: ScaleSize.spacing_small,
  },
  resendBtnText: {
    color: Colors.primary,
    fontSize: TextFontSize.small_text,
    fontFamily: AppFonts.medium,
    textTransform: "capitalize",
  },
  errorText: {
    fontFamily: AppFonts.regular,
    color: Colors.red,
    fontSize: TextFontSize.small_text - 1,
    marginTop: ScaleSize.spacing_very_small,
    marginHorizontal: ScaleSize.spacing_small,
    textAlign: "center",
    alignSelf: "center",
  },
});
