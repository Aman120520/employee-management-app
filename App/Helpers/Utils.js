import { Alert, Platform } from "react-native";
import NetInfo from "@react-native-community/netinfo";

export default class Utils {
  static async isNetworkAvailable() {
    const response = await NetInfo.fetch();
    try {
      return response.isConnected;
    } catch {
      Alert.alert("Alert", "Please Connect Your Internet Connections");
    }
    return true;
  }

  static async isNetworkConnected() {
    var isConnected = false;

    try {
      var network = await NetInfo.fetch();
      isConnected = network.isConnected;
    } catch (error) {}

    if (!isConnected) {
      Alert.alert("Please check your internet connection.");
    } else {
    }
    return isConnected;
  }

  static DialogBox = (text, text1) => {
    setTimeout(() => {
      Alert.alert(text, text1);
    }, 0);
  };

  static messageDialog = (message) => {
    setTimeout(
      () => {
        Alert.alert(message);
      },
      Platform.OS === "ios" ? 500 : 0
    );
  };

  static getCurrentGreetings = (t) => {
    const currentTime = new Date().getHours();
    if (currentTime < 12) {
      return "Good Morning";
    } else if (currentTime < 18) {
      return "Good Afternoon";
    } else {
      return "Good Evening";
    }
  };

  static isStringNull = (text) => {
    const namev = /^[a-zA-Z\s]+$/;

    if (text === "" || text === null || text === "[]" || text === "null") {
      return true;
    } else if (namev.test(text) === false) {
      return false;
    } else {
      return false;
    }
  };

  static isValueStringNull = (text) => {
    const namev = /^[a-zA-Z\s]+$/;

    if (
      text === "" ||
      text === null ||
      text === "[]" ||
      text === "null" ||
      text === "undefined"
    ) {
      return true;
    } else if (namev.test(text) === false) {
      return false;
    } else {
      return false;
    }
  };

  static isNull(value) {
    return value === "" || value === undefined;
  }

  static isAlphanumeric(value) {
    const lines = value.split("\n");

    const singleLine = lines.map((line) => line.trim()).join("");
    const numericRegex = /^[0-9\s]*$/;
    return !numericRegex.test(singleLine);
  }

  static isEmailValid(email) {
    return /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/.test(email);
  }

  static isPasswordValid(password) {
    return password.length >= 6;
  }

  static isPhoneNumberValid(phoneNumber) {
    return phoneNumber.length === 10;
  }

  static restrictEmojiTextInput(text) {
    return text.trim().length === 0 ? "" : text;
  }

  static isEmojis(value) {
    const emojiRegex =
      /\p{RI}\p{RI}|\p{Emoji}(\p{EMod}+|\u{FE0F}\u{20E3}?|[\u{E0020}-\u{E007E}]+\u{E007F})?(\u{200D}\p{Emoji}(\p{EMod}+|\u{FE0F}\u{20E3}?|[\u{E0020}-\u{E007E}]+\u{E007F})?)+|\p{EPres}(\p{EMod}+|\u{FE0F}\u{20E3}?|[\u{E0020}-\u{E007E}]+\u{E007F})?|\p{Emoji}(\p{EMod}+|\u{FE0F}\u{20E3}?|[\u{E0020}-\u{E007E}]+\u{E007F})/gu;
    return emojiRegex.test(value);
  }

  static emojiRegex(value) {
    const emojiRegex =
      /\p{RI}\p{RI}|\p{Emoji}(\p{EMod}+|\u{FE0F}\u{20E3}?|[\u{E0020}-\u{E007E}]+\u{E007F})?(\u{200D}\p{Emoji}(\p{EMod}+|\u{FE0F}\u{20E3}?|[\u{E0020}-\u{E007E}]+\u{E007F})?)+|\p{EPres}(\p{EMod}+|\u{FE0F}\u{20E3}?|[\u{E0020}-\u{E007E}]+\u{E007F})?|\p{Emoji}(\p{EMod}+|\u{FE0F}\u{20E3}?|[\u{E0020}-\u{E007E}]+\u{E007F})/gu;
    return value.replace(emojiRegex, "");
  }
}
