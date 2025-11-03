import {
  Image,
  StyleSheet,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Colors } from "../Resources/Colors";
import { ScaleSize } from "../Resources/ScaleSize";
import { AppFonts } from "../Resources/AppFonts";
import { TextFontSize } from "../Resources/TextFontSize";
import { Images } from "../Resources/Images";

const Header = (props) => {
  const { title, goBack } = props;

  return (
    <View style={styles.topBar}>
      <StatusBar backgroundColor={Colors.white} barStyle={"dark-content"} />
      <TouchableOpacity onPress={goBack} style={styles.backBtn}>
        <Image style={styles.backBtnIcon} source={Images.back_icon} />
      </TouchableOpacity>
      <Text style={styles.becomeDriverText}>{title}</Text>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  topBar: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    paddingVertical: ScaleSize.spacing_small,
  },
  backBtn: {
    position: "absolute",
    padding: 10,
    alignItems: "flex-start",
    left: 0,
    justifyContent: "center",
    padding: ScaleSize.spacing_medium,
    height: ScaleSize.large_icon * 2.8,
    width: ScaleSize.large_icon * 2.8,
  },
  backBtnIcon: {
    position: "absolute",
    left: 0,
    height: "100%",
    width: "100%",
    tintColor: Colors.white,
    resizeMode: "contain",
  },
  becomeDriverText: {
    marginTop: ScaleSize.spacing_small,
    color: Colors.white,
    alignSelf: "center",
    textAlign: "center",
    fontSize: TextFontSize.small_text,
    fontFamily: AppFonts.semi_bold,
  },
});
