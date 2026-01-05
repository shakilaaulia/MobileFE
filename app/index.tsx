import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  StatusBar,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../contexts/AuthContext";

export default function Index() {
  const router = useRouter();
  const { isAuthenticated, syncFromStorage } = useAuth();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const initApp = async () => {
      try {
        // Kita gunakan Promise.all agar aplikasi menunggu DUA hal secara bersamaan:
        // 1. Proses sinkronisasi login (syncFromStorage)
        // 2. Timer minimal 3 detik (agar splash screen sempat terlihat user)
        await Promise.all([
          syncFromStorage(),
          new Promise((resolve) => setTimeout(resolve, 3000)), // Delay 3 detik
        ]);
      } catch (e) {
        console.warn(e);
      } finally {
        // Setelah keduanya selesai, set ready
        setIsReady(true);
      }
    };

    initApp();
  }, []);

  // Effect kedua untuk navigasi setelah status siap
  useEffect(() => {
    if (isReady) {
      if (isAuthenticated) {
        router.replace("/(tabs)"); // Masuk ke dashboard jika sudah login
      } else {
        router.replace("/LoginScreen"); // Ke login jika belum
      }
    }
  }, [isReady, isAuthenticated, router]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#E6F4FE" />

      {/* --- BACKGROUND DECORATION (PAW) --- */}
      <View style={styles.pawContainer}>
        <Ionicons
          name="paw"
          size={100}
          color="rgba(33, 150, 243, 0.1)"
          style={{
            position: "absolute",
            top: -20,
            left: -20,
            transform: [{ rotate: "-20deg" }],
          }}
        />
        <Ionicons
          name="paw"
          size={140}
          color="rgba(33, 150, 243, 0.1)"
          style={{
            position: "absolute",
            top: 100,
            right: -40,
            transform: [{ rotate: "25deg" }],
          }}
        />
        <Ionicons
          name="paw"
          size={80}
          color="rgba(33, 150, 243, 0.1)"
          style={{
            position: "absolute",
            bottom: 150,
            left: -30,
            transform: [{ rotate: "15deg" }],
          }}
        />
        <Ionicons
          name="paw"
          size={120}
          color="rgba(33, 150, 243, 0.1)"
          style={{
            position: "absolute",
            bottom: -30,
            right: -20,
            transform: [{ rotate: "-10deg" }],
          }}
        />
      </View>

      {/* --- KONTEN UTAMA (LOGO & TEKS) --- */}
      <View style={styles.content}>
        <View style={styles.logoCircle}>
          {/* Pastikan file ini ada di folder assets/images/ */}
          <Image
            source={require("../assets/images/cat-icon.png")}
            style={{ width: 80, height: 80 }}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.title}>AdoptMeow</Text>
        <Text style={styles.subtitle}>Temukan teman bulu impianmu</Text>
      </View>

      {/* --- LOADING INDICATOR & FOOTER --- */}
      <View style={styles.footer}>
        <ActivityIndicator
          size="small"
          color="#2196F3"
          style={{ marginBottom: 10 }}
        />
        <Text style={styles.versionText}>Versi 1.0.0</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E6F4FE", // Background Biru Muda
    alignItems: "center",
    justifyContent: "center",
  },
  pawContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  content: {
    alignItems: "center",
    zIndex: 1,
    marginBottom: 50, // Sedikit ke atas agar seimbang
  },
  logoCircle: {
    width: 120,
    height: 120,
    backgroundColor: "#FFFFFF",
    borderRadius: 60,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    // Shadow effect
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#333",
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 5,
  },
  footer: {
    position: "absolute",
    bottom: 40,
    alignItems: "center",
  },
  versionText: {
    color: "#999",
    fontSize: 12,
  },
});
