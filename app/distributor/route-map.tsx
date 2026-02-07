import React, { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import MapView, { Marker } from "react-native-maps";

/* 🔥 BACKEND BASE */
const API_BASE_URL = "https://105b-103-97-104-149.ngrok-free.app";

/* ================= DUMMY VISITS ================= */
/* ❗ Replace later with backend API response */

const DUMMY_VISITS = [
  {
    id: "1",
    name: "Satara Retailer",
    latitude: 17.6805,
    longitude: 74.0183,
  },
  {
    id: "2",
    name: "Karad Shop",
    latitude: 17.285,
    longitude: 74.184,
  },
  {
    id: "3",
    name: "Pune Distributor",
    latitude: 18.5204,
    longitude: 73.8567,
  },
];

export default function RouteMap() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [visits, setVisits] = useState<any[]>([]);

  /* ================= TOKEN ================= */

  const getToken = async () => {
    return await AsyncStorage.getItem("authToken");
  };

  /* ================= FETCH ROUTE VISITS ================= */

  const fetchRouteVisits = async () => {
    try {
      setLoading(true);

      const token = await getToken();

      /* 🔥 REAL API WILL GO HERE 🔥 */

      /*
      const res = await fetch(
        `${API_BASE_URL}/distributor/route-visits`,
        {
          headers: {
            Authorization: `Bearer ${token}`, // 👈 JWT ATTACHED HERE
          },
        }
      );

      const data = await res.json();
      setVisits(data.visits || []);
      */

      /* ✅ FOR NOW USING DUMMY DATA */
      setTimeout(() => {
        setVisits(DUMMY_VISITS);
        setLoading(false);
      }, 800);
    } catch {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRouteVisits();
  }, []);

  return (
    <>
      <StatusBar backgroundColor="#1B5E20" barStyle="light-content" />

      {/* SAFE TOP */}
      <SafeAreaView edges={["top"]} style={styles.safeTop} />

      <SafeAreaView style={styles.safe}>
        {/* ================= HEADER ================= */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.headerText}>Route Map</Text>

          {/* spacer for centering */}
          <View style={{ width: 24 }} />
        </View>

        {/* ================= MAP ================= */}

        {loading ? (
          <ActivityIndicator
            size="large"
            color="#1B5E20"
            style={{ marginTop: 40 }}
          />
        ) : (
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: 18.2,
              longitude: 73.9,
              latitudeDelta: 2.5,
              longitudeDelta: 2.5,
            }}
          >
            {visits.map((v) => (
              <Marker
                key={v.id}
                coordinate={{
                  latitude: v.latitude,
                  longitude: v.longitude,
                }}
                title={v.name}
                description="Pending Visit"
              />
            ))}
          </MapView>
        )}

        {/* ================= REFRESH BUTTON ================= */}

        <TouchableOpacity
          style={styles.refreshBtn}
          onPress={fetchRouteVisits}
        >
          <Ionicons name="refresh" size={24} color="#fff" />
        </TouchableOpacity>
      </SafeAreaView>
    </>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  safeTop: { backgroundColor: "#1B5E20" },

  safe: {
    flex: 1,
    backgroundColor: "#F4FBF7",
  },

  header: {
    backgroundColor: "#1B5E20",
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  map: {
    flex: 1,
  },

  /* 🔥 REFRESH BUTTON */
  refreshBtn: {
    position: "absolute",
    bottom: 24,
    right: 20,
    backgroundColor: "#1B5E20",
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
  },
});
