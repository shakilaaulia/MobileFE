import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Platform,
  StatusBar,
} from "react-native";
import {
  Ionicons,
  FontAwesome5,
  MaterialCommunityIcons,
  FontAwesome6,
} from "@expo/vector-icons";
import { getHeaderTitle } from "@react-navigation/elements"; // <-- PENTING

export default function CustomHeader({
  navigation,
  route,
  options,
  back,
}: any) {
  // Logic pintar mengambil judul
  const title = getHeaderTitle(options, route.name);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerContainer}>
        {/* KIRI: Tombol Back (Jika ada) + Judul */}
        <View style={styles.leftSide}>
          {back && (
            <TouchableOpacity
              onPress={navigation.goBack}
              style={styles.backButton}
            >
              <Ionicons name="arrow-back" size={24} color="#333" />
            </TouchableOpacity>
          )}

          <Text style={[styles.headerTitle, { marginLeft: back ? 8 : 0 }]}>
            {title}
          </Text>
        </View>

        {/* KANAN: Ikon */}
        <View style={styles.rightSide}>
          <TouchableOpacity style={styles.iconBtn}>
            <FontAwesome6 name="ranking-star" size={22} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <MaterialCommunityIcons
              name="message-text-outline"
              size={22}
              color="#333"
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <FontAwesome5 name="user-circle" size={22} color="#333" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#fff",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  headerContainer: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  leftSide: { flexDirection: "row", alignItems: "center", flex: 1 },
  headerTitle: { fontSize: 18, fontWeight: "bold", color: "#333" },
  backButton: { padding: 4 },
  rightSide: { flexDirection: "row", alignItems: "center" },
  iconBtn: { padding: 6, marginLeft: 4 },
});
