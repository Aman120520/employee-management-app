import {
  ImageBackground,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import Header from "../../Components/Header";
import { Images } from "../../Resources/Images";
import { ScaleSize } from "../../Resources/ScaleSize";
import { Colors } from "../../Resources/Colors";
import Pdf from "react-native-pdf";
import ReactNativeBlobUtil from "react-native-blob-util";
import { AppFonts } from "../../Resources/AppFonts";
import { TextFontSize } from "../../Resources/TextFontSize";
import Strings from "../../Resources/Strings";

const WebViewScreen = ({ navigation, route }) => {
  const source = route.params;
  const [pdfUri, setPdfUri] = useState(null);

  useEffect(() => {
    const downloadPDF = async () => {
      try {
        const path = await ReactNativeBlobUtil.config({
          fileCache: true,
        }).fetch("GET", source?.source);
        setPdfUri(path.path());
      } catch (error) {
        console.error("Error downloading PDF", error);
      }
    };
    downloadPDF();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source={Images.homescreen_bg}
        style={styles.headerContainer}
      >
        <Header
          title={Strings.document_preview}
          goBack={() => navigation.goBack()}
        />
      </ImageBackground>
      {pdfUri ? (
        <Pdf source={{ uri: pdfUri, cache: true }} style={styles.pdf} />
      ) : (
        <View style={styles.loadingTextContainer}>
          <Text style={styles.loadingText}>{Strings.loading}</Text>
        </View>
      )}
    </SafeAreaView>
  );
};

export default WebViewScreen;

const styles = StyleSheet.create({
  headerContainer: {
    height: ScaleSize.spacing_extra_large * 1.3,
    width: "100%",
    resizeMode: "contain",
    padding: ScaleSize.spacing_medium,
    backgroundColor: Colors.black,
    position: "relative",
    alignItems: "center",
  },
  container: {
    flex: 1,
    alignItems: "center",
  },
  pdf: {
    flex: 1,
    width: "100%",
    backgroundColor: Colors.white,
  },
  loadingTextContainer: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
  },
  loadingText: {
    color: Colors.light_gray,
    alignSelf: "center",
    textAlign: "center",
    fontFamily: AppFonts.medium,
    fontSize: TextFontSize.medium_text,
  },
});
