import React, { useEffect, useState } from "react";
import { useRouter } from "expo-router";

import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
  StatusBar,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

/* 🔥 BACKEND BASE */
const API_BASE_URL = "https://058c-103-97-104-149.ngrok-free.app";

export default function DistributorHome() {
  const router = useRouter();

  const [fieldWork, setFieldWork] = useState(false);
  const [activeView, setActiveView] = useState("home");

  const [visits, setVisits] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [summary, setSummary] = useState({
    today: 0,
    completed: 0,
    pending: 0,
  });

  const [distributorCode, setDistributorCode] = useState("");

  /* ================= TOKEN ================= */

  const getToken = async () => {
    return await AsyncStorage.getItem("authToken");
  };

  /* ================= FETCH DISTRIBUTOR INFO ================= */

  const fetchDistributorMe = async () => {
    try {
      const token = await getToken();
      if (!token) return;

      const res = await fetch(`${API_BASE_URL}/distributor/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) return;

      setDistributorCode(data.distributorCode || data.code || "");
    } catch {
      console.log("Distributor ME API failed");
    }
  };

  /* ================= FETCH DASHBOARD ================= */

  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const token = await getToken();

      if (!token) {
        Alert.alert("Auth Error", "Token missing. Please login again.");
        return;
      }

      const res = await fetch(`${API_BASE_URL}/distributor/stats`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        Alert.alert("Error", data.message || "Failed to load dashboard");
        return;
      }

      setVisits(data.visits || []);

      setSummary({
        today: data.todayCount || 0,
        completed: data.completedCount || 0,
        pending: data.pendingCount || 0,
      });

      setFieldWork(data.fieldWorkActive || false);
    } catch {
      Alert.alert("Network Error", "Server unreachable");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
    fetchDistributorMe();
  }, []);

  /* ================= FIELD WORK TOGGLE ================= */

  const toggleFieldWork = async (value: boolean) => {
    try {
      setFieldWork(value);

      const token = await getToken();
      if (!token) return;

      const endpoint = value ? "/work/start" : "/work/end";

      const res = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        Alert.alert("Error", data.message || "Failed");
        setFieldWork(!value);
      }
    } catch {
      Alert.alert("Network Error", "Server unreachable");
      setFieldWork(!value);
    }
  };

  /* ================= RENDER VISITS ================= */

  const renderVisits = (filter: string) =>
    visits
      .filter((v) => (filter === "today" ? true : v.status === filter))
      .map((v) => (
        <View key={v.id} style={styles.activityCard}>
          <Text style={styles.activityTitle}>{v.name}</Text>
          <Text
            style={[
              styles.activitySub,
              v.status === "pending" && { color: "#F57C00" },
            ]}
          >
            {v.status.toUpperCase()} · {v.time}
          </Text>
        </View>
      ));

  return (
    <>
      <StatusBar backgroundColor="#1B5E20" barStyle="light-content" />

      {/* HEADER */}
      <SafeAreaView edges={["top"]} style={styles.headerSafe}>
        <View style={styles.header}>
          <Text style={styles.headerText}>
            Distributor ID : {distributorCode || "---"}
          </Text>

          {/* 🔔 NOTIFICATION ICON CONNECTED */}
          <TouchableOpacity
            onPress={() => router.push("/distributor/notifications")}
          >
            <Ionicons
              name="notifications-outline"
              size={24}
              color="#fff"
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* BODY */}
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={{ paddingBottom: 130 }}>

          {loading && (
            <ActivityIndicator
              size="large"
              color="#1B5E20"
              style={{ marginTop: 40 }}
            />
          )}

          {!loading && activeView === "home" && (
            <>
              {/* SUMMARY */}
              <View style={styles.summaryRow}>
                <TouchableOpacity
                  style={styles.summaryCard}
                  onPress={() => setActiveView("today")}
                >
                  <Text style={styles.summaryLabel}>Today’s Visits</Text>
                  <Text style={styles.summaryValue}>{summary.today}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.summaryCard}
                  onPress={() => setActiveView("completed")}
                >
                  <Text style={styles.summaryLabel}>Completed</Text>
                  <Text
                    style={[
                      styles.summaryValue,
                      { color: "#2E7D32" },
                    ]}
                  >
                    {summary.completed}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.summaryCard}
                  onPress={() => setActiveView("pending")}
                >
                  <Text style={styles.summaryLabel}>Pending</Text>
                  <Text
                    style={[
                      styles.summaryValue,
                      { color: "#F57C00" },
                    ]}
                  >
                    {summary.pending}
                  </Text>
                </TouchableOpacity>
              </View>

              {/* FIELD WORK */}
              <View style={styles.sliderCard}>
                <Text style={styles.sliderText}>
                  {fieldWork ? "Field Work Started" : "Field Work Ended"}
                </Text>

                <Switch
                  value={fieldWork}
                  onValueChange={toggleFieldWork}
                  thumbColor={fieldWork ? "#2E7D32" : "#ccc"}
                  trackColor={{
                    false: "#ddd",
                    true: "#A5D6A7",
                  }}
                />
              </View>

              {/* QUICK ACTIONS */}
              <Text style={styles.sectionTitle}>Quick Actions</Text>

              <TouchableOpacity
                style={styles.actionCard}
                onPress={() =>
                  router.push("/distributor/pending-visits")
                }
              >
                <Ionicons
                  name="add-circle-outline"
                  size={22}
                  color="#2E7D32"
                />
                <Text style={styles.actionText}>Start New Visit</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionCard, styles.actionGreen]}
                onPress={() =>
                  router.push("/distributor/route-map")
                }
              >
                <Ionicons
                  name="map-outline"
                  size={22}
                  color="#1B5E20"
                />
                <Text style={styles.actionText}>View Route Map</Text>
              </TouchableOpacity>

              {/* RECENT */}
              <Text style={styles.sectionTitle}>Recent Activity</Text>

              {renderVisits("today")}
            </>
          )}
        </ScrollView>

        {/* BOTTOM TABS */}
        <View style={styles.bottomTabs}>
          <TouchableOpacity
            style={
              activeView === "home"
                ? styles.tabActive
                : styles.tab
            }
            onPress={() => setActiveView("home")}
          >
            <Ionicons
              name="home"
              size={22}
              color={activeView === "home" ? "#1B5E20" : "#777"}
            />
            <Text
              style={
                activeView === "home"
                  ? styles.tabTextActive
                  : styles.tabText
              }
            >
              Home
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.tab}
            onPress={() =>
              router.push("/distributor/visit-history")
            }
          >
            <Ionicons
              name="time-outline"
              size={22}
              color="#777"
            />
            <Text style={styles.tabText}>Visit History</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  headerSafe: { backgroundColor: "#1B5E20" },

  safe: { flex: 1, backgroundColor: "#F4FBF7" },

  header: {
    backgroundColor: "#1B5E20",
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerText: { color: "#fff", fontSize: 16, fontWeight: "700" },

  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 6,
  },

  summaryCard: {
    backgroundColor: "#E8F5E9",
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
    width: "30%",
  },

  summaryLabel: { color: "#555", fontSize: 12 },

  summaryValue: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1B5E20",
  },

  sliderCard: {
    margin: 20,
    marginTop: 28,
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  sliderText: { fontSize: 17, fontWeight: "600", color: "#333" },

  sectionTitle: {
    marginLeft: 20,
    marginTop: 20,
    fontWeight: "700",
    color: "#333",
  },

  actionCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 12,
    padding: 14,
    borderRadius: 14,
  },

  actionGreen: { backgroundColor: "#E8F5E9" },

  actionText: {
    marginLeft: 10,
    fontWeight: "600",
    color: "#1B5E20",
  },

  activityCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 12,
    padding: 14,
    borderRadius: 14,
  },

  activityTitle: { fontWeight: "600", color: "#333" },

  activitySub: {
    fontSize: 12,
    color: "#2E7D32",
    marginTop: 4,
  },

  bottomTabs: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    borderTopWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
    paddingVertical: 10,
  },

  tab: { flex: 1, alignItems: "center" },

  tabActive: { flex: 1, alignItems: "center" },

  tabText: { color: "#777", fontSize: 12 },

  tabTextActive: {
    color: "#1B5E20",
    fontSize: 12,
    fontWeight: "700",
  },
});
