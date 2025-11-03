import {
  Image,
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
import Utils from "../../Helpers/Utils";
import { useDispatch, useSelector } from "react-redux";
import { UpdatePassword } from "../../Actions/AuthenticationAction";
import LoaderDialog from "../../Components/LoaderDialog";
const { sha512 } = require("js-sha512");

const CreatePasswordScreen = ({ navigation, route }) => {
  ////////////////// States //////////////////
  const [password, setPassword] = useState("");
  const [rePassword, setRePassword] = useState("");
  const [isDisable, setIsDisable] = useState(true);

  ////////////// Erros //////////////
  const [rePasswordError, setRePasswordError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);

  ////////////// Refs ///////////////
  const rePasswordRef = useRef(null);
  const passwordRef = useRef(null);
  const dispatch = useDispatch();
  const { isLoading } = useSelector((state) => state.Authentication);

  useEffect(() => {
    if (password && rePassword) {
      setIsDisable(false);
    } else {
      setIsDisable(true);
    }
  }, [password, rePassword]);

  useEffect(() => {
    if (passwordError || rePasswordError) {
      setIsDisable(true);
    } else {
      setIsDisable(true);
    }
  }, [passwordError, rePasswordError]);

  async function createPassword() {
    var isValid = true;
    if (!Utils.isPasswordValid(password)) {
      isValid = false;
      setPasswordError(Strings.invalid_password);
    }
    if (isValid) {
      if (await Utils.isNetworkConnected()) {
        if (password !== rePassword) {
          setPasswordError(Strings.password_not_matched);
          setRePasswordError(Strings.password_not_matched);
          return;
        }
        var body = {
          token: route?.params?.token,
          password: sha512(password),
        };
        dispatch(
          UpdatePassword(body, (data, isSuccess) => {
            if (isSuccess) {
              navigation.reset({
                index: 0,
                routes: [{ name: "PasswordUpdatedScreen" }],
              });
            }
          })
        );
      }
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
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
          <Text style={styles.forgotPassText}>
            {Strings.create_new_password} 🔐
          </Text>
          <Text style={styles.headerDescriptionText}>
            {Strings.create_password_description}
          </Text>

          <View
            style={{
              width: "100%",
              marginTop: ScaleSize.spacing_semi_medium,
            }}
          >
            <Textinput
              placeholder={Strings.placeholder_password}
              placeholderTextColor={Colors.placeholder}
              source={Images.password_icon}
              title={Strings.password}
              value={password}
              error={passwordError}
              isRequired={true}
              returnKeyType={"next"}
              autoCapitalize="none"
              refs={passwordRef}
              secureTextEntry={true}
              keyboardType="default"
              onChangeText={(text) => {
                setPassword(text.trim());
                setPasswordError(false);
                setRePasswordError(false);
              }}
              onSubmitEditing={() => rePasswordRef.current.focus()}
            />
            <Textinput
              placeholder={Strings.re_type_password}
              placeholderTextColor={Colors.placeholder}
              source={Images.password_icon}
              title={Strings.re_type_password}
              value={rePassword}
              error={rePasswordError}
              returnKeyType={"done"}
              isRequired={true}
              autoCapitalize="none"
              refs={rePasswordRef}
              secureTextEntry={true}
              keyboardType="default"
              onChangeText={(text) => {
                setRePassword(text.trim());
                setRePasswordError(false);
                setPasswordError(false);
              }}
              onSubmitEditing={createPassword}
            />
          </View>
        </View>
        <View>
          <PrimaryButton
            string={Strings.confirm}
            isDisable={isDisable}
            onPress={createPassword}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CreatePasswordScreen;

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
});
