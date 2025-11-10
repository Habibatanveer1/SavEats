import React from "react";
import { View, Text, StyleSheet, Image, ScrollView } from "react-native";

export default function DetailsScreen({ route }: any) {
  const { listing } = route.params;

  return (
    <ScrollView style={styles.container}>
      {listing.image && (
        <Image 
          source={{ uri: `http://192.168.18.7:5000/uploads/${listing.image}` }} 
          style={styles.image} 
        />
      )}
      
      <View style={styles.content}>
        <Text style={styles.foodName}>{listing.food_name}</Text>
        <Text style={styles.category}>{listing.category_name}</Text>
        
        <Text style={styles.description}>{listing.description}</Text>
        
        <View style={styles.detailsCard}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Price</Text>
            <Text style={styles.detailValue}>Rs {listing.price}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Quantity</Text>
            <Text style={styles.detailValue}>{listing.quantity}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Location</Text>
            <Text style={styles.detailValue}>{listing.location}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Expiry Date</Text>
            <Text style={styles.detailValue}>
              {new Date(listing.expiry_date).toLocaleString()}
            </Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Status</Text>
            <Text style={[
              styles.statusValue,
              listing.status_name === 'available' ? styles.statusAvailable : styles.statusOther
            ]}>
              {listing.status_name}
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  image: {
    width: "100%",
    height: 280,
    resizeMode: "cover",
  },
  content: {
    padding: 24,
  },
  foodName: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: 8,
    fontFamily: "Poppins",
  },
  category: {
    fontSize: 18,
    color: "#02084b",
    fontWeight: "600",
    marginBottom: 20,
    fontFamily: "Poppins",
    textTransform: "capitalize",
  },
  description: {
    fontSize: 16,
    color: "#475569",
    lineHeight: 24,
    marginBottom: 24,
    fontFamily: "Inter",
  },
  detailsCard: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },
  detailRowLast: {
    borderBottomWidth: 0,
  },
  detailLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: "#374151",
    fontFamily: "Inter",
  },
  detailValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1e293b",
    fontFamily: "Inter",
    textAlign: "right",
    flex: 1,
    marginLeft: 10,
  },
  statusValue: {
    fontSize: 14,
    fontWeight: "600",
    fontFamily: "Inter",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    textAlign: "center",
    textTransform: "capitalize",
  },
  statusAvailable: {
    backgroundColor: "#dcfce7",
    color: "#166534",
  },
  statusOther: {
    backgroundColor: "#fef3c7",
    color: "#92400e",
  },
});