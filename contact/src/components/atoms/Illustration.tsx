import { Image, StyleSheet } from "react-native";

const imagen_examen = require("../../../assets/examen_final.jpg");

const Illustration = () => (
  <Image source={imagen_examen} style={styles.image} resizeMode="contain" />
);

export default Illustration;

const styles = StyleSheet.create({
  image: { width: "100%", aspectRatio: 1.2, alignSelf: "center" },
}); 