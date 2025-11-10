import { auth } from "../firebaseConfig";
import { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from "react-native";

const categories = ["Roses", "Bouquets", "Tulips", "Lilies", "Special Combos"];

const products = [
  { id: "1", name: "Red Rose Bouquet", price: 299 },
  { id: "2", name: "Tulip Basket", price: 399 },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("Roses");

  return (
    <View style={styles.container}>

      {/* Welcome header */}
      <Text style={styles.header}>Hi, {auth.currentUser?.displayName} 👋</Text>


      <View style={styles.main}>

        {/* Left side categories */}
        <View style={styles.sidebar}>
          {categories.map((item) => (
            <TouchableOpacity key={item} onPress={() => setSelectedCategory(item)}>
              <Text style={[styles.category, selectedCategory === item && styles.activeCategory]}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Right side products */}
        <FlatList
          data={products}
          numColumns={2}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ flexGrow: 1 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>₹ {item.price}</Text>
              <TouchableOpacity style={styles.btn}>
                <Text style={styles.btnText}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          )}
        />

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 40, paddingHorizontal: 10 },
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  main: { flexDirection: "row", flex: 1 },
  sidebar: { width: 120, backgroundColor: "#eee", padding: 10, borderRadius: 10 },
  category: { paddingVertical: 12, fontSize: 16 },
  activeCategory: { fontWeight: "bold", color: "green" },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    margin: 8,
    padding: 10,
    borderRadius: 10,
    elevation: 2,
  },
  name: { fontSize: 16, fontWeight: "600" },
  price: { color: "green", marginBottom: 8 },
  btn: { backgroundColor: "green", padding: 8, borderRadius: 6 },
  btnText: { color: "white", textAlign: "center" },
});
