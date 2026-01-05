import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  StatusBar,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../contexts/AuthContext";

const SignupScreen: React.FC = () => {
  const router = useRouter();
  const { loginAsAdopter } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    name: "",
    password: "",
    confirmPassword: "",
    rememberMe: false,
  });

  const [showPassword1, setShowPassword1] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const togglePassword1 = () => setShowPassword1(!showPassword1);
  const togglePassword2 = () => setShowPassword2(!showPassword2);

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleRegister = async () => {
    setErrorMessage("");

    // Validasi input
    if (
      !formData.email ||
      !formData.phone ||
      !formData.name ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setErrorMessage("Harap lengkapi semua field");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setErrorMessage("Kata sandi dan konfirmasi kata sandi tidak cocok");
      return;
    }

    // Validasi sederhana
    if (formData.password.length < 6) {
      setErrorMessage("Kata sandi minimal 6 karakter");
      return;
    }

    setIsLoading(true);

    try {
      // Mock register logic
      const mockData = {
        user: {
          id_user: "1",
          email: formData.email.trim(),
          username: formData.name.trim(),
          role: "adopter",
        },
        token: "mock_jwt_token_" + Date.now(),
      };

      await loginAsAdopter(mockData.user, mockData.token);

      if (formData.rememberMe) {
        await AsyncStorage.setItem(
          "rememberedAdopterEmail",
          formData.email.trim()
        );
      }

      Alert.alert("Berhasil!", "Registrasi berhasil!", [
        { text: "OK", onPress: () => router.replace("/(tabs)") },
      ]);
    } catch (error: any) {
      console.error("Register error:", error);
      setErrorMessage(
        error.message || "Registrasi gagal, periksa kembali data Anda"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.mainContainer}>
      {/* Status Bar Dark Content untuk background Kuning */}
      <StatusBar barStyle="dark-content" backgroundColor="#FFD54F" />

      {/* Header Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        {/* Icon warna gelap agar kontras dengan kuning */}
        <Ionicons name="arrow-back" size={24} color="#333" />
        <Text style={styles.backText}>Kembali</Text>
      </TouchableOpacity>

      {/* Top Section */}
      <View style={styles.topSection}>
        {/* --- DEKORASI PAW (SAMA DENGAN LOGIN) --- */}
        <View style={styles.pawContainer}>
          {/* Paw Kiri Atas */}
          <Ionicons
            name="paw"
            size={40}
            color="rgba(0,0,0,0.1)"
            style={{
              position: "absolute",
              top: 40,
              left: 20,
              transform: [{ rotate: "-20deg" }],
            }}
          />
          {/* Paw Kanan Atas */}
          <Ionicons
            name="paw"
            size={50}
            color="rgba(0,0,0,0.1)"
            style={{
              position: "absolute",
              top: 20,
              right: -10,
              transform: [{ rotate: "25deg" }],
            }}
          />
          {/* Paw Tengah Kiri */}
          <Ionicons
            name="paw"
            size={35}
            color="rgba(0,0,0,0.1)"
            style={{
              position: "absolute",
              top: 90,
              left: -10,
              transform: [{ rotate: "45deg" }],
            }}
          />
          {/* Paw Tengah Kanan */}
          <Ionicons
            name="paw"
            size={45}
            color="rgba(0,0,0,0.1)"
            style={{
              position: "absolute",
              top: 80,
              right: 60,
              transform: [{ rotate: "-10deg" }],
            }}
          />
          {/* Paw Bawah Besar */}
          <Ionicons
            name="paw"
            size={80}
            color="rgba(0,0,0,0.08)"
            style={{
              position: "absolute",
              bottom: -10,
              right: 10,
              transform: [{ rotate: "-15deg" }],
            }}
          />
        </View>

        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Bergabung</Text>
          <Text style={styles.headerSubtitle}>Buat akun baru Anda</Text>
        </View>
      </View>

      {/* Bottom Section */}
      <View style={styles.bottomSection}>
        {/* Cat Icon Decoration */}
        <View style={styles.catDecoration}>
          <Image
            source={require("../assets/images/cat-icon.png")}
            style={styles.catImage}
            resizeMode="contain"
          />
        </View>

        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.cardTitle}>Daftar</Text>

            {/* Error Message */}
            {errorMessage ? (
              <View style={styles.errorContainer}>
                <Ionicons name="warning" size={20} color="#e74c3c" />
                <Text style={styles.errorText}>{errorMessage}</Text>
              </View>
            ) : null}

            <View style={styles.form}>
              {/* Name */}
              <View style={styles.inputGroup}>
                <Ionicons
                  name="person"
                  size={20}
                  color="#666"
                  style={styles.icon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Nama Lengkap"
                  value={formData.name}
                  onChangeText={(value) => handleInputChange("name", value)}
                  autoCapitalize="words"
                />
              </View>

              {/* Email */}
              <View style={styles.inputGroup}>
                <Ionicons
                  name="mail"
                  size={20}
                  color="#666"
                  style={styles.icon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Email"
                  value={formData.email}
                  onChangeText={(value) => handleInputChange("email", value)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              {/* Phone */}
              <View style={styles.inputGroup}>
                <Ionicons
                  name="call"
                  size={20}
                  color="#666"
                  style={styles.icon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="No Telepon"
                  value={formData.phone}
                  onChangeText={(value) => handleInputChange("phone", value)}
                  keyboardType="phone-pad"
                />
              </View>

              {/* Password */}
              <View style={styles.inputGroup}>
                <Ionicons
                  name="lock-closed"
                  size={20}
                  color="#666"
                  style={styles.icon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Kata Sandi"
                  value={formData.password}
                  onChangeText={(value) => handleInputChange("password", value)}
                  secureTextEntry={!showPassword1}
                />
                <TouchableOpacity
                  onPress={togglePassword1}
                  style={styles.eyeIcon}
                >
                  <Ionicons
                    name={showPassword1 ? "eye-off" : "eye"}
                    size={20}
                    color="#666"
                  />
                </TouchableOpacity>
              </View>

              {/* Confirm Password */}
              <View style={styles.inputGroup}>
                <Ionicons
                  name="lock-closed"
                  size={20}
                  color="#666"
                  style={styles.icon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Konfirmasi Kata Sandi"
                  value={formData.confirmPassword}
                  onChangeText={(value) =>
                    handleInputChange("confirmPassword", value)
                  }
                  secureTextEntry={!showPassword2}
                />
                <TouchableOpacity
                  onPress={togglePassword2}
                  style={styles.eyeIcon}
                >
                  <Ionicons
                    name={showPassword2 ? "eye-off" : "eye"}
                    size={20}
                    color="#666"
                  />
                </TouchableOpacity>
              </View>

              {/* Remember Me */}
              <TouchableOpacity
                style={styles.checkboxGroup}
                onPress={() =>
                  handleInputChange("rememberMe", !formData.rememberMe)
                }
              >
                <View
                  style={[
                    styles.checkbox,
                    formData.rememberMe && styles.checkboxActive,
                  ]}
                >
                  {formData.rememberMe && (
                    <Ionicons name="checkmark" size={14} color="#fff" />
                  )}
                </View>
                <Text style={styles.checkboxLabel}>Ingat saya</Text>
              </TouchableOpacity>

              {/* Register Button - KOTAK */}
              <TouchableOpacity
                style={[
                  styles.registerButton,
                  isLoading && styles.registerButtonDisabled,
                ]}
                onPress={handleRegister}
                disabled={isLoading}
              >
                {isLoading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.registerButtonText}>Daftar</Text>
                )}
              </TouchableOpacity>
            </View>

            <View style={styles.footerLink}>
              <Text style={styles.loginText}>
                Sudah punya akun?{" "}
                <Text
                  style={styles.loginLink}
                  onPress={() => router.push("/LoginScreen")}
                >
                  Masuk
                </Text>
              </Text>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: "#FFD54F", // BACKGROUND KUNING
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  backText: {
    color: "#333", // Teks gelap
    marginLeft: 5,
    fontWeight: "600",
  },
  topSection: {
    height: "25%",
    backgroundColor: "#FFD54F", // BACKGROUND KUNING
    justifyContent: "center",
    paddingHorizontal: 30,
    paddingTop: 20,
    position: "relative",
    overflow: "hidden",
  },
  pawContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  headerContent: {
    marginTop: 20,
    zIndex: 1,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#333", // Teks gelap
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#555", // Teks abu gelap
    marginTop: 5,
  },
  bottomSection: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  catDecoration: {
    position: "absolute",
    top: -45,
    right: 40,
    padding: 10, // Padding agar gambar tidak mentok pinggir
    zIndex: 10,
    elevation: 5, // Agar gambar bulat sempurna jika kotak
    justifyContent: "center",
    alignItems: "center",
    width: 100, // Tentukan ukuran container lingkaran
    height: 100,
  },
  catImage: {
    width: 220, // Sesuaikan ukuran gambar di dalam lingkaran
    height: 220,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  cardTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 25,
    paddingLeft: 10,
    textAlign: "left",
  },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffeaea",
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
  },
  errorText: {
    color: "#e74c3c",
    marginLeft: 8,
    flex: 1,
  },
  form: {
    marginBottom: 20,
  },
  inputGroup: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    borderRadius: 30,
    marginBottom: 16,
    paddingHorizontal: 20,
    height: 55,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#333",
  },
  eyeIcon: {
    padding: 4,
  },
  checkboxGroup: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
    marginLeft: 5,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: "#007bff",
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  checkboxActive: {
    backgroundColor: "#007bff",
  },
  checkboxLabel: {
    fontSize: 14,
    color: "#666",
  },
  registerButton: {
    backgroundColor: "#007bff",
    height: 55,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#007bff",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  registerButtonDisabled: {
    backgroundColor: "#ccc",
    shadowOpacity: 0,
  },
  registerButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  footerLink: {
    alignItems: "center",
    marginTop: 10,
  },
  loginText: {
    fontSize: 15,
    color: "#666",
  },
  loginLink: {
    color: "#007bff",
    fontWeight: "bold",
  },
});

export default SignupScreen;

// Metadata untuk Expo Router - Header tidak ditampilkan di halaman signup
export const options = {
  headerShown: false,
};
