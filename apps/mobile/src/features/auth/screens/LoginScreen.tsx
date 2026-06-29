import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../hooks/useAuth";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async () => {
    if (!email.trim() || !password) return;
    setLoading(true);
    try {
      await login({ email: email.trim(), password });
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Login failed";
      Alert.alert("Error", msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{
        flex: 1,
        justifyContent: "center",
        paddingHorizontal: 32,
        backgroundColor: "#09090B",
      }}
    >
      <View style={{ alignItems: "center", marginBottom: 48 }}>
        <Text style={{ color: "#FFFFFF", fontSize: 28, fontWeight: "700" }}>
          MoonChat
        </Text>
        <Text style={{ color: "#71717A", fontSize: 14, marginTop: 8 }}>
          Private by Design
        </Text>
      </View>

      <Text style={labelStyle}>Email</Text>
      <TextInput
        style={inputStyle}
        placeholder="your@email.com"
        placeholderTextColor="#52525B"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <Text style={[labelStyle, { marginTop: 16 }]}>Password</Text>
      <TextInput
        style={inputStyle}
        placeholder="••••••••"
        placeholderTextColor="#52525B"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Pressable
        style={({ pressed }) => [
          buttonStyle,
          pressed && { opacity: 0.8 },
        ]}
        onPress={handleLogin}
        disabled={loading}
      >
        <Text style={buttonTextStyle}>
          {loading ? "Loading..." : "Login"}
        </Text>
      </Pressable>

      <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 24 }}>
        <Text style={{ color: "#71717A", fontSize: 14 }}>
          Don&apos;t have an account?{" "}
        </Text>
        <Pressable onPress={() => router.push("./register")}>
          <Text style={{ color: "#F4F4F5", fontSize: 14, fontWeight: "600" }}>
            Create Account
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const labelStyle = {
  color: "#A1A1AA",
  fontSize: 13,
  fontWeight: "500" as const,
  marginBottom: 6,
};

const inputStyle = {
  backgroundColor: "#18181B",
  borderRadius: 8,
  paddingHorizontal: 14,
  paddingVertical: 12,
  color: "#F4F4F5",
  fontSize: 16,
  borderWidth: 1,
  borderColor: "#27272A",
};

const buttonStyle = {
  backgroundColor: "#F4F4F5",
  borderRadius: 8,
  paddingVertical: 14,
  alignItems: "center" as const,
  marginTop: 24,
};

const buttonTextStyle = {
  color: "#09090B",
  fontSize: 16,
  fontWeight: "600" as const,
};
