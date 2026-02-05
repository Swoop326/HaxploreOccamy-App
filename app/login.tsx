import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import CountryPicker, {
  CountryCode,
} from "react-native-country-picker-modal";
import { Ionicons } from "@expo/vector-icons";

/* 🔥 NGROK BASE URL */
const API_BASE_URL =
  "https://7a5e-103-97-104-149.ngrok-free.app";

export default function Login() {
  const router = useRouter();
  const { lang } = useLocalSearchParams();

  const [role, setRole] = useState<
    "admin" | "distributor" | ""
  >("");

  const [countryCode, setCountryCode] =
    useState<CountryCode>("IN");

  const [callingCode, setCallingCode] =
    useState("91");

  const [mobile, setMobile] = useState("");

  const [maxDigits, setMaxDigits] =
    useState(10);

  const [loading, setLoading] =
    useState(false);

  // ✅ Distributor Code state
  const [distributorCode, setDistributorCode] =
    useState("");

  // 🔥 SEND OTP
  const sendOtp = async () => {
    if (!mobile || !role) return;

    if (role === "distributor" && !distributorCode) {
      Alert.alert(
        "Missing Distributor Code",
        "Please enter Distributor Code"
      );
      return;
    }

    try {
      setLoading(true);

      const payload: any = {
        mobile,
        role,
      };

      if (role === "distributor") {
        payload.distributorCode =
          distributorCode.trim().toUpperCase();
      }

      const res = await fetch(
        `${API_BASE_URL}/auth/send-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        Alert.alert(
          "Error",
          data.message || "Failed to send OTP"
        );
        return;
      }

      // 👉 GO TO OTP SCREEN
      router.push({
        pathname: "/otp",
        params: {
          role,
          mobile,
          distributorCode:
            role === "distributor"
              ? distributorCode
              : "",
        },
      });
    } catch (err) {
      Alert.alert(
        "Network Error",
        "Server not reachable"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* 🔙 BACK */}
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => router.back()}
      >
        <Ionicons
          name="arrow-back"
          size={24}
          color="#2E7D32"
        />
      </TouchableOpacity>

      <Text style={styles.title}>
        Login via OTP
      </Text>

      <Text style={styles.subtitle}>
        Language:{" "}
        {lang === "hi" ? "हिंदी" : "English"}
      </Text>

      {/* ROLE */}
      <Text style={styles.label}>
        Select Role
      </Text>

      <View style={styles.roleRow}>
        <TouchableOpacity
          style={[
            styles.roleBtn,
            role === "admin" &&
              styles.roleActive,
          ]}
          onPress={() => setRole("admin")}
        >
          <Text
            style={[
              styles.roleText,
              role === "admin" &&
                styles.roleTextActive,
            ]}
          >
            Admin
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.roleBtn,
            role === "distributor" &&
              styles.roleActive,
          ]}
          onPress={() =>
            setRole("distributor")
          }
        >
          <Text
            style={[
              styles.roleText,
              role === "distributor" &&
                styles.roleTextActive,
            ]}
          >
            Distributor
          </Text>
        </TouchableOpacity>
      </View>

      {/* ✅ DISTRIBUTOR CODE */}
      {role === "distributor" && (
        <TextInput
          placeholder="Distributor Code"
          style={styles.input}
          value={distributorCode}
          onChangeText={setDistributorCode}
          autoCapitalize="characters"
          placeholderTextColor="#888"
        />
      )}

      {/* MOBILE */}
      <View style={styles.mobileRow}>
        <TouchableOpacity
          style={styles.countryBox}
        >
          <CountryPicker
            withFilter
            withFlag
            withCallingCode
            countryCode={countryCode}
            onSelect={(country) => {
              setCountryCode(
                country.cca2
              );

              setCallingCode(
                country.callingCode[0]
              );

              setMobile("");
            }}
          />

          <Text style={styles.code}>
            +{callingCode}
          </Text>
        </TouchableOpacity>

        <TextInput
          placeholder="Mobile Number"
          keyboardType="number-pad"
          style={styles.mobileInput}
          value={mobile}
          maxLength={maxDigits}
          onChangeText={(val) =>
            setMobile(
              val.replace(/[^0-9]/g, "")
            )
          }
        />
      </View>

      {/* SEND OTP */}
      <TouchableOpacity
        style={[
          styles.loginBtn,
          (!mobile || !role) && {
            opacity: 0.5,
          },
        ]}
        disabled={!mobile || !role || loading}
        onPress={sendOtp}
      >
        <Text style={styles.loginText}>
          {loading
            ? "Sending..."
            : "Send OTP"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4FBF6",
    padding: 24,
    justifyContent: "center",
  },

  backBtn: {
    position: "absolute",
    top: 50,
    left: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2E7D32",
    textAlign: "center",
  },

  subtitle: {
    textAlign: "center",
    color: "#555",
    marginBottom: 24,
  },

  label: {
    color: "#2E7D32",
    fontWeight: "600",
    marginBottom: 6,
  },

  roleRow: {
    flexDirection: "row",
    marginBottom: 12,
  },

  roleBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#CDE8D5",
    marginRight: 8,
    backgroundColor: "#fff",
  },

  roleActive: {
    backgroundColor: "#2E7D32",
  },

  roleText: {
    textAlign: "center",
    color: "#2E7D32",
    fontWeight: "600",
  },

  roleTextActive: {
    color: "#fff",
  },

  input: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#CDE8D5",
  },

  mobileRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#CDE8D5",
    marginBottom: 20,
    height: 56,
  },

  countryBox: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
  },

  code: {
    marginLeft: 6,
    fontWeight: "600",
    color: "#2E7D32",
  },

  mobileInput: {
    flex: 1,
    fontSize: 16,
    paddingLeft: 6,
  },

  loginBtn: {
    backgroundColor: "#2E7D32",
    padding: 16,
    borderRadius: 14,
  },

  loginText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "700",
  },
});
