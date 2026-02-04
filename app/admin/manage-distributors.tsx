import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  Modal,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

/* 🔥 CHANGE TO YOUR BACKEND URL */
const API_BASE_URL = "https://YOUR_NGROK_URL";

export default function ManageDistributors() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<
    "create" | "remove" | "activity"
  >("create");

  /* ================= CREATE FORM ================= */

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [stateName, setStateName] = useState("");
  const [district, setDistrict] = useState("");
  const [aadhaar, setAadhaar] = useState("");

  const [loading, setLoading] = useState(false);

  const [successModal, setSuccessModal] = useState(false);
  const [newDistributorId, setNewDistributorId] = useState("");

  /* ================= ACTIVITY ================= */

  const [searchId, setSearchId] = useState("");

  const [distributors, setDistributors] = useState([
    { id: "DIST1001", name: "Rahul Sharma", status: "active" },
    { id: "DIST1002", name: "Amit Verma", status: "inactive" },
    { id: "DIST1003", name: "Suresh Patil", status: "active" },
  ]);

  /* ================= CREATE API ================= */

  const createDistributor = async () => {
    if (!name || !phone || !stateName || !district || !aadhaar) {
      Alert.alert("Error", "Fill all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(
        `${API_BASE_URL}/admin/create-distributor`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            phone,
            state: stateName,
            district,
            aadhaar,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        Alert.alert("Error", data.message || "Failed");
        return;
      }

      setNewDistributorId(data.distributorId);
      setSuccessModal(true);

      setName("");
      setPhone("");
      setStateName("");
      setDistrict("");
      setAadhaar("");
    } catch {
      Alert.alert("Network Error", "Server unreachable");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <StatusBar backgroundColor="#1B5E20" barStyle="light-content" />

      <SafeAreaView edges={["top"]} style={styles.safeTop} />

      <SafeAreaView style={styles.safe}>
        {/* ================= HEADER ================= */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.headerText}>Manage Distributors</Text>

          <View style={{ width: 24 }} />
        </View>

        {/* ================= TABS ================= */}
        <View style={styles.tabsRow}>
          {["create", "remove", "activity"].map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tabBtn,
                activeTab === tab && styles.tabActive,
              ]}
              onPress={() => setActiveTab(tab as any)}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.tabTextActive,
                ]}
              >
                {tab.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
          {/* ================= CREATE ================= */}
          {activeTab === "create" && (
            <>
              <Text style={styles.sectionTitle}>
                Create Distributor
              </Text>

              <TextInput
                placeholder="Name"
                style={styles.input}
                value={name}
                onChangeText={setName}
              />

              <TextInput
                placeholder="Phone Number"
                keyboardType="number-pad"
                style={styles.input}
                value={phone}
                onChangeText={setPhone}
                maxLength={10}
              />

              <TextInput
                placeholder="State"
                style={styles.input}
                value={stateName}
                onChangeText={setStateName}
              />

              <TextInput
                placeholder="District"
                style={styles.input}
                value={district}
                onChangeText={setDistrict}
              />

              <TextInput
                placeholder="Aadhaar Number"
                keyboardType="number-pad"
                style={styles.input}
                value={aadhaar}
                onChangeText={setAadhaar}
                maxLength={12}
              />

              <TouchableOpacity
                style={styles.primaryBtn}
                onPress={createDistributor}
                disabled={loading}
              >
                <Text style={styles.primaryText}>
                  {loading ? "Creating..." : "Create Distributor"}
                </Text>
              </TouchableOpacity>
            </>
          )}

          {/* ================= REMOVE ================= */}
          {activeTab === "remove" && (
            <>
              <Text style={styles.sectionTitle}>
                Remove Distributor
              </Text>

              <TextInput
                placeholder="Distributor ID"
                style={styles.input}
              />

              <TouchableOpacity style={styles.dangerBtn}>
                <Text style={styles.primaryText}>
                  Remove Distributor
                </Text>
              </TouchableOpacity>
            </>
          )}

          {/* ================= ACTIVITY ================= */}
          {activeTab === "activity" && (
            <>
              <Text style={styles.sectionTitle}>
                Distributor Activity
              </Text>

              {/* 🔍 SEARCH */}
              <View style={styles.searchBox}>
                <Ionicons
                  name="search"
                  size={18}
                  color="#777"
                  style={{ marginRight: 8 }}
                />

                <TextInput
                  placeholder="Search by Distributor ID"
                  value={searchId}
                  onChangeText={setSearchId}
                  style={{ flex: 1 }}
                  autoCapitalize="characters"
                />
              </View>

              {/* 📋 LIST */}
              {distributors
                .filter((d) =>
                  d.id
                    .toLowerCase()
                    .includes(searchId.toLowerCase())
                )
                .map((d) => (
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
                        d.status === "inactive" && {
                          color: "#C62828",
                        },
                      ]}
                    >
                      {d.status.toUpperCase()}
                    </Text>
                  </View>
                ))}
            </>
          )}
        </ScrollView>
      </SafeAreaView>

      {/* ================= SUCCESS MODAL ================= */}
      <Modal visible={successModal} transparent animationType="fade">
        <View style={styles.modalBg}>
          <View style={styles.modalBox}>
            <Ionicons
              name="checkmark-circle"
              size={60}
              color="#2E7D32"
            />

            <Text style={styles.modalTitle}>
              Distributor Created!
            </Text>

            <Text style={styles.modalId}>
              ID: {newDistributorId}
            </Text>

            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => setSuccessModal(false)}
            >
              <Text style={styles.primaryText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  safeTop: { backgroundColor: "#1B5E20" },

  safe: { flex: 1, backgroundColor: "#F4FBF7" },

  header: {
    backgroundColor: "#1B5E20",
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  tabsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#E8F5E9",
    paddingVertical: 10,
  },

  tabBtn: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },

  tabActive: {
    backgroundColor: "#1B5E20",
  },

  tabText: {
    color: "#1B5E20",
    fontWeight: "600",
  },

  tabTextActive: {
    color: "#fff",
  },

  sectionTitle: {
    margin: 20,
    fontWeight: "700",
    fontSize: 16,
  },

  input: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 14,
    borderRadius: 12,
  },

  primaryBtn: {
    backgroundColor: "#1B5E20",
    margin: 20,
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  dangerBtn: {
    backgroundColor: "#C62828",
    margin: 20,
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  primaryText: {
    color: "#fff",
    fontWeight: "700",
  },

  modalBg: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalBox: {
    backgroundColor: "#fff",
    padding: 26,
    borderRadius: 18,
    width: "80%",
    alignItems: "center",
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 10,
  },

  modalId: {
    marginVertical: 10,
    fontWeight: "600",
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 14,
    borderRadius: 14,
  },

  listCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginBottom: 10,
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
