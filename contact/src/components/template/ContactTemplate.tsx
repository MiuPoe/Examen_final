import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../molecules/Header";
import Contacto from "../organisms/Contacto";
import Social from "../molecules/Social";

const ContactTemplate = () => (
  <SafeAreaView style={styles.safe}>
    <ScrollView contentContainerStyle={styles.content}>
      <Header />
      <Contacto />
      <Social />
    </ScrollView>
  </SafeAreaView>
);

export default ContactTemplate;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  content: { gap: 36, paddingBottom: 40 },
});