import {
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { ScaleSize } from "../../../Resources/ScaleSize";
import { Colors } from "../../../Resources/Colors";
import { Images } from "../../../Resources/Images";
import Strings from "../../../Resources/Strings";
import { TextFontSize } from "../../../Resources/TextFontSize";
import { AppFonts } from "../../../Resources/AppFonts";
import Textinput from "../../../Components/TextInput";
import PrimaryButton from "../../../Components/PrimaryButton";
import { useDispatch, useSelector } from "react-redux";
import { setPersonalInfoList } from "../../../Actions/AuthenticationAction";
import { CheckUniqueUserData } from "../../../Actions/AuthenticationAction";
import Utils from "../../../Helpers/Utils";
import LoaderDialog from "../../../Components/LoaderDialog";

const initialFormState = {
  username: "",
  password: "",
  firstName: "",
  middleName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  province: "",
  country: "",
  postalCode: "",
  sn: "",
};

const PersonalInformationScreen = ({ navigation, route }) => {
  const dispatch = useDispatch();
  const { infoList, isLoading } = useSelector((state) => state.Authentication);
  const { isFromSocial } = route.params;

  /////////////// States /////////////////
  const [personalInfo, setPersonalInfo] = useState(
    infoList?.length ? infoList : [initialFormState]
  );
  const [errors, setErrors] = useState({});

  /////////////// Refs /////////////////
  const usernameRef = useRef(null);
  const passwordRef = useRef(null);
  const firstNameRef = useRef(null);
  const middleNameRef = useRef(null);
  const lastNameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const addressRef = useRef(null);
  const cityRef = useRef(null);
  const provinceRef = useRef(null);
  const countryRef = useRef(null);
  const postalCodeRef = useRef(null);
  const snRef = useRef(null);
  const scrollViewRef = useRef(null);

  //////////////// useEffect ////////////////
  useEffect(() => {
    init();
  }, []);

  async function init() {
    if (await Utils.isNetworkConnected()) {
      if (route.params && isFromSocial) {
        const { firstName, lastName, email } = route.params;
        const updatedPersonalInfo = {
          ...personalInfo[0],
          firstName,
          lastName,
          email,
        };
        setPersonalInfo([updatedPersonalInfo]);
        dispatch(setPersonalInfoList(updatedPersonalInfo));
      }
    }
  }

  const handleInputChange = async (field, value) => {
    try {
      const updatedInfo = { ...personalInfo[0], [field]: value };
      setPersonalInfo([updatedInfo]);
      dispatch(setPersonalInfoList(updatedInfo));
      const updatedErrors = { ...errors };
      delete updatedErrors[field];
      setErrors(updatedErrors);
    } catch (error) {}
  };

  const handleSubmit = () => {
    if (validateForm()) {
      checkUnquieData();
    }
  };

  const checkUnquieData = async () => {
    const generateUniqueName = () => {
      return `name-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    };

    const name = generateUniqueName();
    try {
      var body = {
        user_name: isFromSocial ? name : personalInfo[0].username,
        email: personalInfo[0].email,
        phone_number: personalInfo[0].phone,
      };
      if (await Utils.isNetworkConnected()) {
        dispatch(
          CheckUniqueUserData(body, async (data, isSuccess) => {
            if (isSuccess === true) {
              navigation.navigate("EmergencyContactsScreen");
            }
          })
        );
      }
    } catch (error) {}
  };

  // Validation for the form
  const validateForm = () => {
    let tempErrors = {};
    const info = personalInfo[0];
    if (!isFromSocial) {
      if (!info.username.trim()) {
        tempErrors[`username`] = Strings.blank_username;
        usernameRef.current.focus();
        scrollViewRef.current?.scrollTo({ y: 0 });
      }
      if (!info.password.trim()) {
        tempErrors[`password`] = Strings.blank_password;
        passwordRef.current.focus();
        scrollViewRef.current?.scrollTo({ y: 0 });
      } else if (!Utils.isPasswordValid(info.password.trim())) {
        tempErrors[`password`] = Strings.invalid_password;
        passwordRef.current.focus();
        scrollViewRef.current?.scrollTo({ y: 0 });
      }
    }

    if (!info.firstName.trim()) {
      tempErrors[`firstName`] = Strings.blank_firstName;
      firstNameRef.current.focus();
      scrollViewRef.current?.scrollTo({ y: 0 });
    }
    if (!info.middleName.trim()) {
      tempErrors[`middleName`] = Strings.blank_middleName;
      middleNameRef.current.focus();
      scrollViewRef.current?.scrollTo({ y: 0 });
    }
    if (!info.lastName.trim()) {
      tempErrors[`lastName`] = Strings.blank_lastName;
      lastNameRef.current.focus();
      scrollViewRef.current?.scrollTo({ y: 0 });
    }
    if (!info.email.trim()) {
      tempErrors[`email`] = Strings.blank_email;
      emailRef.current.focus();
      scrollViewRef.current?.scrollTo({ y: 0 });
    } else if (!Utils.isEmailValid(info.email.trim())) {
      tempErrors[`email`] = Strings.invalid_email;
      emailRef.current.focus();
      scrollViewRef.current?.scrollTo({ y: 0 });
    }

    if (!info.phone.trim()) {
      tempErrors[`phone`] = Strings.blank_phone;
      phoneRef.current.focus();
      scrollViewRef.current?.scrollTo({ y: 0 });
    } else if (!Utils.isPhoneNumberValid(info.phone.trim())) {
      tempErrors[`phone`] = Strings.invalid_phone;
      phoneRef.current.focus();
      scrollViewRef.current?.scrollTo({ y: 0 });
    }

    if (!info.address.trim()) {
      tempErrors[`address`] = Strings.blank_address;
      addressRef.current.focus();
      scrollViewRef.current?.scrollTo({ y: 0 });
    }
    if (!info.city.trim()) {
      tempErrors[`city`] = Strings.blank_city;
      cityRef.current.focus();
      scrollViewRef.current?.scrollTo({ y: 0 });
    }
    if (!info.province.trim()) {
      tempErrors[`province`] = Strings.blank_province;
      provinceRef.current.focus();
      scrollViewRef.current?.scrollTo({ y: 0 });
    }
    if (!info.country.trim()) {
      tempErrors[`country`] = Strings.blank_country;
      countryRef.current.focus();
      scrollViewRef.current?.scrollTo({ y: 0 });
    }
    if (!info.postalCode.trim()) {
      tempErrors[`postalCode`] = Strings.blank_postalCode;
      postalCodeRef.current.focus();
      scrollViewRef.current?.scrollTo({ y: 0 });
    } else if (!/^[A-Za-z0-9]+$/.test(info.postalCode.trim())) {
      tempErrors[`postalCode_${index}`] = Strings.invalid_postalCode;
      postalCodeRef.current.focus();
      scrollViewRef.current?.scrollTo({ y: 0 });
    }

    if (!info.sn.trim()) {
      tempErrors[`sn`] = Strings.blank_sn;
      snRef.current.focus();
      scrollViewRef.current?.scrollTo({ y: 0 });
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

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
            onPress={() => navigation.goBack()}
          >
            <Image source={Images.back_icon} style={styles.backIcon} />
          </TouchableOpacity>
          <Text style={styles.headerText}>
            {Strings.personal_information_header} 👷🏻
          </Text>
          <Text style={styles.headerDescriptionText}>
            {Strings.personal_information_header_description}
          </Text>
          <KeyboardAvoidingView style={styles.inputContainer}>
            {!isFromSocial && (
              <>
                <Textinput
                  placeholder={Strings.placeholder_create_username}
                  placeholderTextColor={Colors.placeholder}
                  refs={usernameRef}
                  value={personalInfo[0].username}
                  title={Strings.username}
                  inputMode={"email"}
                  error={errors[`username`]}
                  isRequired={true}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  returnKeyType={"next"}
                  onChangeText={(text) =>
                    handleInputChange("username", text.trim())
                  }
                  onSubmitEditing={() => {
                    passwordRef.current.focus();
                  }}
                />

                <Textinput
                  placeholder={Strings.placeholder_password}
                  placeholderTextColor={Colors.placeholder}
                  source={Images.password_icon}
                  title={Strings.password}
                  value={personalInfo[0].password}
                  error={errors[`password`]}
                  isRequired={true}
                  returnKeyType={"next"}
                  autoCapitalize="none"
                  refs={passwordRef}
                  secureTextEntry={true}
                  keyboardType="default"
                  onChangeText={(text) =>
                    handleInputChange("password", text.trim())
                  }
                  onSubmitEditing={() => {
                    firstNameRef.current.focus();
                  }}
                />
              </>
            )}

            <Textinput
              placeholder={Strings.placeholder_first_name}
              placeholderTextColor={Colors.placeholder}
              refs={firstNameRef}
              value={personalInfo[0].firstName}
              title={Strings.first_name}
              inputMode={"default"}
              error={errors[`firstName`]}
              isRequired={true}
              autoCapitalize="words"
              keyboardType="default"
              returnKeyType={"next"}
              onChangeText={(text) =>
                handleInputChange("firstName", text.trim())
              }
              onSubmitEditing={() => {
                middleNameRef.current.focus();
              }}
            />
            <Textinput
              placeholder={Strings.placeholder_middle_name}
              placeholderTextColor={Colors.placeholder}
              refs={middleNameRef}
              value={personalInfo[0].middleName}
              title={Strings.middle_name}
              inputMode={"email"}
              error={errors[`middleName`]}
              isRequired={true}
              autoCapitalize="words"
              keyboardType="email-address"
              returnKeyType={"next"}
              onChangeText={(text) =>
                handleInputChange("middleName", text.trim())
              }
              onSubmitEditing={() => {
                lastNameRef.current.focus();
              }}
            />
            <Textinput
              placeholder={Strings.placeholder_last_name}
              placeholderTextColor={Colors.placeholder}
              refs={lastNameRef}
              value={personalInfo[0].lastName}
              title={Strings.last_name}
              inputMode={"email"}
              error={errors[`lastName`]}
              isRequired={true}
              autoCapitalize="words"
              keyboardType="email-address"
              returnKeyType={"next"}
              onChangeText={(text) =>
                handleInputChange("lastName", text.trim())
              }
              onSubmitEditing={() => {
                emailRef.current.focus();
              }}
            />

            <Textinput
              placeholder={Strings.placeholder_email}
              placeholderTextColor={Colors.placeholder}
              refs={emailRef}
              value={personalInfo[0].email}
              title={Strings.email}
              inputMode={"email"}
              error={errors[`email`]}
              isRequired={true}
              autoCapitalize="none"
              keyboardType="email-address"
              returnKeyType={"next"}
              onChangeText={(text) => handleInputChange("email", text.trim())}
              onSubmitEditing={() => {
                phoneRef.current.focus();
              }}
            />

            <Textinput
              placeholder={Strings.placeholder_phone_number}
              placeholderTextColor={Colors.placeholder}
              refs={phoneRef}
              value={personalInfo[0].phone}
              title={Strings.phone}
              inputMode={"numeric"}
              error={errors[`phone`]}
              maxLength={10}
              isRequired={true}
              autoCapitalize="none"
              keyboardType="numeric"
              returnKeyType={"next"}
              onChangeText={(text) => handleInputChange("phone", text.trim())}
              onSubmitEditing={() => {
                addressRef.current.focus();
              }}
            />

            <Textinput
              placeholder={Strings.placeholder_address}
              placeholderTextColor={Colors.placeholder}
              refs={addressRef}
              value={personalInfo[0].address}
              title={Strings.address}
              inputMode={"email"}
              error={errors[`address`]}
              isRequired={true}
              autoCapitalize="words"
              keyboardType="email-address"
              returnKeyType={"next"}
              onChangeText={(text) => handleInputChange("address", text)}
              onSubmitEditing={() => {
                cityRef.current.focus();
              }}
            />

            <Textinput
              placeholder={Strings.placeholder_city}
              placeholderTextColor={Colors.placeholder}
              refs={cityRef}
              value={personalInfo[0].city}
              title={Strings.city}
              inputMode={"email"}
              error={errors[`city`]}
              isRequired={true}
              autoCapitalize="words"
              keyboardType="email-address"
              returnKeyType={"next"}
              onChangeText={(text) => handleInputChange("city", text)}
              onSubmitEditing={() => {
                provinceRef.current.focus();
              }}
            />

            <Textinput
              placeholder={Strings.placeholder_province}
              placeholderTextColor={Colors.placeholder}
              refs={provinceRef}
              value={personalInfo[0].province}
              title={Strings.province}
              inputMode={"email"}
              error={errors[`province`]}
              isRequired={true}
              autoCapitalize="words"
              keyboardType="email-address"
              returnKeyType={"next"}
              onChangeText={(text) => handleInputChange("province", text)}
              onSubmitEditing={() => {
                countryRef.current.focus();
              }}
            />

            <Textinput
              placeholder={Strings.placeholder_country}
              placeholderTextColor={Colors.placeholder}
              refs={countryRef}
              value={personalInfo[0].country}
              title={Strings.country}
              inputMode={"email"}
              error={errors[`country`]}
              isRequired={true}
              autoCapitalize="words"
              keyboardType="email-address"
              returnKeyType={"next"}
              onChangeText={(text) => handleInputChange("country", text)}
              onSubmitEditing={() => {
                postalCodeRef.current.focus();
              }}
            />

            <Textinput
              placeholder={Strings.placeholder_postal_code}
              placeholderTextColor={Colors.placeholder}
              refs={postalCodeRef}
              value={personalInfo[0].postalCode}
              title={Strings.postal_code}
              inputMode={"numeric"}
              error={errors[`postalCode`]}
              isRequired={true}
              maxLength={15}
              autoCapitalize="none"
              keyboardType="default"
              returnKeyType={"next"}
              onChangeText={(text) =>
                handleInputChange("postalCode", text.trim())
              }
              onSubmitEditing={() => {
                snRef.current.focus();
              }}
            />

            <Textinput
              placeholder={Strings.placeholder_sn}
              placeholderTextColor={Colors.placeholder}
              refs={snRef}
              value={personalInfo[0].sn}
              title={Strings.sn}
              error={errors[`sn`]}
              isRequired={true}
              autoCapitalize="none"
              keyboardType="default"
              returnKeyType={"next"}
              onChangeText={(text) => handleInputChange("sn", text.trim())}
              onSubmitEditing={handleSubmit}
            />

            <PrimaryButton string={Strings.next} onPress={handleSubmit} />
          </KeyboardAvoidingView>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default PersonalInformationScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: ScaleSize.spacing_large,
    paddingTop: ScaleSize.spacing_large,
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
  headerText: {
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
  inputContainer: {
    width: "100%",
    marginVertical: ScaleSize.spacing_semi_large - 5,
  },
});
