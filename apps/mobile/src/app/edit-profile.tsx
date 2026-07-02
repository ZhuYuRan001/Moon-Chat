import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useUpdateProfile } from "@/features/auth/hooks/useProfile";

export default function EditProfileScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { updateProfile, isUpdating } = useUpdateProfile();
  const [nickname, setNickname] = useState(user?.username ?? "");
  const [bio, setBio] = useState(user?.bio ?? "");

  const handleSave = useCallback(async () => {
    if (!nickname.trim()) {
      Alert.alert("Error", "Nickname cannot be empty");
      return;
    }

    try {
      await updateProfile({
        nickname: nickname.trim(),
        bio: bio.trim() || undefined,
      });
      router.back();
    } catch {
      Alert.alert("Error", "Failed to update profile");
    }
  }, [nickname, bio, updateProfile, router]);

  return (
    <View style={{ flex: 1, backgroundColor: "#09090B" }}>
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: 16,
          paddingTop: 60,
          paddingBottom: 12,
        }}
      >
        <Pressable onPress={() => router.back()}>
          <Text style={{ color: "#0A84FF", fontSize: 16 }}>Cancel</Text>
        </Pressable>
        <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600" }}>
          Edit Profile
        </Text>
        <Pressable onPress={handleSave} disabled={isUpdating}>
          {isUpdating ? (
            <ActivityIndicator color="#0A84FF" />
          ) : (
            <Text style={{ color: "#0A84FF", fontSize: 16, fontWeight: "600" }}>
              Save
            </Text>
          )}
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 24 }}
      >
        {/* Nickname */}
        <Text style={{ color: "#A1A1AA", fontSize: 13, marginBottom: 8 }}>
          Nickname
        </Text>
        <TextInput
          style={{
            height: 44,
            borderRadius: 10,
            backgroundColor: "#1C1C1E",
            color: "#FFFFFF",
            paddingHorizontal: 16,
            fontSize: 16,
            marginBottom: 24,
          }}
          value={nickname}
          onChangeText={setNickname}
          placeholder="Enter nickname"
          placeholderTextColor="#636366"
          maxLength={64}
        />

        {/* Bio */}
        <Text style={{ color: "#A1A1AA", fontSize: 13, marginBottom: 8 }}>
          Bio
        </Text>
        <TextInput
          style={{
            height: 100,
            borderRadius: 10,
            backgroundColor: "#1C1C1E",
            color: "#FFFFFF",
            paddingHorizontal: 16,
            paddingTop: 12,
            fontSize: 16,
            textAlignVertical: "top",
          }}
          value={bio}
          onChangeText={setBio}
          placeholder="Tell people about yourself"
          placeholderTextColor="#636366"
          maxLength={500}
          multiline
        />
      </ScrollView>
    </View>
  );
}
