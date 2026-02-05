import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  StatusBar,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Location from "expo-location";
import * as ImagePicker from "expo-image-picker";

/* 🔥 BACKEND */
const API_BASE_URL = "https://248d-103-97-104-149.ngrok-free.app";

export default function StartNewVisit() {
  const [loading, setLoading] = useState(false);

  const [visitType, setVisitType] = useState<"one_on_one" | "group">(
    "one_on_one"
  );
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Farmer");
  const [attendees, setAttendees] = useState("");
  const [potential, setPotential] = useState("");
  const [notes, setNotes] = useState("");

  const [location, setLocation] = useState<any>(null);
  const [photo, setPhoto] = useState<any>(null);

  /* ================= TOKEN ================= */

  const getToken = async () => {
    return await AsyncStorage.getItem("authToken");
  };

  /* ================= LOCATION ================= */

  const fetchLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Permission Required", "Location access is mandatory");
      return;
    }

    const loc = await Location.getCurrentPositionAsync({});
    setLocation({
      lat: loc.coords.latitude,
      lng: loc.coords.longitude,
    });
  };

  useEffect(() => {
    fetchLocation();
  }, []);

  /* ================= IMAGE ================= */

  const pickImage = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!res.canceled) {
      setPhoto(res.assets[0]);
    }
  };

  /* ================= SUBMIT ================= */

  const submitVisit = async () => {
    if (!name || !potential || !location) {
      Alert.alert("Error", "Fill all mandatory fields");
      return;
    }

    try {
      setLoading(true);

      const token = await getToken();

      const formData = new FormData();

      formData.append("type", visitType);
      formData.append("name", name);
      formData.append("category", category);
      formData.append("attendees", attendees);
      formData.append("businessPotential", potential);
      formData.append("notes", notes);
      formData.append("latitude", String(location.lat));
      formData.append("longitude", String(location.lng));

      if (photo) {
        formData.append("photo", {
            uri: photo.uri,
            type: photo.mimeType || "image/jpeg",
            name: photo.fileName || `visit_${Date.now()}.jpg`,
        } as any);

      }

      const res = await fetch(`${API_BASE_URL}/visits/create`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        Alert.alert("Error", data.message || "Failed to submit");
        return;
      }

      Alert.alert("Success", "Visit logged successfully");

      setName("");
      setNotes("");
      setPotential("");
      setAttendees("");
      setPhoto(null);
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
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.headerText}>Start New Visit</Text>
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
          {/* TYPE */}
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
                  {t === "one_on_one" ? "One-on-One" : "Group Meeting"}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* NAME */}
          <TextInput
            placeholder={
              visitType === "group"
                ? "Village / Group Name"
                : "Person Name"
            }
            value={name}
            onChangeText={setName}
            style={styles.input}
          />

          {/* CATEGORY */}
          <Text style={styles.section}>Category</Text>

          <View style={styles.row}>
            {["Farmer", "Seller", "Influencer"].map((c) => (
              <TouchableOpacity
                key={c}
                style={[
                  styles.chip,
                  category === c && styles.chipActive,
                ]}
                onPress={() => setCategory(c)}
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

          {visitType === "group" && (
            <TextInput
              placeholder="Number of Attendees"
              keyboardType="numeric"
              value={attendees}
              onChangeText={setAttendees}
              style={styles.input}
            />
          )}

          <TextInput
            placeholder="Business Potential (kg)"
            keyboardType="numeric"
            value={potential}
            onChangeText={setPotential}
            style={styles.input}
          />

          <TextInput
            placeholder="Notes"
            value={notes}
            onChangeText={setNotes}
            style={[styles.input, { height: 90 }]}
            multiline
          />

          {/* PHOTO */}
          <TouchableOpacity style={styles.photoBtn} onPress={pickImage}>
            <Ionicons name="camera-outline" size={22} color="#1B5E20" />
            <Text style={styles.photoText}>
              {photo ? "Photo Added" : "Add Photo"}
            </Text>
          </TouchableOpacity>

          {/* SUBMIT */}
          <TouchableOpacity
            style={styles.submitBtn}
            onPress={submitVisit}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.submitText}>Submit Visit</Text>
            )}
          </TouchableOpacity>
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

  section: {
    marginLeft: 20,
    marginTop: 20,
    fontWeight: "700",
  },

  row: {
    flexDirection: "row",
    marginHorizontal: 20,
    marginTop: 10,
  },

  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: "#E8F5E9",
    marginRight: 10,
  },

  chipActive: {
    backgroundColor: "#1B5E20",
  },

  chipText: {
    color: "#1B5E20",
    fontWeight: "600",
  },

  chipTextActive: {
    color: "#fff",
  },

  input: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 14,
    padding: 14,
    borderRadius: 14,
  },

  photoBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E8F5E9",
    margin: 20,
    padding: 14,
    borderRadius: 14,
  },

  photoText: {
    marginLeft: 10,
    fontWeight: "600",
    color: "#1B5E20",
  },

  submitBtn: {
    backgroundColor: "#1B5E20",
    margin: 20,
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
  },

  submitText: {
    color: "#fff",
    fontWeight: "700",
  },
});
