import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  ActivityIndicator,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

/* 🔥 BACKEND BASE */
const API_BASE_URL = "https://248d-103-97-104-149.ngrok-free.app";

export default function PendingVisits() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [visits, setVisits] = useState<any[]>([]);

  /* ================= TOKEN ================= */

  const getToken = async () => {
    return await AsyncStorage.getItem("authToken");
  };

  /* ================= FETCH PENDING VISITS ================= */

  const fetchPendingVisits = async () => {
    try {
      const token = await getToken();

      if (!token) {
        Alert.alert("Auth Error", "Please login again.");
        return;
      }

      /*
        👉 CHOOSE ONE OF THESE ON BACKEND:

        /distributor/pending-visits
        /distributor/visits?status=pending
        /distributor/visits/pending
      */

      const res = await fetch(
        `${API_BASE_URL}/distributor/pending-visits`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (!res.ok) {
        Alert.alert("Error", data.message || "Failed to load visits");
        return;
      }

      // Sort by scheduled time / createdAt
      const sorted = (data.visits || []).sort(
        (a: any, b: any) =>
          new Date(a.scheduledAt || a.createdAt).getTime() -
          new Date(b.scheduledAt || b.createdAt).getTime()
      );

      setVisits(sorted);
    } catch {
      Alert.alert("Network Error", "Server unreachable");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingVisits();
  }, []);

  /* ================= OPEN VISIT ================= */

  const openVisit = (visitId: string) => {
    router.push({
      pathname: "/distributor/start-new-visit",
      params: { visitId },
    });
  };

  return (
    <>
      {/* STATUS BAR */}
      <StatusBar backgroundColor="#1B5E20" barStyle="light-content" />

      <SafeAreaView edges={["top"]} style={styles.safeTop} />

      <SafeAreaView style={styles.safe}>
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.headerText}>Pending Visits</Text>
        </View>

        {/* BODY */}
        <ScrollView contentContainerStyle={{ paddingBottom: 130 }}>
          {loading && (
            <ActivityIndicator
              size="large"
              color="#1B5E20"
              style={{ marginTop: 40 }}
            />
          )}

          {!loading && visits.length === 0 && (
            <Text style={styles.emptyText}>
              🎉 No pending visits assigned!
            </Text>
          )}

          {!loading &&
            visits.map((v) => (
              <TouchableOpacity
                key={v._id}
                style={styles.card}
                onPress={() => openVisit(v._id)}
              >
                <View>
                  <Text style={styles.title}>
                    {v.personName || v.village || "Visit"}
                  </Text>

                  <Text style={styles.sub}>
                    {v.type === "group"
                      ? "Group Meeting"
                      : "One-on-One"}{" "}
                    • {v.category}
                  </Text>

                  <Text style={styles.time}>
                    {new Date(
                      v.scheduledAt || v.createdAt
                    ).toLocaleString()}
                  </Text>
                </View>

                <View style={styles.badge}>
                  <Text style={styles.badgeText}>PENDING</Text>
                </View>
              </TouchableOpacity>
            ))}
        </ScrollView>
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
  },

  headerText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  card: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 14,
    padding: 16,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontWeight: "700",
    color: "#333",
  },

  sub: {
    fontSize: 12,
    color: "#777",
    marginTop: 2,
  },

  time: {
    fontSize: 11,
    color: "#999",
    marginTop: 2,
  },

  badge: {
    backgroundColor: "#FFF3E0",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
  },

  badgeText: {
    color: "#F57C00",
    fontWeight: "700",
    fontSize: 11,
  },

  emptyText: {
    textAlign: "center",
    marginTop: 60,
    fontWeight: "600",
    color: "#555",
  },
});
