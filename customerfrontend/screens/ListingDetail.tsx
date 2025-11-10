import React from "react";
import { View, Text, Image, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const BASE_URL = "http://192.168.18.7:5000";

const ListingDetail = ({ route }: any) => {
  const { listing } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {listing.image && (
          <Image
            source={{ uri: `${BASE_URL}/uploads/${listing.image}` }}
            style={styles.image}
          />
        )}
        <View style={styles.content}>
          <Text style={styles.name}>{listing.food_name}</Text>
          <Text style={styles.desc}>{listing.description || "No description"}</Text>
          <Text style={styles.info}>📦 Quantity: {listing.quantity}</Text>
          <Text style={styles.info}>💰 Price: PKR {listing.price}</Text>
          <Text style={styles.info}>📍 Location: {listing.location}</Text>
          <Text style={styles.info}>📅 Listed: {new Date(listing.created_at).toLocaleString()}</Text>
          <Text style={styles.info}>⏰ Expires: {new Date(listing.expiry_date).toLocaleString()}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ListingDetail;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  image: { width: "100%", height: 250 },
  content: { padding: 15 },
  name: { fontSize: 22, fontWeight: "bold", marginBottom: 10, color: "#02084b" },
  desc: { fontSize: 16, marginBottom: 10, color: "#666" },
  info: { fontSize: 14, marginBottom: 5, color: "#02084b" },
});
