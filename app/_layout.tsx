import {
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const properties = [
  { id: "1", title: "Modren Villa", city: "Mumbai", price: "10,000" },
  { id: "2", title: "Iras Resort", city: "Sahiwal", price: "5,000,000" },
  { id: "3", title: "Rana Resort", city: "Lahore", price: "20,000,000" },
];
export default function RootLayout() {
  return (
    <SafeAreaView>
      <View style={{ margin: 10 }}>
        <Text>Find </Text>
        <TextInput
          placeholder="Search here"
          placeholderTextColor="#999"
          style={{
            borderRadius: 10,
            borderColor: "#ddd",
            borderWidth: 1,
            padding: 15,
          }}
        />

        <TouchableOpacity
          onPress={() => alert("Searching...")}
          style={{
            backgroundColor: "#2563eb",
            alignItems: "center",
            borderRadius: 10,
            padding: 10,
            marginTop: 10,
            marginHorizontal: 10,
          }}
        >
          <Text style={{ color: "white", fontWeight: "bold" }}>Search</Text>
        </TouchableOpacity>

        <FlatList
          data={properties}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View
              style={{
                borderRadius: 10,
                borderColor: "#ddd",
                borderWidth: 1,
                marginTop: 10,
                padding: 10,
              }}
            >
              <Text style={{ fontWeight: "bold" }}>{item.title}</Text>
              <Text style={{ color: "#666" }}>{item.city}</Text>
              <Text style={{ color: "#2563eb" }}>{item.price}</Text>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}
