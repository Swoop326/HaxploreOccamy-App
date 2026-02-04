import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

export default function AdminHome() {
  const router = useRouter();

  const distributors = [
    { id: "DIST-2041", name: "Rahul Sharma", status: "Active" },
    { id: "DIST-2042", name: "Amit Verma", status: "Active" },
    { id: "DIST-2043", name: "Suresh Patil", status: "Inactive" },
  ];

  const visits = [
    { id: 1, title: "Retailer Visit", status: "Completed" },
    { id: 2, title: "Warehouse Check", status: "Pending" },
    { id: 3, title: "Market Survey", status: "Pending" },
  ];

  return (
    <>
      {/* STATUS BAR */}
      <StatusBar backgroundColor="#1B5E20" barStyle="light-content" />

      {/* SAFE TOP */}
      <SafeAreaView edges={["top"]} style={styles.safeTop} />

      <SafeAreaView style={styles.safe}>
        {/* ================= HEADER ================= */}
        <View style={styles.header}>
          <Text style={styles.headerText}>Admin Dashboard</Text>

          <View>
            <Ionicons
              name="notifications-outline"
              size={24}
              color="#fff"
            />
            <View style={styles.redDot} />
          </View>
        </View>

        {/* ================= BODY ================= */}
        <ScrollView contentContainerStyle={{ paddingBottom: 130 }}>
          {/* ===== SUMMARY ===== */}
          <View style={styles.summaryRow}>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryLabel}>
                Total Distributors
              </Text>
              <Text style={styles.summaryValue}>18</Text>
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.summaryLabel}>
                Today’s Visits
              </Text>
              <Text style={styles.summaryValue}>42</Text>
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.summaryLabel}>
                Pending Visits
              </Text>
              <Text
                style={[
                  styles.summaryValue,
                  { color: "#F57C00" },
                ]}
              >
                11
              </Text>
            </View>
          </View>

          {/* ===== QUICK ACTIONS ===== */}
          <Text style={styles.sectionTitle}>
            Quick Actions
          </Text>

          <TouchableOpacity style={styles.actionCard}>
            <Ionicons
              name="add-circle-outline"
              size={22}
              color="#1B5E20"
            />
            <Text style={styles.actionText}>
              Assign New Visit
            </Text>
          </TouchableOpacity>

          {/* 🔥 NAV TO MANAGE DISTRIBUTORS */}
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() =>
              router.push("/admin/manage-distributors")
            }
          >
            <Ionicons
              name="people-outline"
              size={22}
              color="#1B5E20"
            />
            <Text style={styles.actionText}>
              Manage Distributors
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionCard}>
            <Ionicons
              name="analytics-outline"
              size={22}
              color="#1B5E20"
            />
            <Text style={styles.actionText}>
              View Reports & Analytics
            </Text>
          </TouchableOpacity>

          {/* ===== DISTRIBUTOR ACTIVITY ===== */}
          <Text style={styles.sectionTitle}>
            Distributor Activity
          </Text>

          {distributors.map((d) => (
            <View key={d.id} style={styles.listCard}>
              <View>
                <Text style={styles.listTitle}>
                  {d.name}
                </Text>
                <Text style={styles.listSub}>
                  {d.id}
                </Text>
              </View>

              <Text
                style={[
                  styles.status,
                  d.status === "Inactive" && {
                    color: "#F57C00",
                  },
                ]}
              >
                {d.status}
              </Text>
            </View>
          ))}

          {/* ===== VISIT STATUS ===== */}
          <Text style={styles.sectionTitle}>
            Visit Status
          </Text>

          {visits.map((v) => (
            <View key={v.id} style={styles.listCard}>
              <Text style={styles.listTitle}>
                {v.title}
              </Text>

              <Text
                style={[
                  styles.status,
                  v.status === "Pending" && {
                    color: "#F57C00",
                  },
                ]}
              >
                {v.status}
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
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerText: {
    color: "#fff",
    fontSize: 18,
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
    marginTop: 20,
  },

  summaryCard: {
    backgroundColor: "#E8F5E9",
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
    width: "30%",
  },

  summaryLabel: {
    fontSize: 12,
    color: "#555",
    textAlign: "center",
  },

  summaryValue: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1B5E20",
  },

  sectionTitle: {
    marginLeft: 20,
    marginTop: 24,
    marginBottom: 6,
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

  actionText: {
    marginLeft: 10,
    fontWeight: "600",
    color: "#1B5E20",
  },

  listCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 12,
    padding: 14,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  listTitle: {
    fontWeight: "600",
    color: "#333",
  },

  listSub: {
    fontSize: 12,
    color: "#777",
  },

  status: {
    fontWeight: "700",
    color: "#2E7D32",
  },
});
