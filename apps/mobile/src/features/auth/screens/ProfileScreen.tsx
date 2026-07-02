import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useProfile } from "@/features/auth/hooks/useProfile";

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { profile, isLoading } = useProfile();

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
        alignItems: "center",
        paddingHorizontal: 24,
        paddingTop: 60,
        paddingBottom: 40,
        backgroundColor: "#09090B",
      }}
      style={{ flex: 1, backgroundColor: "#09090B" }}
    >
      {isLoading ? (
        <ActivityIndicator color="#A1A1AA" />
      ) : (
        <>
          {/* Avatar */}
          <View
            style={{
              width: 96,
              height: 96,
              borderRadius: 48,
              backgroundColor: "#27272A",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 20,
            }}
          >
            <Text style={{ color: "#A1A1AA", fontSize: 36, fontWeight: "600" }}>
              {(profile?.username ?? user?.username ?? "?")[0]?.toUpperCase()}
            </Text>
          </View>

          <Text style={{ color: "#FFFFFF", fontSize: 22, fontWeight: "600" }}>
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

          {/* Edit Profile Button */}
          <Pressable
            onPress={() => router.push("/edit-profile" as any)}
            style={{
              marginTop: 24,
              backgroundColor: "#0A84FF",
              paddingHorizontal: 32,
              paddingVertical: 12,
              borderRadius: 12,
            }}
          >
            <Text
              style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600" }}
            >
              Edit Profile
            </Text>
          </Pressable>

          {/* Menu Items */}
          <View
            style={{
              marginTop: 40,
              width: "100%",
              backgroundColor: "#1C1C1E",
              borderRadius: 12,
              overflow: "hidden",
            }}
          >
            <Pressable
              onPress={() => router.push(`/user/${user?.id}` as any)}
              style={{
                paddingHorizontal: 16,
                paddingVertical: 16,
                borderBottomWidth: 0.5,
                borderBottomColor: "#2C2C2E",
              }}
            >
              <Text style={{ color: "#FFFFFF", fontSize: 16 }}>
                View My Profile
              </Text>
            </Pressable>

            <Pressable
              onPress={() => router.push("/friend-requests" as any)}
              style={{
                paddingHorizontal: 16,
                paddingVertical: 16,
                borderBottomWidth: 0.5,
                borderBottomColor: "#2C2C2E",
              }}
            >
              <Text style={{ color: "#FFFFFF", fontSize: 16 }}>
                Friend Requests
              </Text>
            </Pressable>

            <Pressable
              onPress={handleLogout}
              style={{
                paddingHorizontal: 16,
                paddingVertical: 16,
              }}
            >
              <Text style={{ color: "#FF453A", fontSize: 16 }}>Logout</Text>
            </Pressable>
          </View>
        </>
      )}
    </ScrollView>
  );
}
