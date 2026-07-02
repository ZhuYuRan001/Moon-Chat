import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useFriendRequests } from "@/features/auth/hooks/useFriendRequests";

export default function DiscoverScreen() {
  const router = useRouter();
  const { requests, isLoading } = useFriendRequests();

  return (
    <View style={{ flex: 1, backgroundColor: "#09090B" }}>
      {/* Header */}
      <View
        style={{
          paddingHorizontal: 16,
          paddingTop: 60,
          paddingBottom: 12,
        }}
      >
        <Text style={{ color: "#FFFFFF", fontSize: 28, fontWeight: "700" }}>
          Discover
        </Text>
      </View>

      {/* Search Bar */}
      <Pressable
        onPress={() => router.push("/search" as any)}
        style={{
          marginHorizontal: 16,
          marginBottom: 20,
          height: 44,
          borderRadius: 12,
          backgroundColor: "#1C1C1E",
          alignItems: "center",
          paddingHorizontal: 16,
          flexDirection: "row",
        }}
      >
        <Text style={{ color: "#636366", fontSize: 16 }}>Search users...</Text>
      </Pressable>

      {/* Friend Requests Section */}
      <View style={{ paddingHorizontal: 16, marginBottom: 24 }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600" }}>
            Friend Requests
          </Text>
          {requests.length > 0 && (
            <Pressable onPress={() => router.push("/friend-requests" as any)}>
              <Text style={{ color: "#0A84FF", fontSize: 14 }}>View all</Text>
            </Pressable>
          )}
        </View>

        {isLoading ? (
          <ActivityIndicator color="#A1A1AA" style={{ marginTop: 20 }} />
        ) : requests.length === 0 ? (
          <Text style={{ color: "#636366", fontSize: 14 }}>
            No pending friend requests
          </Text>
        ) : (
          requests.slice(0, 3).map((req) => (
            <Pressable
              key={req.id}
              onPress={() => router.push(`/user/${req.from_user_id}` as any)}
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingVertical: 12,
                borderBottomWidth: 0.5,
                borderBottomColor: "#2C2C2E",
              }}
            >
              <View
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  backgroundColor: "#27272A",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 12,
                }}
              >
                <Text
                  style={{ color: "#A1A1AA", fontSize: 18, fontWeight: "600" }}
                >
                  {req.from_username[0]?.toUpperCase()}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ color: "#FFFFFF", fontSize: 16 }}>
                  {req.from_username}
                </Text>
                <Text style={{ color: "#636366", fontSize: 13, marginTop: 2 }}>
                  Sent you a friend request
                </Text>
              </View>
            </Pressable>
          ))
        )}
      </View>

      {/* Recommended Users - Placeholder */}
      <View style={{ paddingHorizontal: 16 }}>
        <Text
          style={{
            color: "#FFFFFF",
            fontSize: 18,
            fontWeight: "600",
            marginBottom: 12,
          }}
        >
          Recommended Users
        </Text>
        <Text style={{ color: "#636366", fontSize: 14 }}>
          More features coming soon...
        </Text>
      </View>
    </View>
  );
}
