import { View, Text, TouchableOpacity, Linking } from "react-native";

export default function Contact() {
  return (
    <View style={{ flex: 1, backgroundColor: "#0b0b0b", padding: 20 }}>
      <Text style={{ color: "#fff", fontSize: 18, marginBottom: 20 }}>
        Contact / Réseaux
      </Text>

      <TouchableOpacity onPress={() => Linking.openURL("https://instagram.com")}>
        <Text style={{ color: "white" }}>Instagram</Text>
      </TouchableOpacity>
    </View>
  );
}