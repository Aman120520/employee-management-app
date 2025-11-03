import {
  StyleSheet,
  View,
  Modal,
  ActivityIndicator,
  StatusBar,
} from "react-native";
import React from "react";
import { Colors, ScaleSize } from "../Resources";

const LoaderDialog = (props) => {
  return (
    <Modal
      visible={props.visible}
      onRequestClose={props.onRequestClose}
      animationType="fade"
      transparent={true}
    >
      <StatusBar backgroundColor={"#cdc9c9"} barStyle={"light-content"} />
      <View style={styles.modalBg}>
        <ActivityIndicator
          size={ScaleSize.spacing_very_large}
          color={Colors.white}
          animating={props.animating}
        />
      </View>
    </Modal>
  );
};

export default LoaderDialog;

const styles = StyleSheet.create({
  modalBg: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.modal_bg,
  },
});
