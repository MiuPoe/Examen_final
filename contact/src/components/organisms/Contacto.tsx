import { View, StyleSheet } from "react-native";
import Illustration from "../atoms/Illustration";
import InfoRow from "../molecules/InfoRow";

const Contacto = () => (
  <View style={styles.section}>
    <Illustration />
    <View style={styles.info}>
      <InfoRow icon="pin" text="Connaught Place, Delhi, 110001" />
      <InfoRow icon="clock" text="08-00 to 22-00 , All days of week" />
      <InfoRow icon="phone" text="1800-420-8400" />
    </View>
  </View>
);

export default Contacto;

const styles = StyleSheet.create({
  section: { gap: 36, paddingHorizontal: 24, paddingTop: 24 },
  info: { gap: 28 },
});