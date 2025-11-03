import {
  Image,
  ImageBackground,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { Images } from "../../Resources/Images";
import Header from "../../Components/Header";
import { ScaleSize } from "../../Resources/ScaleSize";
import { Colors } from "../../Resources/Colors";
import RequestTimeOffButton from "../../Components/RequestTimeOff/RequestTimeOffButton";
import DocumentDilog from "../../Components/DocumentDilog";
import ImagePicker from "react-native-image-crop-picker";
import ImagePickerDilouge from "../../Components/ImagePickerDialog";
import RequestTimeOffCalendar from "../../Components/RequestTimeOff/RequestTimeOffCalendar";
import moment from "moment";
import DelegateModal from "../../Components/RequestTimeOff/DelegateModal";
import PrimaryButton from "../../Components/PrimaryButton";
import RequestConfirmationModal from "../../Components/RequestTimeOff/RequestConfirmationModal";
import ChooseTimeOffModel from "../../Components/RequestTimeOff/ChooseTimeOffModel";
import Strings from "../../Resources/Strings";

const RequestTimeOffScreen = ({ navigation, route }) => {
  const [popupOpen, setPopupOpen] = useState(false);
  const [isDelegateOpen, setIsDelegateOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isImagePickerOpen, setIsImagePickerOpen] = useState(false);
  const [date, setDate] = useState();
  const [files, setFiles] = useState([]);
  const dateRef = useRef(null);

  const data = [
    { key: 1, role: Strings.product_manager },
    { key: 2, role: Strings.UI_UX_designer },
    { key: 3, role: Strings.product_manager },
    { key: 4, role: Strings.fullstack_developer },
  ];

  useEffect(() => {
    console.log("FILESSSS", files);
  }, [files]);

  ///////// For TakePicture ////////
  const handleTakePicture = async () => {
    setIsImagePickerOpen(false);
    setTimeout(
      async () => {
        try {
          const selectedImages = await ImagePicker.openCamera({
            multiple: true,
            mediaType: "photo",
            compressImageQuality: 0.4,
          });
          setFiles([...files, selectedImages]);
        } catch (error) {
          console.log("Error selecting image:", error);
        }
      },
      Platform.OS === "ios" ? 1000 : 0
    );
  };

  ////////// For ChoosePicture ////////////
  // const handleChooseFromGallery = () => {
  //   setIsImagePickerOpen(false);
  //   setTimeout(
  //     async () => {
  //       ImagePicker.openPicker({
  //         multiple: true,
  //         mediaType: "photo",
  //         compressImageQuality: 0.4,
  //       })
  //         .then((selectedImages) => {
  //           setFiles([...files, ...selectedImages]);
  //         })
  //         .catch((error) => {
  //           console.log("Image picker error: ", error);
  //         });
  //     },
  //     Platform.OS === "ios" ? 1000 : 0
  //   );
  // };

  ////////// For ChoosePicture ////////////
  const handleChooseFromGallery = () => {
    setIsImagePickerOpen(false);
    setTimeout(
      async () => {
        ImagePicker.openPicker({
          multiple: true,
          mediaType: "photo",
          compressImageMaxWidth: 1200,
          compressImageMaxHeight: 1200,
          compressImageQuality: 0.7,
        })
          .then((selectedImages) => {
            setFiles([...files, ...selectedImages]);
          })
          .catch((error) => {
            console.log("Image picker error: ", error);
          });
      },
      Platform.OS === "ios" ? 1000 : 0
    );
  };

  const delegateData = [
    {
      key: 1,
      profile: Images.avatar1,
      name: "Aspen Kentar",
      role: "Lead UI/UX Designer",
    },
    {
      key: 2,
      profile: Images.avatar2,
      name: "Tatian Rhiel Madsen",
      role: "Sr. UI/UX Designer",
    },
    {
      key: 3,
      profile: Images.avatar3,
      name: "Adison Calzoni",
      role: "Mid UI/UX Designer",
    },
    {
      key: 4,
      profile: Images.avatar4,
      name: "Maren Ehiel Madsen",
      role: "Lead UI/UX Designer",
    },
    {
      key: 5,
      profile: Images.avatar5,
      name: "Gerid Johnson",
      role: "Jr. UI/UX Designer",
    },
    {
      key: 6,
      profile: Images.avatar6,
      name: "Thomas Alfa",
      role: "Jr. UI/UX Designer",
    },
    {
      key: 1,
      profile: Images.avatar1,
      name: "Aspen Kentar",
      role: "Lead UI/UX Designer",
    },
    {
      key: 2,
      profile: Images.avatar2,
      name: "Tatian Rhiel Madsen",
      role: "Sr. UI/UX Designer",
    },
    {
      key: 3,
      profile: Images.avatar3,
      name: "Adison Calzoni",
      role: "Mid UI/UX Designer",
    },
    {
      key: 4,
      profile: Images.avatar4,
      name: "Maren Ehiel Madsen",
      role: "Lead UI/UX Designer",
    },
    {
      key: 5,
      profile: Images.avatar5,
      name: "Gerid Johnson",
      role: "Jr. UI/UX Designer",
    },
    {
      key: 6,
      profile: Images.avatar6,
      name: "Thomas Alfa",
      role: "Jr. UI/UX Designer",
    },
  ];

  const handleDelete = (index) => {
    const newFiles = [...files];
    newFiles.splice(index, 1);
    setFiles(newFiles);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ImageBackground
        source={Images.homescreen_bg}
        style={styles.headerContainer}
      >
        <Header
          title={Strings.request_time_off}
          goBack={() => navigation.goBack()}
        />
      </ImageBackground>
      <ScrollView
        style={styles.scrollview}
        showsVerticalScrollIndicator={false}
      >
        <RequestTimeOffButton
          placeholder={Strings.time_off}
          title={Strings.time_off_type}
          source={Images.briefcase_icon}
          isRequired={true}
          onPress={() => setPopupOpen(true)}
        />
        <RequestTimeOffCalendar
          value={date}
          mode="datetime"
          placeholder={Strings.date}
          ref={dateRef}
          source={Images.date_icon}
          isRequired={true}
          title={Strings.select_date}
          // minimumDate={
          //   timeZone
          //     ? new Date(
          //         moment()
          //           .tz(timeZone)
          //           .format("YYYY-MM-DDTHH:mm:ss")
          //       )
          //     : new Date()
          // }
          placeholderText={"Date"}
          // timeZone={timeZone}
          disabled={false}
          isMultiple={true}
          // error={dateError}
          onConfirm={(value) => {
            setDate(value);
          }}
          onCancel={() => setDate("")}
        />
        <RequestTimeOffButton
          placeholder={Strings.delegate_to_optional}
          title={Strings.delegate_to}
          isRequired={false}
          source={Images.person_icon}
          onPress={() => setIsDelegateOpen(true)}
        />

        <DocumentDilog
          title={Strings.attach_file_optional}
          width={"100%"}
          data={files}
          isMuliple={true}
          size={Strings.max_file_20_mb}
          onPress={() => {
            setIsImagePickerOpen(true);
          }}
        />
        {/* {files.slice(0, 3).map((image, index) => (
            <View style={styles.selectedImageTab} key={index}>
              <Image
                source={{ uri: image.path }}
                style={styles.selectedImage}
              />
            </View>
          ))} */}
        {popupOpen && (
          <ChooseTimeOffModel
            string={Strings.choose_time_off}
            data={data}
            popupOpen={popupOpen}
            closeModal={() => setPopupOpen(false)}
          />
        )}
        <ImagePickerDilouge
          popupOpen={isImagePickerOpen}
          handlePopup={() => setIsImagePickerOpen(false)}
          handleTakePicture={handleTakePicture}
          handleChooseFromGallery={handleChooseFromGallery}
        />
        <DelegateModal
          string={Strings.delegate_to}
          data={delegateData}
          popupOpen={isDelegateOpen}
          closeModal={() => setIsDelegateOpen(false)}
        />
        <RequestConfirmationModal
          popupOpen={isConfirmOpen}
          closeModal={() => setIsConfirmOpen(false)}
        />
      </ScrollView>
      <View style={styles.confirmBtnContainer}>
        <PrimaryButton
          string={Strings.confirm}
          onPress={() => setIsConfirmOpen(true)}
        />
      </View>
    </SafeAreaView>
  );
};

export default RequestTimeOffScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingBottom: ScaleSize.spacing_semi_medium - 5,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "space-between",
  },
  scrollview: {
    paddingHorizontal: ScaleSize.spacing_medium,
    paddingTop: ScaleSize.spacing_medium,
    paddingBottom: ScaleSize.spacing_extra_large,
    flexGrow: 1,
    width: "100%",
    backgroundColor: "white",
  },
  flatList: {
    flexGrow: 1,
    backgroundColor: Colors.white,
  },
  headerContainer: {
    height: ScaleSize.spacing_extra_large * 1.3,
    width: "100%",
    resizeMode: "contain",
    padding: ScaleSize.spacing_medium,
    backgroundColor: Colors.black,
    position: "relative",
    alignItems: "center",
  },
  closeBtn: {
    position: "absolute",
    zIndex: 1,
    top: -5,
    right: -ScaleSize.spacing_small,
    backgroundColor: Colors.primary,
    borderRadius: ScaleSize.spacing_small,
    padding: 2,
    height: ScaleSize.small_icon * 1.3,
    width: ScaleSize.small_icon * 1.3,
  },
  closeIcon: {
    height: "100%",
    width: "100%",
    resizeMode: "contain",
    tintColor: Colors.white,
  },
  selectedImageArea: {
    flex: 1,
    width: "100%",
    flexWrap: "wrap",
    paddingVertical: ScaleSize.spacing_small,
    justifyContent: "flex-start",
    alignItems: "center",
    flexDirection: "row",
  },
  selectedImageTab: {
    justifyContent: "center",
    alignItems: "center",
    height: ScaleSize.small_image - 4,
    width: ScaleSize.small_image - 4,
    margin: ScaleSize.spacing_very_small,
    marginVertical: ScaleSize.spacing_small,
  },
  selectedImage: {
    height: "100%",
    width: "100%",
    resizeMode: "cover",
    overflow: "hidden",
    borderRadius: ScaleSize.smallest_border_radius,
  },
  confirmBtnContainer: {
    height: ScaleSize.spacing_extra_large * 1.2,
    width: "100%",
    backgroundColor: "white",
    paddingHorizontal: ScaleSize.spacing_medium,
  },
});
