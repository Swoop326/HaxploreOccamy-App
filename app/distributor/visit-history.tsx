import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

/* 🔥 BACKEND BASE */
const API_BASE_URL = "https://248d-103-97-104-149.ngrok-free.app";

export default function VisitHistory() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [visits, setVisits] = useState<any[]>([]);

  /* ================= TOKEN ================= */

  const getToken = async () => {
    return await AsyncStorage.getItem("authToken");
  };

  /* ================= FETCH HISTORY ================= */

  const fetchHistory = async () => {
    try {
      const token = await getToken();

      if (!token) {
        Alert.alert("Auth Error", "Token missing. Please login again.");
        return;
      }

      const res = await fetch(
        `${API_BASE_URL}/distributor/visits/history`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (!res.ok) {
        Alert.alert("Error", data.message || "Failed to load history");
        return;
      }

      setVisits(data.visits || []);
    } catch {
      Alert.alert("Network Error", "Server unreachable");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <>
      {/* STATUS BAR */}
      <StatusBar backgroundColor="#1B5E20" barStyle="light-content" />

      <SafeAreaView edges={["top"]} style={styles.safeTop} />

      <SafeAreaView style={styles.safe}>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.headerText}>Visit History</Text>

          <View style={{ width: 24 }} />
        </View>

        {/* BODY */}
        <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
          {loading && (
            <ActivityIndicator
              size="large"
              color="#1B5E20"
              style={{ marginTop: 40 }}
            />
          )}

          {!loading && visits.length === 0 && (
            <Text style={styles.emptyText}>
              No visits recorded yet.
            </Text>
          )}

          {!loading &&
            visits.map((v, i) => (
              <View key={i} style={styles.card}>
                <View>
                  <Text style={styles.title}>
                    {v.name || "Visit"}
                  </Text>

                  <Text style={styles.sub}>
                    {new Date(v.date).toDateString()}
                  </Text>
                </View>

                <Text
                  style={[
                    styles.status,
                    v.status === "pending" && {
                      color: "#F57C00",
                    },
                  ]}
                >
                  {v.status?.toUpperCase()}
                </Text>
              </View>
            ))}
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  safeTop: {
    backgroundColor: "#1B5E20",
  },

  safe: {
    flex: 1,
    backgroundColor: "#F4FBF7",
  },

  header: {
    backgroundColor: "#1B5E20",
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },

  card: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 14,
    padding: 14,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontWeight: "600",
    color: "#333",
  },

  sub: {
    fontSize: 12,
    color: "#777",
    marginTop: 4,
  },

  status: {
    fontWeight: "700",
    color: "#2E7D32",
  },

  emptyText: {
    textAlign: "center",
    marginTop: 50,
    color: "#777",
    fontWeight: "600",
  },
});
