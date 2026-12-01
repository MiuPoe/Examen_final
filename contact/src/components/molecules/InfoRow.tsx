import { View, StyleSheet } from "react-native";
import Icon, { IconName } from "../atoms/Icon";
import Text from "../atoms/Text";

interface InfoRowProps {
  icon: IconName;
  text: string;
}

const InfoRow = ({ icon, text }: InfoRowProps) => (
  <View style={styles.row}>
    <Icon name={icon} size={26} color="#f26a0f" />
    <Text>{text}</Text>
  </View>
);

export default InfoRow;

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 16 },
});