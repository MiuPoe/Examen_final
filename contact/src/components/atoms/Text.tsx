import { Text as RNText, StyleSheet } from "react-native";

interface TextProps {
  children: React.ReactNode;
}

const Text = ({ children }: TextProps) => (
  <RNText style={styles.text}>{children}</RNText>
);

export default Text;

const styles = StyleSheet.create({
  text: { fontSize: 18, fontWeight: "500", color: "#111", flexShrink: 1 },
});