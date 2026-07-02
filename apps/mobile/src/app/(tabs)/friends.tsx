import {
  ActivityIndicator,
  FlatList,
  Pressable,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { useFriends } from "@/features/auth/hooks/useFriends";

export default function FriendsScreen() {
  const router = useRouter();
  const { friends, isLoading } = useFriends();

  return (
    <View style={{ flex: 1, backgroundColor: "#09090B" }}>
      {/* Header */}
      <View
        style={{
          paddingHorizontal: 16,
          paddingTop: 60,
          paddingBottom: 12,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#FFFFFF", fontSize: 28, fontWeight: "700" }}>
          Friends
        </Text>
        <Pressable onPress={() => router.push("/friend-requests" as any)}>
          <View
            style={{
              backgroundColor: "#0A84FF",
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 8,
            }}
          >
            <Text style={{ color: "#FFFFFF", fontSize: 13, fontWeight: "600" }}>
              Requests
            </Text>
          </View>
        </Pressable>
      </View>

      {isLoading ? (
        <ActivityIndicator color="#A1A1AA" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={friends}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 16 }}
          ListEmptyComponent={
            <View style={{ alignItems: "center", marginTop: 60 }}>
              <Text style={{ color: "#636366", fontSize: 16, marginBottom: 8 }}>
                No friends yet
              </Text>
              <Pressable onPress={() => router.push("/search" as any)}>
                <Text style={{ color: "#0A84FF", fontSize: 14 }}>
                  Search for users to add
                </Text>
              </Pressable>
            </View>
          }
          renderItem={({ item }) => (
            <Pressable
              onPress={() => router.push(`/user/${item.friend_id}` as any)}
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
                  width: 48,
                  height: 48,
                  borderRadius: 24,
                  backgroundColor: "#27272A",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 12,
                }}
              >
                <Text style={{ color: "#A1A1AA", fontSize: 20, fontWeight: "600" }}>
                  {item.username[0]?.toUpperCase()}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ color: "#FFFFFF", fontSize: 16 }}>
                  {item.username}
                </Text>
                {item.bio ? (
                  <Text
                    style={{ color: "#636366", fontSize: 13, marginTop: 2 }}
                    numberOfLines={1}
                  >
                    {item.bio}
                  </Text>
                ) : null}
              </View>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}
