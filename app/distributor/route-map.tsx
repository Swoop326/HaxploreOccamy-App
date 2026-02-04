import { View, Text, StyleSheet } from "react-native";

export default function RouteMap() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Route Map</Text>
      <Text>Map UI will come here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F4FBF6",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1B5E20",
    marginBottom: 10,
  },
});
