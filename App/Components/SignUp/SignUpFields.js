import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useRef, useState } from "react";
import { ScaleSize } from "../../Resources/ScaleSize";
import { Colors } from "../../Resources/Colors";
import { Images } from "../../Resources/Images";
import Strings from "../../Resources/Strings";
import { TextFontSize } from "../../Resources/TextFontSize";
import { AppFonts } from "../../Resources/AppFonts";
import Textinput from "../TextInput";
import PrimaryButton from "../PrimaryButton";
import { useDispatch, useSelector } from "react-redux";
import { setContactList } from "../../Actions/AuthenticationAction";
import Utils from "../../Helpers/Utils";

const SignUpFields = ({ navigation }) => {
  const initialFormState = {
    firstName: "",
    lastName: "",
    relationship: "",
    telNo: "",
    address: "",
    city: "",
    province: "",
    postalCode: "",
  };

  const inputRefs = useRef([]);
  const dispatch = useDispatch();
  const { contactList } = useSelector((state) => state.Authentication);
  const [contacts, setContacts] = useState(
    contactList?.length ? contactList : [initialFormState]
  );
  const [errors, setErrors] = useState({});
  const scrollViewRef = useRef(null);

  // Add a new contact form when "Add Another" button is clicked
  const addNewContactForm = () => {
    if (contacts.length < 2) {
      setContacts([...contacts, initialFormState]);
    }
  };

  // Remove a contact form when "Remove" button is clicked
  const removeContactForm = (index) => {
    if (contacts.length > 1) {
      const updatedContacts = contacts.filter((_, i) => i !== index);
      setContacts(updatedContacts);
      dispatch(setContactList(updatedContacts));

      const tempErrors = { ...errors };

      // Remove errors only for the specific form being removed
      Object.keys(errors).forEach((errorKey) => {
        if (errorKey.endsWith(`_${index}`)) {
          delete tempErrors[errorKey];
        }
      });
      setErrors(tempErrors);
    }
  };

  // Handle change for each input field
  const handleInputChange = (index, field, value) => {
    const updatedContacts = [...contacts];
    updatedContacts[index] = { ...updatedContacts[index], [field]: value };
    setContacts(updatedContacts);
    dispatch(setContactList(updatedContacts));
    const updatedErrors = { ...errors };
    delete updatedErrors[`${field}_${index}`];
    setErrors(updatedErrors);
  };

  const handleSubmit = () => {
    if (validateForm()) {
      navigation.navigate("DocumentsScreen");
    }
  };

  // Validation for the form
  const validateForm = () => {
    let tempErrors = {};
    contacts?.forEach((contact, index) => {
      if (!contact.firstName.trim()) {
        tempErrors[`firstName_${index}`] = Strings.blank_firstName;
        inputRefs.current[index]?.firstName?.focus();
        scrollViewRef.current?.scrollTo({ y: 0 });
      }
      if (!contact.lastName.trim()) {
        tempErrors[`lastName_${index}`] = Strings.blank_firstName;
        inputRefs.current[index]?.lastName?.focus();
        scrollViewRef.current?.scrollTo({ y: 0 });
      }
      if (!contact.relationship.trim()) {
        tempErrors[`relationship_${index}`] = Strings.blank_relationship;
        inputRefs.current[index]?.relationship?.focus();
        scrollViewRef.current?.scrollTo({ y: 0 });
      }
      if (!contact.telNo.trim()) {
        tempErrors[`telNo_${index}`] = Strings.blank_telNo;
        inputRefs.current[index]?.telNo?.focus();
        scrollViewRef.current?.scrollTo({ y: 0 });
      } else if (!Utils.isPhoneNumberValid(contact.telNo.trim())) {
        tempErrors[`telNo_${index}`] = Strings.invalid_telNo;
        inputRefs.current[index]?.telNo?.focus();
        scrollViewRef.current?.scrollTo({ y: 0 });
      }
      if (!contact.address.trim()) {
        tempErrors[`address_${index}`] = Strings.blank_address;
        inputRefs.current[index]?.address?.focus();
        scrollViewRef.current?.scrollTo({ y: 0 });
      }
      if (!contact.city.trim()) {
        tempErrors[`city_${index}`] = Strings.blank_city;
        inputRefs.current[index]?.city?.focus();
        scrollViewRef.current?.scrollTo({ y: 0 });
      }
      if (!contact.province.trim()) {
        tempErrors[`province_${index}`] = Strings.blank_province;
        inputRefs.current[index]?.province?.focus();
        scrollViewRef.current?.scrollTo({ y: 0 });
      }
      if (!contact.postalCode.trim()) {
        tempErrors[`postalCode_${index}`] = Strings.blank_postalCode;
        inputRefs.current[index]?.postalCode?.focus();
        scrollViewRef.current?.scrollTo({ y: 0 });
      } else if (!/^[A-Za-z0-9]+$/.test(contact.postalCode.trim())) {
        tempErrors[`postalCode_${index}`] = Strings.invalid_postalCode;
        inputRefs.current[index]?.postalCode?.focus();
        scrollViewRef.current?.scrollTo({ y: 0 });
      }
    });
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleFocusNext = (currentIndex, nextIndex) => {
    const currentRef = inputRefs.current[currentIndex];
    if (currentRef && currentRef[nextIndex]) {
      currentRef[nextIndex].focus();
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      ref={scrollViewRef}
      persistentScrollbar={true}
      showsVerticalScrollIndicator={false}
      nestedScrollEnabled
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
      contentInsetAdjustmentBehavior="automatic"
    >
      {contacts.map((contact, index) => (
        <View key={index} style={styles.textInputContainer}>
          {index === 1 ? (
            <Text style={styles.headerText}>
              {Strings.other_emergency_contacts}{" "}
            </Text>
          ) : null}
          <Textinput
            placeholder={Strings.emergency_contacts_first_name}
            placeholderTextColor={Colors.placeholder}
            value={contact.firstName}
            title={Strings.first_name}
            inputMode={"default"}
            isRequired={true}
            autoCapitalize="words"
            keyboardType="default"
            refs={(ref) =>
              (inputRefs.current[index] = {
                ...inputRefs.current[index],
                firstName: ref,
              })
            }
            returnKeyType={"next"}
            error={errors[`firstName_${index}`]}
            onChangeText={(text) =>
              handleInputChange(index, "firstName", text.trim())
            }
            onSubmitEditing={() => handleFocusNext(index, "lastName")}
          />

          <Textinput
            placeholder={Strings.emergency_contacts_last_name}
            placeholderTextColor={Colors.placeholder}
            value={contact.lastName}
            title={Strings.last_name}
            inputMode={"email"}
            refs={(ref) =>
              (inputRefs.current[index] = {
                ...inputRefs.current[index],
                lastName: ref,
              })
            }
            isRequired={true}
            autoCapitalize="words"
            keyboardType="email-address"
            error={errors[`lastName_${index}`]}
            returnKeyType={"next"}
            onChangeText={(text) =>
              handleInputChange(index, "lastName", text.trim())
            }
            onSubmitEditing={() => handleFocusNext(index, "relationship")}
          />

          <Textinput
            placeholder={Strings.emergency_contacts_relationship}
            placeholderTextColor={Colors.placeholder}
            value={contact.relationship}
            title={Strings.relationship}
            inputMode={"email"}
            isRequired={true}
            refs={(ref) =>
              (inputRefs.current[index] = {
                ...inputRefs.current[index],
                relationship: ref,
              })
            }
            autoCapitalize="words"
            keyboardType="email-address"
            returnKeyType={"next"}
            error={errors[`relationship_${index}`]}
            onChangeText={(text) =>
              handleInputChange(index, "relationship", text.trim())
            }
            onSubmitEditing={() => handleFocusNext(index, "telNo")}
          />

          <Textinput
            placeholder={Strings.emergency_contacts_tel_no}
            placeholderTextColor={Colors.placeholder}
            value={contact.telNo}
            refs={(ref) =>
              (inputRefs.current[index] = {
                ...inputRefs.current[index],
                telNo: ref,
              })
            }
            title={Strings.telNo}
            inputMode={"numeric"}
            numberOfLines={1}
            isRequired={true}
            autoCapitalize="none"
            maxLength={10}
            keyboardType="numeric"
            returnKeyType={"next"}
            error={errors[`telNo_${index}`]}
            onChangeText={(text) =>
              handleInputChange(index, "telNo", text.trim())
            }
            onSubmitEditing={() => handleFocusNext(index, "address")}
          />

          <Textinput
            placeholder={Strings.emergency_contacts_address}
            placeholderTextColor={Colors.placeholder}
            value={contact.address}
            title={Strings.address}
            inputMode={"email"}
            isRequired={true}
            autoCapitalize="words"
            keyboardType="email-address"
            refs={(ref) =>
              (inputRefs.current[index] = {
                ...inputRefs.current[index],
                address: ref,
              })
            }
            returnKeyType={"next"}
            error={errors[`address_${index}`]}
            onChangeText={(text) => handleInputChange(index, "address", text)}
            onSubmitEditing={() => handleFocusNext(index, "city")}
          />

          <Textinput
            placeholder={Strings.emergency_contacts_city}
            placeholderTextColor={Colors.placeholder}
            value={contact.city}
            title={Strings.city}
            inputMode={"email"}
            isRequired={true}
            autoCapitalize="words"
            keyboardType="email-address"
            error={errors[`city_${index}`]}
            refs={(ref) =>
              (inputRefs.current[index] = {
                ...inputRefs.current[index],
                city: ref,
              })
            }
            returnKeyType={"next"}
            onChangeText={(text) => handleInputChange(index, "city", text)}
            onSubmitEditing={() => handleFocusNext(index, "province")}
          />

          <Textinput
            placeholder={Strings.emergency_contacts_province}
            placeholderTextColor={Colors.placeholder}
            value={contact.province}
            title={Strings.province}
            inputMode={"email"}
            refs={(ref) =>
              (inputRefs.current[index] = {
                ...inputRefs.current[index],
                province: ref,
              })
            }
            isRequired={true}
            autoCapitalize="words"
            keyboardType="email-address"
            error={errors[`province_${index}`]}
            returnKeyType={"next"}
            onChangeText={(text) => handleInputChange(index, "province", text)}
            onSubmitEditing={() => handleFocusNext(index, "postalCode")}
          />

          <Textinput
            placeholder={Strings.emergency_contacts_postal_code}
            placeholderTextColor={Colors.placeholder}
            value={contact.postalCode}
            title={Strings.postal_code}
            inputMode={"numeric"}
            refs={(ref) =>
              (inputRefs.current[index] = {
                ...inputRefs.current[index],
                postalCode: ref,
              })
            }
            isRequired={true}
            autoCapitalize="none"
            maxLength={15}
            keyboardType="default"
            error={errors[`postalCode_${index}`]}
            returnKeyType={"next"}
            onChangeText={(text) =>
              handleInputChange(index, "postalCode", text.trim())
            }
          />
          {index === 1 ? (
            <TouchableOpacity
              style={[
                styles.removeBtn,
                {
                  marginVertical: index === 1 ? null : ScaleSize.spacing_medium,
                  marginTop: index === 1 ? ScaleSize.spacing_medium : null,
                },
              ]}
              onPress={() => removeContactForm(index)}
            >
              <Text style={styles.removeBtnText}>{Strings.remove}</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      ))}

      {contacts.length < 2 && (
        <TouchableOpacity
          style={[
            styles.itemTab,
            {
              borderColor:
                contacts?.length === 2 ? Colors.blue : Colors.disable_button,
            },
          ]}
          onPress={addNewContactForm}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View
              style={[
                styles.itemIconContainer,
                {
                  backgroundColor:
                    contacts?.length === 2 ? Colors.primary : Colors.gray,
                },
              ]}
            >
              <Image
                source={Images.phone_icon}
                style={[
                  styles.itemIcon,
                  {
                    tintColor: contacts?.length === 2 ? Colors.white : null,
                  },
                ]}
              />
            </View>
            <Text style={styles.itemTitleText}>
              {Strings.add_another_contact_person}
            </Text>
          </View>
          <View
            style={[
              styles.checkBox,
              {
                borderColor:
                  contacts?.length === 2
                    ? Colors.primary
                    : Colors.disable_button,
              },
            ]}
          >
            {contacts?.length === 2 && <View style={styles.checkedBtn} />}
          </View>
        </TouchableOpacity>
      )}

      <PrimaryButton string={Strings.next} onPress={handleSubmit} />
    </ScrollView>
  );
};

export default SignUpFields;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: Colors.white,
  },
  textInputContainer: {
    width: "100%",
    marginVertical: ScaleSize.spacing_semi_large - 5,
  },
  headerText: {
    fontSize: TextFontSize.large_text,
    color: Colors.black,
    letterSpacing: -0.1,
    justifyContent: "center",
    alignItems: "center",
    fontFamily: AppFonts.bold,
    bottom: ScaleSize.spacing_medium,
  },
  itemTab: {
    flexDirection: "row",
    borderRadius: ScaleSize.smallest_border_radius,
    alignItems: "center",
    justifyContent: "space-between",
    padding: ScaleSize.spacing_small * 1.5,
    borderWidth: 1,
    bottom: ScaleSize.spacing_small,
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
    fontSize: TextFontSize.small_text - 1,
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
  removeBtn: {
    height: ScaleSize.spacing_large * 1.7,
    width: "100%",
    alignSelf: "center",
    borderWidth: 1,
    borderColor: Colors.red,
    borderRadius: ScaleSize.smallest_border_radius - 3,
    justifyContent: "center",
    alignItems: "center",
  },
  removeBtnText: {
    fontFamily: AppFonts.medium,
    color: Colors.red,
    fontSize: TextFontSize.small_text - 1,
  },
});
