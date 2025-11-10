import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, TextInput, Image, TouchableOpacity } from "react-native";
import axios from "axios";
import { useNavigation } from "@react-navigation/native";

interface Listing {
  listing_id: number;
  food_name: string;
  description: string;
  price: number;
  quantity: number;
  location: string;
  expiry_date: string;
  image: string | null;
  category_name: string;
  status_name: string;
}

export default function CustomerScreen() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [search, setSearch] = useState("");
  const navigation = useNavigation();

  useEffect(() => {
    fetchListings();
  }, []);

  const fetchListings = async () => {
    try {
      const res = await axios.get("http://192.168.18.7:5000/api/listings/all");
      setListings(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const filteredListings = listings.filter(listing =>
    listing.food_name.toLowerCase().includes(search.toLowerCase())
  );

  const renderItem = ({ item }: { item: Listing }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("Details", { listing: item })}
    >
      {item.image ? (
        <Image
          source={{ uri: `http://192.168.18.7:5000/uploads/${item.image}` }}
          style={styles.image}
        />
      ) : (
        <View style={styles.noImage}>
          <Text style={styles.noImageText}>No Image</Text>
        </View>
      )}

      <View style={styles.info}>
        <Text style={styles.foodName}>{item.food_name}</Text>
        <Text style={styles.category}>{item.category_name}</Text>
        <Text style={styles.price}>Rs {item.price}</Text>
        {item.description ? (
          <Text style={styles.description}>{item.description}</Text>
        ) : null}
        <View style={styles.meta}>
          <Text style={styles.metaItem}>📍 {item.location}</Text>
          {item.expiry_date && (
            <Text style={styles.metaItem}>
              ⏰ {new Date(item.expiry_date).toLocaleString()}
            </Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchBar}
        placeholder="Search food..."
        placeholderTextColor="#94a3b8"
        value={search}
        onChangeText={setSearch}
      />
      {filteredListings.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>🍽️</Text>
          <Text style={styles.emptyTitle}>No Listings Found</Text>
          <Text style={styles.emptyText}>No food items available at the moment.</Text>
        </View>
      ) : (
        <FlatList
          data={filteredListings}
          keyExtractor={(item) => item.listing_id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f8fafc",
  },
  searchBar: {
    height: 45,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 15,
    backgroundColor: "#fff",
    fontSize: 15,
    color: "#02084b",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 5,
    flexDirection: "row",
    alignItems: "flex-start",
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 12,
  },
  noImage: {
    width: 120,
    height: 120,
    borderRadius: 12,
    backgroundColor: "#f1f5f9",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  noImageText: {
    color: "#64748b",
    fontSize: 14,
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  foodName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1e293b",
  },
  category: {
    fontSize: 14,
    color: "#64748b",
    marginTop: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: "700",
    color: "#02084b",
    marginTop: 6,
  },
  description: {
    fontSize: 14,
    color: "#475569",
    marginTop: 6,
  },
  meta: {
    marginTop: 8,
  },
  metaItem: {
    fontSize: 13,
    color: "#64748b",
  },
  emptyState: {
    marginTop: 50,
    padding: 40,
    backgroundColor: "#fff",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#e2e8f0",
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1e293b",
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: "#64748b",
  },
});
