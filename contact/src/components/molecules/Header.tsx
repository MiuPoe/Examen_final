import { View, TouchableOpacity, StyleSheet } from "react-native";
import Icon from "../atoms/Icon";
import Title from "../atoms/Title";

interface HeaderProps {
  onBack?: () => void;
}

const Header = ({ onBack }: HeaderProps) => (
  <View style={styles.header}>
    <TouchableOpacity style={styles.back} onPress={onBack}>
      <Icon name="back" size={20} color="#fff" />
    </TouchableOpacity>
    <Title>Contact Us</Title>
    <View style={styles.spacer} />
  </View>
);

export default Header;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f1f1",
  },
  back: {
    width: 32,
    height: 32,
    borderRadius: 6,
    backgroundColor: "#a259ff",
    alignItems: "center",
    justifyContent: "center",
  },
  spacer: { width: 32 },
});