import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { useFriendRequests } from "@/features/auth/hooks/useFriendRequests";

export default function FriendRequestsScreen() {
  const router = useRouter();
  const {
    requests,
    isLoading,
    acceptRequest,
    isAccepting,
    rejectRequest,
    isRejecting,
  } = useFriendRequests();

  const handleAccept = async (id: string) => {
    try {
      await acceptRequest(id);
    } catch {
      Alert.alert("Error", "Failed to accept request");
    }
  };

  const handleReject = async (id: string) => {
    try {
      await rejectRequest(id);
    } catch {
      Alert.alert("Error", "Failed to reject request");
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#09090B" }}>
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 16,
          paddingTop: 60,
          paddingBottom: 12,
        }}
      >
        <Pressable onPress={() => router.back()}>
          <Text style={{ color: "#0A84FF", fontSize: 16 }}>Back</Text>
        </Pressable>
        <Text
          style={{
            color: "#FFFFFF",
            fontSize: 18,
            fontWeight: "600",
            flex: 1,
            textAlign: "center",
            marginRight: 40,
          }}
        >
          Friend Requests
        </Text>
      </View>

      {isLoading ? (
        <ActivityIndicator color="#A1A1AA" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={requests}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 16 }}
          ListEmptyComponent={
            <Text
              style={{
                color: "#636366",
                fontSize: 14,
                textAlign: "center",
                marginTop: 40,
              }}
            >
              No pending friend requests
            </Text>
          }
          renderItem={({ item }) => {
            const isBusy = isAccepting || isRejecting;
            return (
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  paddingVertical: 12,
                  borderBottomWidth: 0.5,
                  borderBottomColor: "#2C2C2E",
                }}
              >
                <Pressable
                  onPress={() =>
                    router.push(`/user/${item.from_user_id}` as any)
                  }
                  style={{
                    flex: 1,
                    flexDirection: "row",
                    alignItems: "center",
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
                      style={{
                        color: "#A1A1AA",
                        fontSize: 18,
                        fontWeight: "600",
                      }}
                    >
                      {item.from_username[0]?.toUpperCase()}
                    </Text>
                  </View>
                  <Text style={{ color: "#FFFFFF", fontSize: 16 }}>
                    {item.from_username}
                  </Text>
                </Pressable>
                <View style={{ flexDirection: "row", gap: 8 }}>
                  <Pressable
                    onPress={() => handleAccept(item.id)}
                    disabled={isBusy}
                    style={{
                      backgroundColor: "#0A84FF",
                      paddingHorizontal: 16,
                      paddingVertical: 8,
                      borderRadius: 8,
                    }}
                  >
                    <Text
                      style={{
                        color: "#FFFFFF",
                        fontSize: 14,
                        fontWeight: "600",
                      }}
                    >
                      Accept
                    </Text>
                  </Pressable>
                  <Pressable
                    onPress={() => handleReject(item.id)}
                    disabled={isBusy}
                    style={{
                      backgroundColor: "#2C2C2E",
                      paddingHorizontal: 16,
                      paddingVertical: 8,
                      borderRadius: 8,
                    }}
                  >
                    <Text style={{ color: "#FF453A", fontSize: 14 }}>
                      Reject
                    </Text>
                  </Pressable>
                </View>
              </View>
            );
          }}
        />
      )}
    </View>
  );
}
