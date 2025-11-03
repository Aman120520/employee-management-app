import {
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useRef, useState } from "react";
import { ScaleSize } from "../../../Resources/ScaleSize";
import { Colors } from "../../../Resources/Colors";
import { Images } from "../../../Resources/Images";
import Strings from "../../../Resources/Strings";
import { TextFontSize } from "../../../Resources/TextFontSize";
import { AppFonts } from "../../../Resources/AppFonts";
import { useDispatch, useSelector } from "react-redux";
import PrimaryButton from "../../../Components/PrimaryButton";
import DocumentDilog from "../../../Components/DocumentDilog";
import ImagePicker from "react-native-image-crop-picker";
import ImagePickerDilouge from "../../../Components/ImagePickerDialog";
import {
  SignUp,
  setDocumentList,
  uploadDocuments,
} from "../../../Actions/AuthenticationAction";
import Utils from "../../../Helpers/Utils";
import { sha512 } from "js-sha512";
import LoaderDialog from "../../../Components/LoaderDialog";
import Textinput from "../../../Components/TextInput";

const DocumentsScreen = ({ navigation, route }) => {
  const [licenseImagePressed, setLicenseImagePressed] = useState();
  const [govermentIdImagePressed, setGovermentIdImagePressed] = useState();
  const [tcpImagePressed, setTcpImagePressed] = useState();
  const [popupOpen, setPopupOpen] = useState(false);
  const { isLoading, infoList, contactList, documentList } = useSelector(
    (state) => state.Authentication
  );
  const dispatch = useDispatch();

  const initialFormState = {
    licenseImage: documentList?.licenseImage ? documentList?.licenseImage : "",
    govermentIdImage: documentList?.govermentIdImage
      ? documentList?.govermentIdImage
      : "",
    tcpImage: documentList?.tcpImage ? documentList?.tcpImage : "",
    transitNumber: documentList?.transitNumber
      ? documentList?.transitNumber
      : "",
    instituteNumber: documentList?.instituteNumber
      ? documentList?.instituteNumber
      : "",
    accountNumber: documentList?.accountNumber
      ? documentList?.accountNumber
      : "",
    tdiForm: documentList?.tdiForm ? documentList?.tdiForm : "",
  };

  /////////////// States /////////////////
  const [documents, setDocuments] = useState([initialFormState]);
  const [errors, setErrors] = useState({});

  /////////////// Refs ////////////////
  const transitNumberRef = useRef(null);
  const institutionNumberRef = useRef(null);
  const accountNumberRef = useRef(null);
  const tdiFormRef = useRef(null);

  const handleInputChange = (field, value) => {
    const updatedInfo = { ...documents[0], [field]: value };
    setDocuments([updatedInfo]);
    dispatch(setDocumentList(updatedInfo));
    const updatedErrors = { ...errors };
    delete updatedErrors[field];
    setErrors(updatedErrors);
  };

  ///////// For TakePicture ////////
  const handleTakePicture = async () => {
    setPopupOpen(false);
    setTimeout(
      async () => {
        try {
          const selectedImages = await ImagePicker.openCamera({
            mediaType: "photo",
            cropping: true,
            cropperCircleOverlay: false,
            compressImageQuality: 0.4,
          });

          if (licenseImagePressed === true) {
            handleInputChange("licenseImage", selectedImages.path);
          } else if (govermentIdImagePressed === true) {
            handleInputChange("govermentIdImage", selectedImages.path);
          } else if (tcpImagePressed === true) {
            handleInputChange("tcpImage", selectedImages.path);
          }
        } catch (error) {
          console.log("Error selecting image:", error);
        }
      },
      Platform.OS === "ios" ? 1000 : 0
    );
  };

  ////////// For ChoosePicture ////////////
  const handleChooseFromGallery = () => {
    setPopupOpen(false);
    setTimeout(
      async () => {
        ImagePicker.openPicker({
          mediaType: "photo",
          cropping: true,
          cropperCircleOverlay: false,
          compressImageQuality: 0.4,
        })
          .then((selectedImages) => {
            if (licenseImagePressed === true) {
              handleInputChange("licenseImage", selectedImages.path);
            } else if (govermentIdImagePressed === true) {
              handleInputChange("govermentIdImage", selectedImages.path);
            } else if (tcpImagePressed === true) {
              handleInputChange("tcpImage", selectedImages.path);
            }
          })
          .catch((error) => {
            console.log("Image picker error: ", error);
          });
      },
      Platform.OS === "ios" ? 1000 : 0
    );
  };

  const handleSubmit = () => {
    if (validateForm()) {
      valid();
    }
  };
  ////////////// Function for validation /////////////
  const valid = async () => {
    var isValid = true;
    const hashedPassword = sha512(infoList?.password);

    if (validateForm()) {
      isValid = true;
    } else {
      isValid = false;
    }
    var body = {
      first_name: infoList?.firstName,
      middle_name: infoList?.middleName,
      last_name: infoList?.lastName,
      user_name: infoList?.username,
      email: infoList?.email,
      password: hashedPassword,
      phone_number: infoList?.phone,
      address: infoList?.address,
      city: infoList?.city,
      province: infoList?.province,
      country: infoList?.country,
      postal_code: infoList?.postalCode,
      s_n: infoList?.sn,
      transit_number: documents[0]?.transitNumber,
      institution_number: documents[0]?.instituteNumber,
      account_number: documents[0]?.accountNumber,
      tdi_form: documents[0]?.tdiForm,
      device_type: 0,
      device_token: "asasdasdasd",
      contacts: contactList,
      social_type: 1,
      social_id: "110264377345554366462",
    };
    if (isValid) {
      if (await Utils.isNetworkConnected()) {
        dispatch(
          SignUp(body, async (data, isSuccess) => {
            if (isSuccess === true) {
              uploadDocumentFiles(1, data.data.user_id);
              await AsyncStorage.setItem("@id", data.data.user_id + "");
              await AsyncStorage.setItem(
                "@authorization_token",
                data.data.authorization_token
              );
            }
          })
        );
      }
    }
  };

  /////////////////// Function for Document files upload ///////////////////
  const uploadDocumentFiles = async (type, id) => {
    try {
      var body = new FormData();
      body.append("user_id", id);
      body.append("type", type);
      if (type === 1) {
        body.append("document_file", {
          uri: documents[0]?.licenseImage,
          type: "image/jpg",
          name: documents[0]?.licenseImage.replace(/^.*[\\/]/, ""),
          filename: documents[0]?.licenseImage.replace(/^.*[\\/]/, ""),
        });
      } else if (type === 2) {
        body.append("document_file", {
          uri: documents[0]?.govermentIdImage,
          type: "image/jpg",
          name: documents[0]?.govermentIdImage.replace(/^.*[\\/]/, ""),
          filename: documents[0]?.govermentIdImage.replace(/^.*[\\/]/, ""),
        });
      } else if (type === 3) {
        body.append("document_file", {
          uri: documents[0]?.tcpImage,
          type: "image/jpg",
          name: documents[0]?.tcpImage.replace(/^.*[\\/]/, ""),
          filename: documents[0]?.tcpImage.replace(/^.*[\\/]/, ""),
        });
      }

      dispatch(
        await uploadDocuments(body, async (data, isSuccess) => {
          if (isSuccess === true) {
            if (type === 1) {
              uploadDocumentFiles(2, id);
            } else if (type === 2) {
              uploadDocumentFiles(3, id);
            } else if (type === 3) {
              navigation.reset({
                index: 0,
                routes: [{ name: "LoginScreen" }],
              });
            }
          }
        })
      );
    } catch (error) {
      console.log(error);
    }
  };

  // Validation for the form
  const validateForm = () => {
    let tempErrors = {};
    const data = documents[0];
    if (!data.licenseImage) {
      tempErrors[`licenseImage`] = true;
    }
    if (!data.govermentIdImage) {
      tempErrors[`govermentIdImage`] = true;
    }
    if (!data.tcpImage) {
      tempErrors[`tcpImage`] = true;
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
          <Text style={styles.headerText}>{Strings.documents} 📃</Text>
          <Text style={styles.headerDescriptionText}>
            {Strings.documents_header}
          </Text>
          <View
            style={{
              flexDirection: "row",
              width: "100%",
              marginTop: ScaleSize.spacing_small,
            }}
          >
            <DocumentDilog
              title={Strings.drivers_license}
              width={"50%"}
              error={errors[`licenseImage`]}
              source={documents[0]?.licenseImage}
              onPress={() => {
                setGovermentIdImagePressed(false);
                setTcpImagePressed(false);
                setLicenseImagePressed(true);
                setPopupOpen(true);
              }}
              onClose={() => {
                handleInputChange("licenseImage", null);
              }}
            />
            <DocumentDilog
              title={Strings.government_photo}
              width={"50%"}
              error={errors[`govermentIdImage`]}
              source={documents[0]?.govermentIdImage}
              onPress={() => {
                setTcpImagePressed(false);
                setLicenseImagePressed(false);
                setGovermentIdImagePressed(true);
                setPopupOpen(true);
              }}
              onClose={() => {
                handleInputChange("govermentIdImage", null);
              }}
            />
          </View>
          <DocumentDilog
            title={Strings.traffic_control_person_certification}
            width={"100%"}
            source={documents[0]?.tcpImage}
            error={errors[`tcpImage`]}
            onPress={() => {
              setLicenseImagePressed(false);
              setGovermentIdImagePressed(false);
              setTcpImagePressed(true);
              setPopupOpen(true);
            }}
            onClose={() => {
              handleInputChange("tcpImage", null);
            }}
          />

          <Text style={styles.voidTitleText}>{Strings.void_cheque}</Text>
          <Textinput
            placeholder={Strings.transit_number}
            placeholderTextColor={Colors.placeholder}
            title={Strings.transit_number}
            value={documents[0]?.transitNumber}
            numberOfLines={1}
            returnKeyType={"next"}
            refs={transitNumberRef}
            keyboardType="numeric"
            onChangeText={(text) =>
              handleInputChange("transitNumber", text.trim())
            }
            onSubmitEditing={() => institutionNumberRef.current.focus()}
          />
          <Textinput
            placeholder={Strings.institution_number}
            placeholderTextColor={Colors.placeholder}
            title={Strings.institution_number}
            value={documents[0]?.instituteNumber}
            refs={institutionNumberRef}
            numberOfLines={1}
            returnKeyType={"next"}
            keyboardType="numeric"
            onChangeText={(text) =>
              handleInputChange("instituteNumber", text.trim())
            }
            onSubmitEditing={() => accountNumberRef.current.focus()}
          />
          <Textinput
            placeholder={Strings.account_number}
            placeholderTextColor={Colors.placeholder}
            title={Strings.account_number}
            value={documents[0]?.accountNumber}
            numberOfLines={1}
            refs={accountNumberRef}
            returnKeyType={"next"}
            keyboardType="numeric"
            onChangeText={(text) =>
              handleInputChange("accountNumber", text.trim())
            }
            onSubmitEditing={() => tdiFormRef.current.focus()}
          />
          {/* <Text style={styles.voidTitleText}>{Strings.tdi_form}</Text> */}
          <Textinput
            placeholder={Strings.tdi_form}
            placeholderTextColor={Colors.placeholder}
            title={Strings.tdi_form}
            refs={tdiFormRef}
            value={documents[0]?.tdiForm}
            numberOfLines={1}
            keyboardType="numeric"
            returnKeyType={"done"}
            onChangeText={(text) => handleInputChange("tdiForm", text.trim())}
            onSubmitEditing={handleSubmit}
          />
          {/* <View style={styles.chequeDetailsContainer}>
            <View style={styles.rowTabs}>
              <Text style={styles.rowTitleText}>
                {Strings.transit_number} :{" "}
              </Text>
              <TextInput
                style={styles.Textinput}
                value={documents[0]?.transitNumber}
                numberOfLines={1}
                returnKeyType={"next"}
                ref={transitNumberRef}
                keyboardType="numeric"
                onChangeText={(text) =>
                  handleInputChange("transitNumber", text.trim())
                }
                onSubmitEditing={() => institutionNumberRef.current.focus()}
                textAlignVertical="bottom"
              />
            </View>
            {errors[`transitNumber`] && (
              <Text style={styles.errorText}>{errors[`transitNumber`]}</Text>
            )}
            <View style={styles.rowTabs}>
              <Text style={styles.rowTitleText}>
                {Strings.institution_number} :{" "}
              </Text>
              <TextInput
                style={styles.Textinput}
                value={documents[0]?.instituteNumber}
                ref={institutionNumberRef}
                numberOfLines={1}
                returnKeyType={"next"}
                keyboardType="numeric"
                onChangeText={(text) =>
                  handleInputChange("instituteNumber", text.trim())
                }
                onSubmitEditing={() => accountNumberRef.current.focus()}
                textAlignVertical="bottom"
              />
            </View>
            {errors[`instituteNumber`] && (
              <Text style={styles.errorText}>{errors[`instituteNumber`]}</Text>
            )}
            <View style={styles.rowTabs}>
              <Text style={styles.rowTitleText}>
                {Strings.account_number} :{" "}
              </Text>
              <TextInput
                style={styles.Textinput}
                value={documents[0]?.accountNumber}
                numberOfLines={1}
                ref={accountNumberRef}
                returnKeyType={"next"}
                keyboardType="numeric"
                onChangeText={(text) =>
                  handleInputChange("accountNumber", text.trim())
                }
                onSubmitEditing={() => tdiFormRef.current.focus()}
                textAlignVertical="bottom"
              />
            </View>
            {errors[`accountNumber`] && (
              <Text style={styles.errorText}>{errors[`accountNumber`]}</Text>
            )}
          </View>
          <View style={styles.tdiFormTab}>
            <Text style={styles.tdiFormTitleText}>{Strings.tdi_form} : </Text>
            <TextInput
              style={styles.tdiFormTextinput}
              ref={tdiFormRef}
              value={documents[0]?.tdiForm}
              numberOfLines={1}
              returnKeyType={"done"}
              onChangeText={(text) => handleInputChange("tdiForm", text.trim())}
              onSubmitEditing={handleSubmit}
              textAlignVertical="bottom"
            />
          </View>
          {errors[`tdiForm`] && (
            <Text
              style={[styles.errorText, { bottom: ScaleSize.spacing_small }]}
            >
              {errors[`tdiForm`]}
            </Text>
          )} */}
          <Text style={styles.noteText}>{Strings.link_note}</Text>
          <View
            style={{
              marginVertical: ScaleSize.spacing_medium,
              top: Platform.OS === "ios" ? ScaleSize.spacing_small : 0,
            }}
          >
            <PrimaryButton string={Strings.next} onPress={handleSubmit} />
          </View>
          <ImagePickerDilouge
            popupOpen={popupOpen}
            handlePopup={() => setPopupOpen(false)}
            handleTakePicture={handleTakePicture}
            handleChooseFromGallery={handleChooseFromGallery}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default DocumentsScreen;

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
  voidTitleText: {
    alignSelf: "flex-start",
    fontSize: TextFontSize.small_text,
    color: Colors.black,
    left: ScaleSize.spacing_very_small - 2,
    marginTop: ScaleSize.spacing_medium,
    fontFamily: AppFonts.medium,
  },
  chequeDetailsContainer: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: ScaleSize.spacing_large,
  },
  rowTabs: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    marginVertical: ScaleSize.spacing_small,
  },
  rowTitleText: {
    top: ScaleSize.spacing_small,
    textAlign: "left",
    fontSize: TextFontSize.small_text,
    color: Colors.black,
    fontFamily: AppFonts.regular,
  },
  Textinput: {
    borderBottomWidth: 1,
    paddingBottom: ScaleSize.spacing_very_small,
    textAlignVertical: "bottom",
    borderColor: Colors.black,
    top: Platform.OS === "ios" ? ScaleSize.spacing_small : 0,
    flex: 1,
    color: Colors.black,
  },
  tdiFormTab: {
    width: "100%",
    alignItems: "center",
    flexDirection: "row",
    marginTop: ScaleSize.spacing_semi_medium,
  },
  tdiFormTitleText: {
    alignSelf: "flex-start",
    fontSize: TextFontSize.small_text,
    color: Colors.black,
    fontFamily: AppFonts.regular,
  },
  tdiFormTextinput: {
    borderBottomWidth: 1,
    paddingBottom: ScaleSize.spacing_very_small,
    textAlignVertical: "bottom",
    borderColor: Colors.black,
    width: "70%",
    bottom: Platform.OS === "ios" ? 0 : ScaleSize.spacing_semi_medium,
    color: Colors.black,
  },
  noteText: {
    color: Colors.light_gray,
    fontFamily: AppFonts.regular,
    top: Platform.OS === "ios" ? ScaleSize.spacing_small : 0,
    fontSize: TextFontSize.very_small_text,
  },
  errorText: {
    fontFamily: AppFonts.medium,
    fontSize: TextFontSize.very_small_text,
    color: Colors.red,
    marginHorizontal: ScaleSize.spacing_medium,
    alignSelf: "flex-start",
    width: "100%",
    marginTop: ScaleSize.spacing_semi_medium,
    marginBottom: ScaleSize.spacing_small,
    right: ScaleSize.spacing_medium,
  },
});
