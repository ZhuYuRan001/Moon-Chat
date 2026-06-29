import { useEffect } from "react";
import { useRouter } from "expo-router";
import { ActivityIndicator, Text, View } from "react-native";
import { useAuth } from "../hooks/useAuth";

export default function SplashScreen() {
  const { restoreSession } = useAuth();

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#09090B",
      }}
    >
      <Text style={{ color: "#FFFFFF", fontSize: 28, fontWeight: "700" }}>
        MoonChat
      </Text>
      <ActivityIndicator
        size="small"
        color="#A1A1AA"
        style={{ marginTop: 16 }}
      />
    </View>
  );
}
