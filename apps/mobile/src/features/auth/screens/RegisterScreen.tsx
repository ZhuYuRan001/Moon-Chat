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

export default function RegisterScreen() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const router = useRouter();

  const handleRegister = async () => {
    if (!username.trim() || !email.trim() || !password) return;
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }
    if (password.length < 8) {
      Alert.alert("Error", "Password must be at least 8 characters");
      return;
    }
    setLoading(true);
    try {
      await register({ email: email.trim(), username: username.trim(), password });
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Registration failed";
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
      <View style={{ alignItems: "center", marginBottom: 40 }}>
        <Text style={{ color: "#FFFFFF", fontSize: 28, fontWeight: "700" }}>
          MoonChat
        </Text>
        <Text style={{ color: "#71717A", fontSize: 14, marginTop: 8 }}>
          Create your account
        </Text>
      </View>

      <Text style={labelStyle}>Username</Text>
      <TextInput
        style={inputStyle}
        placeholder="yourname"
        placeholderTextColor="#52525B"
        autoCapitalize="none"
        value={username}
        onChangeText={setUsername}
      />

      <Text style={[labelStyle, { marginTop: 16 }]}>Email</Text>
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
        placeholder="Min. 8 characters"
        placeholderTextColor="#52525B"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Text style={[labelStyle, { marginTop: 16 }]}>Confirm Password</Text>
      <TextInput
        style={inputStyle}
        placeholder="Re-enter password"
        placeholderTextColor="#52525B"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      <Pressable
        style={({ pressed }) => [
          buttonStyle,
          pressed && { opacity: 0.8 },
        ]}
        onPress={handleRegister}
        disabled={loading}
      >
        <Text style={buttonTextStyle}>
          {loading ? "Loading..." : "Create Account"}
        </Text>
      </Pressable>

      <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 24 }}>
        <Text style={{ color: "#71717A", fontSize: 14 }}>
          Already have an account?{" "}
        </Text>
        <Pressable onPress={() => router.back()}>
          <Text style={{ color: "#F4F4F5", fontSize: 14, fontWeight: "600" }}>
            Sign In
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
