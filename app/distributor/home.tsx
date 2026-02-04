import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DistributorHome() {
  const [fieldWork, setFieldWork] = useState(false);
  const [activeView, setActiveView] = useState("home");

  const visits = [
    { id: 1, name: "Retailer Visit", status: "completed", time: "10:45 AM" },
    { id: 2, name: "Warehouse Check", status: "pending", time: "09:20 AM" },
    { id: 3, name: "Market Survey", status: "completed", time: "11:30 AM" },
    { id: 4, name: "Distributor Meeting", status: "pending", time: "01:00 PM" },
  ];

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
      {/* ✅ STATUS BAR COLOR */}
      <StatusBar backgroundColor="#1B5E20" barStyle="light-content" />

      {/* ✅ HEADER WITH SAFE AREA */}
      <SafeAreaView edges={["top"]} style={styles.headerSafe}>
        <View style={styles.header}>
          <Text style={styles.headerText}>
            Distributor ID: DIST1001
          </Text>

          <View>
            <Ionicons
              name="notifications-outline"
              size={24}
              color="#fff"
            />
            <View style={styles.redDot} />
          </View>
        </View>
      </SafeAreaView>

      {/* ================= BODY ================= */}
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={{ paddingBottom: 130 }}>
          {activeView === "home" && (
            <>
              {/* SUMMARY */}
              <View style={styles.summaryRow}>
                <TouchableOpacity
                  style={styles.summaryCard}
                  onPress={() => setActiveView("today")}
                >
                  <Text style={styles.summaryLabel}>
                    Today’s Visits
                  </Text>
                  <Text style={styles.summaryValue}>12</Text>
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
                    9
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
                    3
                  </Text>
                </TouchableOpacity>
              </View>

              {/* FIELD WORK */}
              <View style={styles.sliderCard}>
                <Text style={styles.sliderText}>
                  {fieldWork
                    ? "Field Work Started"
                    : "Field Work Ended"}
                </Text>

                <Switch
                  value={fieldWork}
                  onValueChange={setFieldWork}
                  thumbColor={
                    fieldWork ? "#2E7D32" : "#ccc"
                  }
                  trackColor={{
                    false: "#ddd",
                    true: "#A5D6A7",
                  }}
                />
              </View>

              {/* QUICK ACTIONS */}
              <Text style={styles.sectionTitle}>
                Quick Actions
              </Text>

              <TouchableOpacity style={styles.actionCard}>
                <Ionicons
                  name="add-circle-outline"
                  size={22}
                  color="#2E7D32"
                />
                <Text style={styles.actionText}>
                  Start New Visit
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.actionCard,
                  styles.actionGreen,
                ]}
              >
                <Ionicons
                  name="map-outline"
                  size={22}
                  color="#1B5E20"
                />
                <Text style={styles.actionText}>
                  View Route Map
                </Text>
              </TouchableOpacity>

              {/* RECENT */}
              <Text style={styles.sectionTitle}>
                Recent Activity
              </Text>
              {renderVisits("today")}
            </>
          )}
        </ScrollView>

        {/* ================= BOTTOM TABS ================= */}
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
              color={
                activeView === "home"
                  ? "#1B5E20"
                  : "#777"
              }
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

          <TouchableOpacity style={styles.tab}>
            <Ionicons
              name="time-outline"
              size={22}
              color="#777"
            />
            <Text style={styles.tabText}>
              Visit History
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  headerSafe: {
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
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  redDot: {
    position: "absolute",
    right: -2,
    top: -2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "red",
  },

  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 0.2,
  },

  summaryCard: {
    backgroundColor: "#E8F5E9",
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
    width: "30%",
  },

  summaryLabel: {
    color: "#555",
    fontSize: 12,
  },

  summaryValue: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1B5E20",
  },

  sliderCard: {
    margin: 20,
    marginTop: 30,
    marginBottom: 1,
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  sliderText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },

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

  actionGreen: {
    backgroundColor: "#E8F5E9",
  },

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

  activityTitle: {
    fontWeight: "600",
    color: "#333",

  },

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

  tab: {
    flex: 1,
    alignItems: "center",
  },

  tabActive: {
    flex: 1,
    alignItems: "center",
  },

  tabText: {
    color: "#777",
    fontSize: 12,
  },

  tabTextActive: {
    color: "#1B5E20",
    fontSize: 12,
    fontWeight: "700",
  },
});
