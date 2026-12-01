import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import ContactTemplate from "./src/components/template/ContactTemplate";

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <ContactTemplate />
    </SafeAreaProvider>
  );
}