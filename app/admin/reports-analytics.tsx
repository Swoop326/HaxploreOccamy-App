import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  StatusBar,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import {
  LineChart,
  BarChart,
} from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width - 32;

/* ================= STATIC REPORT DATA ================= */

const visitsPerDay = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  datasets: [
    {
      data: [5, 8, 6, 10, 12, 9, 7],
    },
  ],
};

const salesPerMonth = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  datasets: [
    {
      data: [12000, 18500, 15000, 22000, 26000, 24000],
    },
  ],
};

const chartConfig = {
  backgroundGradientFrom: "#ffffff",
  backgroundGradientTo: "#ffffff",
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(27,94,32, ${opacity})`,
  labelColor: () => "#555",
  style: {
    borderRadius: 16,
  },
  propsForDots: {
    r: "5",
    strokeWidth: "2",
    stroke: "#1B5E20",
  },
};

/* ================= SCREEN ================= */

export default function ReportsAnalytics() {
  const router = useRouter();

  return (
    <>
      <StatusBar backgroundColor="#1B5E20" barStyle="light-content" />

      <SafeAreaView style={styles.safe}>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.headerText}>Reports & Analytics</Text>

          <View style={{ width: 24 }} />
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>

          {/* ================= KPI ================= */}

          <Text style={styles.sectionTitle}>Summary</Text>

          <View style={styles.kpiRow}>
            <View style={styles.kpiCard}>
              <Text style={styles.kpiLabel}>Total Visits</Text>
              <Text style={styles.kpiValue}>57</Text>
            </View>

            <View style={styles.kpiCard}>
              <Text style={styles.kpiLabel}>Completed</Text>
              <Text style={styles.kpiValue}>41</Text>
            </View>

            <View style={styles.kpiCard}>
              <Text style={styles.kpiLabel}>Pending</Text>
              <Text style={styles.kpiValue}>16</Text>
            </View>
          </View>

          {/* ================= VISITS PER DAY ================= */}

          <Text style={styles.sectionTitle}>Visits Per Day</Text>

          <LineChart
            data={visitsPerDay}
            width={screenWidth}
            height={240}
            chartConfig={chartConfig}
            bezier
            style={styles.chart}
          />

          {/* ================= SALES PER MONTH ================= */}

          <Text style={styles.sectionTitle}>Sales Per Month</Text>

          <BarChart
            data={salesPerMonth}
            width={screenWidth}  
            height={240}
            chartConfig={chartConfig}
            fromZero
            style={styles.chart}
          />

        </ScrollView>     1
      </SafeAreaView>
    </>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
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

  sectionTitle: {
    marginLeft: 20,
    marginTop: 26,
    marginBottom: 12,
    fontWeight: "700",
    fontSize: 16,
  },

  kpiRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },

  kpiCard: {
    backgroundColor: "#E8F5E9",
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
    width: "30%",
  },

  kpiLabel: {
    fontSize: 12,
    color: "#555",
  },

  kpiValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1B5E20",
  },

  chart: {
    marginVertical: 8,
    borderRadius: 16,
    alignSelf: "center",
  },
});
