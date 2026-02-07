import React, { useEffect, useState } from "react";
import { useRouter } from "expo-router";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  ActivityIndicator,
  Alert,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

export default function StartVisit() {
  const router = useRouter();

  /* ================= STATES ================= */

  const [visitType, setVisitType] =
    useState<"one_on_one" | "group" | null>(null);

  const [category, setCategory] =
    useState<"farmer" | "seller" | "influencer" | null>(null);

  const [businessPotential, setBusinessPotential] = useState("");
  const [notes, setNotes] = useState("");

  const [showSales, setShowSales] = useState(false);

  const [saleType, setSaleType] =
    useState<"B2B" | "B2C" | null>(null);

  const [productSKU, setProductSKU] = useState("");
  const [packSize, setPackSize] = useState("");
  const [quantity, setQuantity] = useState("");

  const [buyerType, setBuyerType] = useState("");
  const [buyerName, setBuyerName] = useState("");

  const [farmerName, setFarmerName] = useState("");
  const [paymentMode, setPaymentMode] = useState("");

  const [submitting, setSubmitting] = useState(false);

  /* ================= SUBMIT ================= */

  const submitVisit = async () => {
    if (!visitType || !category) {
      Alert.alert("Error", "Select visit type & category");
      return;
    }

    if (!saleType) {
      Alert.alert("Error", "Select B2B or B2C");
      return;
    }

    if (!productSKU || !packSize || !quantity) {
      Alert.alert("Error", "Fill sales fields");
      return;
    }

    try {
      setSubmitting(true);

      const payload: any = {
        visitType,
        category,
        businessPotential,
        notes,

        saleType,
        productSKU,
        packSize,
        quantity: Number(quantity),
      };

      if (saleType === "B2B") {
        payload.buyerType = buyerType;
        payload.buyerName = buyerName;
      }

      if (saleType === "B2C") {
        payload.farmerName = farmerName;
        payload.paymentMode = paymentMode;
      }

      console.log("START VISIT SUBMIT 👉", payload);

      Alert.alert("Success", "Visit & Sale captured!");
    } catch {
      Alert.alert("Error", "Submission failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <StatusBar backgroundColor="#1B5E20" barStyle="light-content" />

      {/* HEADER */}
      <SafeAreaView edges={["top"]} style={styles.headerSafe}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.headerText}>Start Visit</Text>

          <View style={{ width: 24 }} />
        </View>
      </SafeAreaView>

      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>

          {/* VISIT TYPE */}
          <Text style={styles.section}>Visit Type</Text>

          <View style={styles.row}>
            {["one_on_one", "group"].map((t) => (
              <TouchableOpacity
                key={t}
                style={[
                  styles.chip,
                  visitType === t && styles.chipActive,
                ]}
                onPress={() => setVisitType(t as any)}
              >
                <Text
                  style={[
                    styles.chipText,
                    visitType === t && styles.chipTextActive,
                  ]}
                >
                  {t.replace("_", " ")}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* CATEGORY */}
          <Text style={styles.section}>Category</Text>

          <View style={styles.row}>
            {["farmer", "seller", "influencer"].map((c) => (
              <TouchableOpacity
                key={c}
                style={[
                  styles.chip,
                  category === c && styles.chipActive,
                ]}
                onPress={() => setCategory(c as any)}
              >
                <Text
                  style={[
                    styles.chipText,
                    category === c && styles.chipTextActive,
                  ]}
                >
                  {c}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* INPUTS */}
          <TextInput
            style={styles.input}
            placeholder="Business Potential (kg)"
            value={businessPotential}
            onChangeText={setBusinessPotential}
          />

          <TextInput
            style={styles.input}
            placeholder="Notes"
            multiline
            value={notes}
            onChangeText={setNotes}
          />

          {/* SALES BUTTON */}
          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={() => setShowSales(true)}
          >
            <Text style={styles.secondaryText}>
              Sales & Order Capture
            </Text>
          </TouchableOpacity>

          {/* 🔥 SALES FORM RESTORED */}
          {showSales && (
            <>
              <Text style={styles.section}>Sale Type</Text>

              <View style={styles.row}>
                {["B2B", "B2C"].map((t) => (
                  <TouchableOpacity
                    key={t}
                    style={[
                      styles.chip,
                      saleType === t && styles.chipActive,
                    ]}
                    onPress={() => setSaleType(t as any)}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        saleType === t && styles.chipTextActive,
                      ]}
                    >
                      {t}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TextInput
                style={styles.input}
                placeholder="Product SKU"
                value={productSKU}
                onChangeText={setProductSKU}
              />

              <TextInput
                style={styles.input}
                placeholder="Pack Size"
                value={packSize}
                onChangeText={setPackSize}
              />

              <TextInput
                style={styles.input}
                placeholder="Quantity Sold"
                keyboardType="numeric"
                value={quantity}
                onChangeText={setQuantity}
              />

              {saleType === "B2B" && (
                <>
                  <TextInput
                    style={styles.input}
                    placeholder="Buyer Type"
                    value={buyerType}
                    onChangeText={setBuyerType}
                  />

                  <TextInput
                    style={styles.input}
                    placeholder="Buyer Name"
                    value={buyerName}
                    onChangeText={setBuyerName}
                  />
                </>
              )}

              {saleType === "B2C" && (
                <>
                  <TextInput
                    style={styles.input}
                    placeholder="Farmer Name"
                    value={farmerName}
                    onChangeText={setFarmerName}
                  />

                  <TextInput
                    style={styles.input}
                    placeholder="Payment Mode"
                    value={paymentMode}
                    onChangeText={setPaymentMode}
                  />
                </>
              )}
            </>
          )}

          {/* SUBMIT */}
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={submitVisit}
            disabled={submitting}
          >
            {submitting ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.primaryText}>
                Submit Visit
              </Text>
            )}
          </TouchableOpacity>

        </ScrollView>
      </SafeAreaView>
    </>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  headerSafe: {
    backgroundColor: "#1B5E20",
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

  safe: { flex: 1, backgroundColor: "#F4FBF7" },

  section: {
    marginLeft: 20,
    marginTop: 22,
    fontWeight: "700",
  },

  row: {
    flexDirection: "row",
    marginHorizontal: 20,
    marginTop: 10,
  },

  chip: {
    borderWidth: 1,
    borderColor: "#1B5E20",
    paddingVertical: 6,
    paddingHorizontal: 18,
    borderRadius: 20,
    marginRight: 10,
  },

  chipActive: { backgroundColor: "#1B5E20" },

  chipText: { color: "#1B5E20", fontWeight: "600" },

  chipTextActive: { color: "#fff" },

  input: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 10,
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

  primaryText: {
    color: "#fff",
    fontWeight: "700",
  },

  secondaryBtn: {
    backgroundColor: "#E8F5E9",
    margin: 20,
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  secondaryText: {
    color: "#1B5E20",
    fontWeight: "700",
  },
});
