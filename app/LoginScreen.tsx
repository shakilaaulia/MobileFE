import React, { useState, useEffect } from "react";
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
  StatusBar,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../contexts/AuthContext";

const LoginScreen: React.FC = () => {
  const router = useRouter();
  const { loginAsAdopter } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const loadRememberedEmail = async () => {
      try {
        const remembered = await AsyncStorage.getItem("rememberedAdopterEmail");
        if (remembered) {
          setEmail(remembered);
          setRememberMe(true);
        }
      } catch (error) {
        console.error("Error loading remembered email:", error);
      }
    };
    loadRememberedEmail();
  }, []);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleLogin = async () => {
    setErrorMessage("");

    if (!email || !password) {
      setErrorMessage("Harap isi email dan kata sandi");
      return;
    }

    setIsLoading(true);

    try {
      // Mock login logic
      if (email === "test@example.com" && password === "password") {
        const mockData = {
          user: {
            id_user: "1",
            email: email.trim(),
            role: "adopter",
          },
          token: "mock_jwt_token_" + Date.now(),
        };

        await loginAsAdopter(mockData.user, mockData.token);

        if (rememberMe) {
          await AsyncStorage.setItem("rememberedAdopterEmail", email.trim());
        } else {
          await AsyncStorage.removeItem("rememberedAdopterEmail");
        }

        router.replace("/(tabs)");
      } else {
        if (password === "password") {
          const mockData = {
            user: {
              id_user: "1",
              email: email.trim(),
              role: "adopter",
            },
            token: "mock_jwt_token_" + Date.now(),
          };

          await loginAsAdopter(mockData.user, mockData.token);
          router.replace("/(tabs)");
        } else {
          setErrorMessage(
            "Email atau password salah. Gunakan password 'password' untuk testing."
          );
        }
      }
    } catch (error: any) {
      console.error("Login error:", error);
      setErrorMessage(
        error.message || "Login gagal, periksa kembali data Anda"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.mainContainer}>
      {/* Status Bar gelap karena background kuning cerah */}
      <StatusBar barStyle="dark-content" backgroundColor="#FFD54F" />

      {/* Top Background Section (Warna Kuning + Pattern Paw) */}
      <View style={styles.topSection}>
        {/* --- DEKORASI PAW (PENGGANTI GAMBAR) --- */}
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
              top: 120,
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
              top: 100,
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
              bottom: -20,
              right: 10,
              transform: [{ rotate: "-15deg" }],
            }}
          />
          {/* Paw Bawah Kiri */}
          <Ionicons
            name="paw"
            size={60}
            color="rgba(0,0,0,0.08)"
            style={{
              position: "absolute",
              bottom: 10,
              left: 80,
              transform: [{ rotate: "10deg" }],
            }}
          />
        </View>

        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Halo!</Text>
          <Text style={styles.headerSubtitle}>Selamat datang kembali</Text>
        </View>
      </View>

      {/* Bottom White Card Section */}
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
            <Text style={styles.cardTitle}>Masuk</Text>

            {/* Error Message */}
            {errorMessage ? (
              <View style={styles.errorContainer}>
                <Ionicons name="warning" size={20} color="#e74c3c" />
                <Text style={styles.errorText}>{errorMessage}</Text>
              </View>
            ) : null}

            {/* Form */}
            <View style={styles.form}>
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
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>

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
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <TouchableOpacity
                  onPress={togglePasswordVisibility}
                  style={styles.eyeIcon}
                >
                  <Ionicons
                    name={showPassword ? "eye-off" : "eye"}
                    size={20}
                    color="#666"
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.optionsRow}>
                <TouchableOpacity
                  style={styles.checkboxGroup}
                  onPress={() => setRememberMe(!rememberMe)}
                >
                  <View
                    style={[
                      styles.checkbox,
                      rememberMe && styles.checkboxActive,
                    ]}
                  >
                    {rememberMe && (
                      <Ionicons name="checkmark" size={14} color="#fff" />
                    )}
                  </View>
                  <Text style={styles.checkboxLabel}>Ingat Saya</Text>
                </TouchableOpacity>

                <TouchableOpacity>
                  <Text style={styles.forgotPasswordText}>
                    Lupa Kata Sandi?
                  </Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={[
                  styles.loginButton,
                  isLoading && styles.loginButtonDisabled,
                ]}
                onPress={handleLogin}
                disabled={isLoading}
              >
                {isLoading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.loginButtonText}>Masuk</Text>
                )}
              </TouchableOpacity>
            </View>

            <View style={styles.footerLink}>
              <Text style={styles.registerText}>
                Belum punya akun?{" "}
                <Text
                  style={styles.registerLink}
                  onPress={() => router.push("/SignupScreen")}
                >
                  Daftar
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
    backgroundColor: "#FFD54F", // Warna dasar kuning jika ada sela
  },
  topSection: {
    height: "35%",
    backgroundColor: "#FFD54F", // KUNING (Sesuai request)
    justifyContent: "center",
    paddingHorizontal: 30,
    position: "relative",
    overflow: "hidden", // Agar paw yang di pinggir terpotong rapi
  },
  pawContainer: {
    ...StyleSheet.absoluteFillObject, // Mengisi seluruh area topSection
    zIndex: 0, // Di belakang teks
  },
  headerContent: {
    zIndex: 1, // Di depan paw pattern
  },
  headerTitle: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#333", // Teks gelap agar kontras dengan kuning
  },
  headerSubtitle: {
    fontSize: 18,
    color: "#555", // Teks gelap
    marginTop: 5,
  },
  bottomSection: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingHorizontal: 20,
    paddingTop: 40,
    marginTop: -30,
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
    textAlign: "left",
    paddingLeft: 10,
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
  optionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
    paddingHorizontal: 5,
  },
  checkboxGroup: {
    flexDirection: "row",
    alignItems: "center",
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
    backgroundColor: "transparent",
  },
  checkboxActive: {
    backgroundColor: "#007bff",
  },
  checkboxLabel: {
    fontSize: 14,
    color: "#666",
  },
  forgotPasswordText: {
    color: "#007bff",
    fontSize: 14,
    fontWeight: "bold",
  },
  loginButton: {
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
  loginButtonDisabled: {
    backgroundColor: "#ccc",
    shadowOpacity: 0,
  },
  loginButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  footerLink: {
    alignItems: "center",
    marginTop: 10,
  },
  registerText: {
    fontSize: 15,
    color: "#666",
  },
  registerLink: {
    color: "#007bff",
    fontWeight: "bold",
  },
});

export default LoginScreen;

// Metadata untuk Expo Router - Header tidak ditampilkan di halaman login
export const options = {
  headerShown: false,
};
