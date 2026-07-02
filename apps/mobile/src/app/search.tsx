import {
  ActivityIndicator,
  FlatList,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { useSearch } from "@/features/auth/hooks/useSearch";

export default function SearchScreen() {
  const router = useRouter();
  const { query, setQuery, results, isSearching, search } = useSearch();

  return (
    <View style={{ flex: 1, backgroundColor: "#09090B" }}>
      {/* Search Input */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 16,
          paddingTop: 60,
          paddingBottom: 12,
          gap: 8,
        }}
      >
        <Pressable onPress={() => router.back()}>
          <Text style={{ color: "#0A84FF", fontSize: 16 }}>Cancel</Text>
        </Pressable>
        <TextInput
          style={{
            flex: 1,
            height: 40,
            borderRadius: 10,
            backgroundColor: "#1C1C1E",
            color: "#FFFFFF",
            paddingHorizontal: 16,
            fontSize: 16,
          }}
          placeholder="Search by username..."
          placeholderTextColor="#636366"
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={search}
          returnKeyType="search"
          autoFocus
        />
      </View>

      {/* Results */}
      {isSearching ? (
        <ActivityIndicator color="#A1A1AA" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 16 }}
          ListEmptyComponent={
            query ? (
              <Text
                style={{
                  color: "#636366",
                  fontSize: 14,
                  textAlign: "center",
                  marginTop: 40,
                }}
              >
                {query.trim()
                  ? "No users found"
                  : "Enter a username to search"}
              </Text>
            ) : null
          }
          renderItem={({ item }) => (
            <Pressable
              onPress={() => router.push(`/user/${item.id}` as any)}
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
