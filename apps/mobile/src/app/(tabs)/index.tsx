import { Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#09090B",
      }}
    >
      <Text style={{ color: "#FFFFFF", fontSize: 24, fontWeight: "600" }}>
        Hello MoonChat
      </Text>
    </View>
  );
}
