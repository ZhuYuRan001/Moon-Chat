import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useUserDetail } from "@/features/auth/hooks/useUserDetail";

export default function UserDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const {
    user,
    isLoading,
    sendRequest,
    isSendingRequest,
    acceptRequest,
    isAcceptingRequest,
  } = useUserDetail(id ?? "");

  const handleSendRequest = async () => {
    try {
      await sendRequest();
    } catch (e: any) {
      Alert.alert(
        "Error",
        e?.response?.data?.detail ?? "Failed to send request"
      );
    }
  };

  const handleAccept = () => {
    Alert.alert("Accept Request", "Go to friend requests to accept?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Go",
        onPress: () => {
          router.push("/friend-requests" as any);
        },
      },
    ]);
  };

  const isActionLoading = isSendingRequest || isAcceptingRequest;

  const actionButton = () => {
    if (!user || isActionLoading) {
      return <ActivityIndicator color="#0A84FF" style={{ marginTop: 24 }} />;
    }

    switch (user.friend_status) {
      case "self":
        return (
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
            <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600" }}>
              Edit Profile
            </Text>
          </Pressable>
        );
      case "friend":
        return (
          <Pressable
            style={{
              marginTop: 24,
              backgroundColor: "#2C2C2E",
              paddingHorizontal: 32,
              paddingVertical: 12,
              borderRadius: 12,
            }}
          >
            <Text style={{ color: "#0A84FF", fontSize: 16, fontWeight: "600" }}>
              Friends
            </Text>
          </Pressable>
        );
      case "pending_sent":
        return (
          <Pressable
            style={{
              marginTop: 24,
              backgroundColor: "#2C2C2E",
              paddingHorizontal: 32,
              paddingVertical: 12,
              borderRadius: 12,
            }}
          >
            <Text style={{ color: "#A1A1AA", fontSize: 16, fontWeight: "600" }}>
              Request Sent
            </Text>
          </Pressable>
        );
      case "pending_received":
        return (
          <Pressable
            onPress={handleAccept}
            style={{
              marginTop: 24,
              backgroundColor: "#0A84FF",
              paddingHorizontal: 32,
              paddingVertical: 12,
              borderRadius: 12,
            }}
          >
            <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600" }}>
              Respond to Request
            </Text>
          </Pressable>
        );
      default:
        return (
          <Pressable
            onPress={handleSendRequest}
            style={{
              marginTop: 24,
              backgroundColor: "#0A84FF",
              paddingHorizontal: 32,
              paddingVertical: 12,
              borderRadius: 12,
            }}
          >
            <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600" }}>
              Send Friend Request
            </Text>
          </Pressable>
        );
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#09090B" }}>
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
          Profile
        </Text>
      </View>

      {isLoading ? (
        <ActivityIndicator color="#A1A1AA" style={{ marginTop: 60 }} />
      ) : user ? (
        <ScrollView
          contentContainerStyle={{
            alignItems: "center",
            paddingHorizontal: 24,
            paddingTop: 32,
          }}
        >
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
              {user.username[0]?.toUpperCase()}
            </Text>
          </View>

          <Text style={{ color: "#FFFFFF", fontSize: 22, fontWeight: "600" }}>
            {user.username}
          </Text>

          {user.bio ? (
            <Text
              style={{
                color: "#A1A1AA",
                fontSize: 14,
                marginTop: 8,
                textAlign: "center",
                paddingHorizontal: 16,
              }}
            >
              {user.bio}
            </Text>
          ) : (
            <Text style={{ color: "#52525B", fontSize: 14, marginTop: 8 }}>
              No bio
            </Text>
          )}

          <Text style={{ color: "#52525B", fontSize: 13, marginTop: 16 }}>
            Joined {new Date(user.created_at).toLocaleDateString()}
          </Text>

          {actionButton()}
        </ScrollView>
      ) : (
        <Text
          style={{
            color: "#636366",
            fontSize: 14,
            textAlign: "center",
            marginTop: 40,
          }}
        >
          User not found
        </Text>
      )}
    </View>
  );
}
