import { Text, StyleSheet } from "react-native";

interface TitleProps {
  children: React.ReactNode;
}

const Title = ({ children }: TitleProps) => (
  <Text style={styles.title}>{children}</Text>
);

export default Title;

const styles = StyleSheet.create({
  title: { flex: 1, fontSize: 24, fontWeight: "700", color: "#000", textAlign: "center" },
});