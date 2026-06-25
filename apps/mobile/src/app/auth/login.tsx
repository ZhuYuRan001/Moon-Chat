import { Text, View } from "react-native";

export default function LoginScreen() {
  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#09090B",
      }}
    >
      <Text style={{ color: "#FFFFFF", fontSize: 20 }}>MoonChat Login</Text>
      <Text style={{ color: "#A1A1AA", marginTop: 8 }}>
        Sprint 00 placeholder screen
      </Text>
    </View>
  );
}
