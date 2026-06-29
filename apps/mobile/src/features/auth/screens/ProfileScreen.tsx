import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useAuth } from "../hooks/useAuth";
import { getMeApi } from "../api/auth";
import { sessionService } from "../services/session";
import type { UserProfile } from "../types";

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const token = await sessionService.getAccessToken();
        if (!token) return;
        const data = await getMeApi(token);
        setProfile(data);
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => logout(),
      },
    ]);
  };

  return (
    <ScrollView
      contentContainerStyle={{
        flex: 1,
        alignItems: "center",
        paddingHorizontal: 24,
        paddingTop: 60,
        backgroundColor: "#09090B",
      }}
    >
      {loading ? (
        <ActivityIndicator color="#A1A1AA" />
      ) : (
        <>
          <View
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: "#27272A",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 20,
            }}
          >
            <Text style={{ color: "#A1A1AA", fontSize: 32 }}>
              {(profile?.username ?? user?.username ?? "?")[0]?.toUpperCase()}
            </Text>
          </View>

          <Text style={{ color: "#FFFFFF", fontSize: 20, fontWeight: "600" }}>
            {profile?.username ?? user?.username}
          </Text>

          {profile?.bio ? (
            <Text
              style={{
                color: "#A1A1AA",
                fontSize: 14,
                marginTop: 8,
                textAlign: "center",
              }}
            >
              {profile.bio}
            </Text>
          ) : (
            <Text style={{ color: "#52525B", fontSize: 14, marginTop: 8 }}>
              No bio yet
            </Text>
          )}

          <View
            style={{
              marginTop: 32,
              paddingHorizontal: 24,
              paddingVertical: 16,
              backgroundColor: "#18181B",
              borderRadius: 12,
              width: "100%",
            }}
          >
            <View style={rowStyle}>
              <Text style={labelTextStyle}>Username</Text>
              <Text style={valueTextStyle}>
                {profile?.username ?? user?.username ?? "-"}
              </Text>
            </View>
            <View style={[rowStyle, { borderTopWidth: 1, borderTopColor: "#27272A", paddingTop: 12 }]}>
              <Text style={labelTextStyle}>Email</Text>
              <Text style={valueTextStyle}>{user?.email ?? "-"}</Text>
            </View>
          </View>

          <Pressable
            style={({ pressed }) => [
              logoutButtonStyle,
              pressed && { opacity: 0.7 },
            ]}
            onPress={handleLogout}
          >
            <Text style={{ color: "#EF4444", fontSize: 16, fontWeight: "600" }}>
              Logout
            </Text>
          </Pressable>
        </>
      )}
    </ScrollView>
  );
}

const rowStyle = { flexDirection: "row" as const, justifyContent: "space-between" as const, paddingVertical: 10 };
const labelTextStyle = { color: "#A1A1AA", fontSize: 14 };
const valueTextStyle = { color: "#F4F4F5", fontSize: 14, fontWeight: "500" as const };
const logoutButtonStyle = {
  marginTop: 40,
  paddingVertical: 14,
  paddingHorizontal: 48,
  borderRadius: 8,
  borderWidth: 1,
  borderColor: "#3F3F46",
};
