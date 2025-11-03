import { Platform } from "react-native";

export const AppFonts = {
  regular: Platform.OS === "ios" ? "Inter18pt-Light" : "Inter 18pt",
  medium: Platform.OS === "ios" ? "Inter18pt-Medium" : "Inter-Medium",
  semi_bold: Platform.OS === "ios" ? "Inter18pt-SemiBold" : "Inter-SemiBold",
  bold: Platform.OS === "ios" ? "Inter18pt-Bold" : "Inter-Bold",
  extra_bold: Platform.OS === "ios" ? "Inter18pt-ExtraBold" : "Inter-ExtraBold",
};
