import { View, TouchableOpacity, StyleSheet, Linking } from "react-native";
import Icon from "../atoms/Icon";

const Social = () => (
  <View style={styles.group}>
    <TouchableOpacity
      style={[styles.button, { backgroundColor: "#00a3e0" }]}
      onPress={() => Linking.openURL("https://twitter.com")}
    >
      <Icon name="twitter" size={26} color="#fff" />
    </TouchableOpacity>

    <TouchableOpacity
      style={[styles.button, { backgroundColor: "#3b4a8f" }]}
      onPress={() => Linking.openURL("https://facebook.com")}
    >
      <Icon name="facebook" size={26} color="#fff" />
    </TouchableOpacity>

    <TouchableOpacity
      style={[styles.button, styles.square, { backgroundColor: "#e1306c" }]}
      onPress={() => Linking.openURL("https://instagram.com")}
    >
      <Icon name="instagram" size={26} color="#fff" />
    </TouchableOpacity>
  </View>
);

export default Social;

const styles = StyleSheet.create({
  group: { flexDirection: "row", justifyContent: "center", gap: 50 },
  button: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  square: { borderRadius: 12 },
});