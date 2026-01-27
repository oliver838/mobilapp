import { Link, useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { Image } from "expo-image";
import { coffees } from "../../../constants/coffees";

export default function ModalScreen() {
  const params = useLocalSearchParams();
  const { id } = params;
  const coffee = coffees.find((obj) => obj.id == +id);

  if (!coffee) return <ThemedText type="title">Coffee not found</ThemedText>;

  return (
    <SafeAreaView style={styles.overlay}>
      <ScrollView contentContainerStyle={styles.container}>
        <Image source={coffee.image} style={styles.image} />
        <View style={{padding:20}}>
          <ThemedText type="title" style={styles.title}>
            {coffee.name}
          </ThemedText>
          <Text style={styles.type}>{coffee.type}</Text>
          <Text style={styles.description}>{coffee.description}</Text>
          <Text style={styles.price}>
            Price: <Text style={styles.priceValue}>${coffee.price}</Text>
          </Text>
          <Text style={styles.rating}>
            Rating: <Text style={styles.ratingValue}>{coffee.rating} ⭐</Text>
          </Text>
          <Link href="/menu" dismissTo style={styles.link}>
            <ThemedText type="link" style={styles.closeText}>
              Close
            </ThemedText>
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)", // félátlátszó háttér
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    backgroundColor: "#1E1E1E", // sötét kártya
    borderRadius: 20,
    alignItems: "center",
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 10,
  },
  image: {
    width: "100%",
    height: "auto",
    margin:0,
    aspectRatio:1,
    borderRadius: 20,
    marginBottom: 20,
    borderRadius:20,
    borderWidth: 0,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#FFA500",
    marginBottom: 10,
    textAlign: "center",
  },
  type: {
    fontSize: 16,
    fontStyle: "italic",
    color: "#ccc",
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    color: "#eee",
    textAlign: "center",
    marginBottom: 15,
    lineHeight: 22,
  },
  price: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 8,
  },
  priceValue: {
    color: "#FFA500",
    fontWeight: "bold",
  },
  rating: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 20,
  },
  ratingValue: {
    color: "#FFA500",
  },
  link: {
    marginTop: 10,
  },
  closeText: {
    color: "#FFA500",
    fontWeight: "700",
    fontSize: 18,
    paddingVertical: 10,
    paddingHorizontal: 25,
    backgroundColor: "#333",
    borderRadius: 12,
    textAlign: "center",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
});
