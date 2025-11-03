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
import { Colors } from "../../Resources/Colors";
import { AppFonts } from "../../Resources/AppFonts";
import { TextFontSize } from "../../Resources/TextFontSize";
import PrimaryButton from "../../Components/PrimaryButton";
import Textinput from "../../Components/TextInput";
import { ResendCode } from "../../Actions/AuthenticationAction";
import { useDispatch, useSelector } from "react-redux";
import Utils from "../../Helpers/Utils";
import LoaderDialog from "../../Components/LoaderDialog";

const ForgotPasswordScreen = ({ navigation, route }) => {
  ////////////////// States //////////////////
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isDisable, setIsDisable] = useState(true);
  const [isSelected, setIsSelected] = useState(null);
  const [emailError, setEmailError] = useState("");
  const [phoneNumberError, setPhoneNumberError] = useState("");
  const dispatch = useDispatch();
  const { isLoading } = useSelector((state) => state.Authentication);

  ////////////////// Refs //////////////////
  const emailRef = useRef(null);
  const phoneNumberRef = useRef(null);

  const data = [
    {
      id: 1,
      title: Strings.email,
      icon: Images.email_icon,
    },
    {
      id: 2,
      title: Strings.phone_number,
      icon: Images.phone_icon,
    },
  ];

  const handleTabSelect = (item) => {
    setIsSelected(item.id);
    setEmail(null);
    setPhoneNumber(null);
    setEmailError(null);
    setPhoneNumberError(null);
  };

  useEffect(() => {
    if (email || phoneNumber) {
      setIsDisable(false);
    } else {
      setIsDisable(true);
    }
  }, [email, phoneNumber]);

  useEffect(() => {
    if (emailError || phoneNumberError) {
      setIsDisable(true);
    }
  }, [emailError, phoneNumberError]);

  async function resendCode() {
    var isValid = true;
    if (isSelected === 1) {
      if (!Utils.isEmailValid(email)) {
        isValid = false;
        setEmailError(Strings.invalid_email);
      }
    } else if (isSelected === 2) {
      if (!Utils.isPhoneNumberValid(phoneNumber)) {
        isValid = false;
        setPhoneNumberError(Strings.invalid_phone);
      }
    }

    if (isValid) {
      if (await Utils.isNetworkConnected()) {
        var body = {
          type: isSelected === 2 ? 0 : 1,
          email_phone: isSelected === 2 ? phoneNumber.trim() : email.trim(),
        };
        dispatch(
          ResendCode(body, (data, isSuccess) => {
            if (isSuccess && data?.data?.user_id) {
              navigation.navigate("EmailVerificationScreen", {
                ...data.data,
                isFromForgotPassword: true,
                phone: isSelected === 2 ? phoneNumber : null,
                email: isSelected === 1 ? email : null,
              });
            } else {
              alert(data?.message);
            }
          })
        );
      }
    }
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
          <View>
            <TouchableOpacity
              style={styles.backBtn}
              onPress={() => navigation.goBack()}
            >
              <Image source={Images.back_icon} style={styles.backIcon} />
            </TouchableOpacity>
            <Text style={styles.forgotPassText}>
              {Strings.forget_password_header} 🔐
            </Text>
            <Text style={styles.headerDescriptionText}>
              {Strings.forget_password_description}
            </Text>
            <View>
              {data.map((item, index) => {
                const isTabSelected = isSelected === item.id;
                return (
                  <TouchableOpacity
                    key={item.id}
                    style={[
                      styles.itemTab,
                      {
                        borderColor: isTabSelected
                          ? Colors.blue
                          : Colors.disable_button,
                      },
                    ]}
                    onPress={() => handleTabSelect(item)}
                  >
                    <View
                      style={{ flexDirection: "row", alignItems: "center" }}
                    >
                      <View
                        style={[
                          styles.itemIconContainer,
                          {
                            backgroundColor: isTabSelected
                              ? Colors.primary
                              : Colors.gray,
                          },
                        ]}
                      >
                        <Image
                          source={item.icon}
                          style={[
                            styles.itemIcon,
                            {
                              tintColor: isTabSelected ? Colors.white : null,
                            },
                          ]}
                        />
                      </View>
                      <Text style={styles.itemTitleText}>{item.title}</Text>
                    </View>
                    <View
                      style={[
                        styles.checkBox,
                        {
                          borderColor: isTabSelected
                            ? Colors.primary
                            : Colors.disable_button,
                        },
                      ]}
                    >
                      {isTabSelected && <View style={styles.checkedBtn} />}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
            {isSelected && (
              <View
                style={{
                  width: "100%",
                  marginTop: ScaleSize.spacing_medium,
                }}
              >
                {isSelected === 1 ? (
                  <Textinput
                    placeholder={"Input your register email"}
                    placeholderTextColor={Colors.placeholder}
                    source={Images.email_icon}
                    value={email}
                    title={Strings.email}
                    inputMode={"email"}
                    isRequired={true}
                    refs={emailRef}
                    autoCapitalize="none"
                    error={emailError}
                    keyboardType="email-address"
                    returnKeyType={"done"}
                    onChangeText={(text) => {
                      setEmail(text.trim());
                      setEmailError(false);
                    }}
                    onSubmitEditing={resendCode}
                  />
                ) : (
                  <Textinput
                    placeholder={"Input your register phone number"}
                    placeholderTextColor={Colors.placeholder}
                    source={Images.phone_icon}
                    title={Strings.phone_number}
                    value={phoneNumber}
                    isRequired={true}
                    maxLength={14}
                    returnKeyType={"done"}
                    refs={phoneNumberRef}
                    error={phoneNumberError}
                    autoCapitalize="none"
                    keyboardType="numeric"
                    inputMode="numeric"
                    onChangeText={(text) => {
                      setPhoneNumber(text.trim());
                      setPhoneNumberError(false);
                    }}
                    onSubmitEditing={resendCode}
                  />
                )}
              </View>
            )}
          </View>

          <View>
            <PrimaryButton
              string={Strings.confirm}
              isDisable={isDisable}
              onPress={resendCode}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ForgotPasswordScreen;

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
  forgotPassText: {
    fontSize: TextFontSize.large_text,
    color: Colors.black,
    letterSpacing: -0.1,
    fontFamily: AppFonts.bold,
  },
  headerDescriptionText: {
    fontSize: TextFontSize.small_text - 1,
    color: Colors.dark_gray,
    lineHeight: ScaleSize.spacing_medium * 1.1,
    fontFamily: AppFonts.regular,
    marginVertical: ScaleSize.spacing_small,
  },
  itemTab: {
    flexDirection: "row",
    borderRadius: ScaleSize.smallest_border_radius,
    alignItems: "center",
    justifyContent: "space-between",
    padding: ScaleSize.spacing_small * 1.5,
    borderWidth: 1,
    marginTop: ScaleSize.spacing_small * 1.9,
  },
  itemIconContainer: {
    justifyContent: "center",
    alignItems: "center",
    padding: ScaleSize.spacing_small * 1.3,
    marginRight: ScaleSize.spacing_small * 1.5,
    borderRadius: ScaleSize.smallest_border_radius - 3,
  },
  itemIcon: {
    height: ScaleSize.small_icon + 3,
    width: ScaleSize.small_icon + 3,
    resizeMode: "contain",
  },
  itemTitleText: {
    color: Colors.black,
    fontSize: TextFontSize.small_text,
    fontFamily: AppFonts.semi_bold,
  },
  checkBox: {
    borderWidth: 1,
    borderRadius: 100,
    padding: ScaleSize.spacing_very_small - 1,
    height: ScaleSize.spacing_small * 3.5,
    width: ScaleSize.spacing_small * 3.5,
  },
  checkedBtn: {
    height: "100%",
    width: "100%",
    backgroundColor: Colors.primary,
    borderRadius: 100,
  },
});
