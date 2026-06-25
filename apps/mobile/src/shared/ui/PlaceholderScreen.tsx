import { Text, View } from "react-native";

type PlaceholderScreenProps = {
  title: string;
  description: string;
};

export function PlaceholderScreen({
  title,
  description,
}: PlaceholderScreenProps) {
  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        backgroundColor: "#09090B",
      }}
    >
      <Text style={{ color: "#FFFFFF", fontSize: 24, fontWeight: "600" }}>
        {title}
      </Text>
      <Text
        style={{
          color: "#A1A1AA",
          fontSize: 14,
          textAlign: "center",
          marginTop: 8,
        }}
      >
        {description}
      </Text>
    </View>
  );
}
