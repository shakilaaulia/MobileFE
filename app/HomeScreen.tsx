import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Dimensions,
  StatusBar,
  Alert,
  Modal,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const HomeScreen: React.FC = () => {
  const router = useRouter();

  // --- DATA USER ---
  const [userData] = useState({
    nama: "Leon",
    poinAdopsi: 150,
    poinLapor: 30,
    poinDonasi: 500,
  });

  // --- DATA KUCING ---
  const cats = [
    {
      id: 1,
      name: "Mochi",
      image: {
        uri: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      },
      gender: "Jantan",
      breed: "Domestik",
      health: "Sehat",
      age: "5 bln",
      shelter: "Rumah Kucing Bandung",
      distance: "2.1 km",
    },
    {
      id: 2,
      name: "Luna",
      image: {
        uri: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      },
      gender: "Betina",
      breed: "Anggora",
      health: "Butuh Perawatan",
      age: "1 thn",
      shelter: "Shelter Cimahi",
      distance: "5.4 km",
    },
    {
      id: 3,
      name: "Oyen",
      image: {
        uri: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      },
      gender: "Jantan",
      breed: "Orange Tabby",
      health: "Sehat",
      age: "8 bln",
      shelter: "Peduli Kucing",
      distance: "1.2 km",
    },
  ];

  // --- STATE PENCARIAN & FILTER ---
  const [searchQuery, setSearchQuery] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    gender: [] as string[],
    ras: [] as string[],
  });

  // --- LOGIKA FILTERING (Gabungan Search + Filter Modal) ---
  const filteredCats = useMemo(() => {
    return cats.filter((cat) => {
      // 1. Filter Text (Search Bar)
      const query = searchQuery.toLowerCase();
      const matchSearch =
        searchQuery === "" ||
        cat.name.toLowerCase().includes(query) ||
        cat.breed.toLowerCase().includes(query) ||
        cat.shelter.toLowerCase().includes(query);

      // 2. Filter Gender (dari Modal)
      const catGender = cat.gender; // "Jantan" / "Betina"
      const matchGender =
        selectedFilters.gender.length === 0 ||
        selectedFilters.gender.includes(catGender);

      // 3. Filter Ras (dari Modal)
      const catBreed = cat.breed.toLowerCase();
      const matchRas =
        selectedFilters.ras.length === 0 ||
        selectedFilters.ras.some((filter) =>
          catBreed.includes(filter.toLowerCase())
        );

      return matchSearch && matchGender && matchRas;
    });
  }, [searchQuery, selectedFilters, cats]);

  // --- ACTIONS ---
  const toggleFilter = () => setIsFilterOpen(!isFilterOpen);

  const clearFilters = () => {
    setSelectedFilters({ gender: [], ras: [] });
    setSearchQuery("");
  };

  const handleLogout = () => {
    Alert.alert(
      "Konfirmasi Logout",
      "Apakah Anda yakin ingin keluar dari aplikasi?",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Ya, Keluar",
          style: "destructive",
          onPress: () => router.replace("/LoginScreen"),
        },
      ]
    );
  };

  // --- KOMPONEN KECIL ---
  const PointCard = ({ title, value, icon, color, bg }: any) => (
    <View style={styles.pointCard}>
      <View style={[styles.pointIconContainer, { backgroundColor: bg }]}>
        <FontAwesome5 name={icon} size={18} color={color} />
      </View>
      <Text style={styles.pointValue}>{value}</Text>
      <Text style={styles.pointTitle}>{title}</Text>
    </View>
  );

  return (
    <View style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* 1. WELCOME BANNER */}
        <View style={styles.bannerContainer}>
          <View style={styles.pawDecorationContainer}>
            {/* ... (Dekorasi Paw sama seperti sebelumnya) ... */}
            <Ionicons
              name="paw"
              size={30}
              color="rgba(0,0,0,0.06)"
              style={{
                position: "absolute",
                top: 10,
                left: 10,
                transform: [{ rotate: "-20deg" }],
              }}
            />
            <Ionicons
              name="paw"
              size={40}
              color="rgba(0,0,0,0.06)"
              style={{
                position: "absolute",
                top: -10,
                left: "40%",
                transform: [{ rotate: "10deg" }],
              }}
            />
            <Ionicons
              name="paw"
              size={35}
              color="rgba(0,0,0,0.06)"
              style={{
                position: "absolute",
                top: 20,
                right: 60,
                transform: [{ rotate: "25deg" }],
              }}
            />
            <Ionicons
              name="paw"
              size={45}
              color="rgba(0,0,0,0.06)"
              style={{
                position: "absolute",
                bottom: -10,
                left: 30,
                transform: [{ rotate: "45deg" }],
              }}
            />
            <Ionicons
              name="paw"
              size={80}
              color="rgba(0,0,0,0.05)"
              style={{
                position: "absolute",
                bottom: -20,
                right: -10,
                transform: [{ rotate: "-15deg" }],
              }}
            />
          </View>

          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>Halo, {userData.nama} 👋</Text>
            <Text style={styles.bannerSubtitle}>
              Ingin mencari teman baru hari ini?
            </Text>
            <TouchableOpacity style={styles.bannerBtn}>
              <Text style={styles.bannerBtnText}>Cari Kucing</Text>
            </TouchableOpacity>
          </View>
          <Image
            source={require("../assets/images/cat-icon.png")}
            style={styles.bannerImage}
            resizeMode="contain"
          />
        </View>

        {/* 2. POINTS SUMMARY */}
        <View style={styles.pointsContainer}>
          <PointCard
            title="Adopsi"
            value={userData.poinAdopsi}
            icon="paw"
            color="#4CAF50"
            bg="#E8F5E9"
          />
          <PointCard
            title="Lapor"
            value={userData.poinLapor}
            icon="flag"
            color="#2196F3"
            bg="#E3F2FD"
          />
          <PointCard
            title="Donasi"
            value={userData.poinDonasi}
            icon="hand-holding-heart"
            color="#F44336"
            bg="#FFEBEE"
          />
        </View>

        {/* 3. SEARCH BAR */}
        <View style={styles.searchContainer}>
          <Ionicons
            name="search"
            size={20}
            color="#999"
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Cari nama, ras, atau shelter..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {/* Tombol Filter Membuka Modal */}
          <TouchableOpacity style={styles.filterBtn} onPress={toggleFilter}>
            <Ionicons name="options" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* 4. MARI ADOPSI LIST */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Mari Adopsi!</Text>
          <TouchableOpacity onPress={() => router.push("/adopsi")}>
            <Text style={styles.seeAllText}>Lihat Semua</Text>
          </TouchableOpacity>
        </View>

        {filteredCats.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="search-outline" size={40} color="#ccc" />
            <Text style={styles.emptyText}>Tidak ada kucing ditemukan.</Text>
          </View>
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.horizontalList}
          >
            {filteredCats.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={styles.catCard}
                activeOpacity={0.9}
              >
                <Image source={cat.image} style={styles.catImage} />
                <View style={styles.catInfo}>
                  <Text style={styles.catName}>{cat.name}</Text>

                  {/* Badge System (Gender, Breed, Health, Age) */}
                  <View style={styles.tagsContainer}>
                    <View
                      style={[
                        styles.tagBadge,
                        {
                          backgroundColor:
                            cat.gender === "Jantan" ? "#E3F2FD" : "#FCE4EC",
                        },
                      ]}
                    >
                      <Ionicons
                        name={cat.gender === "Jantan" ? "male" : "female"}
                        size={10}
                        color={cat.gender === "Jantan" ? "#2196F3" : "#E91E63"}
                      />
                      <Text
                        style={[
                          styles.tagText,
                          {
                            color:
                              cat.gender === "Jantan" ? "#2196F3" : "#E91E63",
                          },
                        ]}
                      >
                        {cat.gender}
                      </Text>
                    </View>
                    <View
                      style={[styles.tagBadge, { backgroundColor: "#FFF3E0" }]}
                    >
                      <FontAwesome5 name="paw" size={8} color="#FF9800" />
                      <Text style={[styles.tagText, { color: "#EF6C00" }]}>
                        {cat.breed}
                      </Text>
                    </View>
                    <View
                      style={[styles.tagBadge, { backgroundColor: "#E8F5E9" }]}
                    >
                      <FontAwesome5 name="heartbeat" size={8} color="#4CAF50" />
                      <Text style={[styles.tagText, { color: "#2E7D32" }]}>
                        {cat.health}
                      </Text>
                    </View>
                    <View
                      style={[styles.tagBadge, { backgroundColor: "#F3E5F5" }]}
                    >
                      <FontAwesome5
                        name="calendar-alt"
                        size={8}
                        color="#9C27B0"
                      />
                      <Text style={[styles.tagText, { color: "#7B1FA2" }]}>
                        {cat.age}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.separatorLine} />
                  <View style={styles.locationRow}>
                    <Ionicons name="location-sharp" size={12} color="#888" />
                    <Text style={styles.locationText} numberOfLines={1}>
                      {cat.shelter}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {/* 5. TOMBOL LOGOUT */}
        <View style={styles.logoutContainer}>
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={20} color="#FF5252" />
            <Text style={styles.logoutText}>Keluar Akun</Text>
          </TouchableOpacity>
          <Text style={styles.versionText}>Versi Aplikasi 1.0.0</Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* --- MODAL FILTER (SAMA SEPERTI ADOPSI SCREEN) --- */}
      <Modal visible={isFilterOpen} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filter Pencarian</Text>
              <TouchableOpacity onPress={() => setIsFilterOpen(false)}>
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            {/* Filter Gender */}
            <View style={styles.filterSection}>
              <Text style={styles.filterLabel}>Jenis Kelamin</Text>
              <View style={styles.chipWrapper}>
                {["Betina", "Jantan"].map((g) => (
                  <TouchableOpacity
                    key={g}
                    style={[
                      styles.chip,
                      selectedFilters.gender.includes(g) && styles.chipActive,
                    ]}
                    onPress={() => {
                      const newGender = selectedFilters.gender.includes(g)
                        ? selectedFilters.gender.filter((i) => i !== g)
                        : [...selectedFilters.gender, g];
                      setSelectedFilters({
                        ...selectedFilters,
                        gender: newGender,
                      });
                    }}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        selectedFilters.gender.includes(g) &&
                          styles.chipTextActive,
                      ]}
                    >
                      {g}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Filter Ras */}
            <View style={styles.filterSection}>
              <Text style={styles.filterLabel}>Ras</Text>
              <View style={styles.chipWrapper}>
                {/* Opsinya disesuaikan dengan data dummy yang ada */}
                {["Domestik", "Anggora", "Orange Tabby", "Persia"].map((r) => (
                  <TouchableOpacity
                    key={r}
                    style={[
                      styles.chip,
                      selectedFilters.ras.includes(r) && styles.chipActive,
                    ]}
                    onPress={() => {
                      const newRas = selectedFilters.ras.includes(r)
                        ? selectedFilters.ras.filter((i) => i !== r)
                        : [...selectedFilters.ras, r];
                      setSelectedFilters({ ...selectedFilters, ras: newRas });
                    }}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        selectedFilters.ras.includes(r) &&
                          styles.chipTextActive,
                      ]}
                    >
                      {r}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.modalFooter}>
              <TouchableOpacity style={styles.btnReset} onPress={clearFilters}>
                <Text style={styles.btnResetText}>Reset</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.btnApply}
                onPress={() => setIsFilterOpen(false)}
              >
                <Text style={styles.btnApplyText}>Terapkan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FAFAFA" },
  scrollContent: { paddingBottom: 20, paddingTop: 10 },

  // --- BANNER STYLES ---
  bannerContainer: {
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: "#FFD54F",
    borderRadius: 20,
    padding: 24,
    flexDirection: "row",
    height: 160,
    overflow: "hidden",
    alignItems: "center",
    shadowColor: "#F9A825",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  pawDecorationContainer: { ...StyleSheet.absoluteFillObject, zIndex: 0 },
  bannerContent: { flex: 1, paddingRight: 10, zIndex: 2 },
  bannerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#333",
    marginBottom: 4,
  },
  bannerSubtitle: {
    fontSize: 14,
    color: "#555",
    marginBottom: 15,
    lineHeight: 20,
  },
  bannerBtn: {
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignSelf: "flex-start",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  bannerBtnText: { color: "#F9A825", fontWeight: "bold", fontSize: 14 },
  bannerImage: {
    width: 200,
    height: 200,
    position: "absolute",
    right: -25,
    bottom: -90,
    zIndex: 2,
  },

  // --- POINTS ---
  pointsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: 25,
  },
  pointCard: {
    backgroundColor: "#fff",
    width: (width - 55) / 3,
    borderRadius: 16,
    paddingVertical: 15,
    paddingHorizontal: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  pointIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  pointValue: { fontSize: 18, fontWeight: "bold", color: "#333" },
  pointTitle: { fontSize: 12, color: "#999", marginTop: 2 },

  // --- SEARCH ---
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    marginTop: 25,
    marginBottom: 10,
    gap: 10,
  },
  searchIcon: { position: "absolute", left: 15, zIndex: 1 },
  searchInput: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingVertical: 12,
    paddingLeft: 45,
    paddingRight: 15,
    fontSize: 14,
    color: "#333",
    borderWidth: 1,
    borderColor: "#eee",
  },
  filterBtn: {
    backgroundColor: "#007bff",
    padding: 12,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  // --- SECTIONS ---
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 15,
  },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#333" },
  seeAllText: { fontSize: 13, color: "#007bff", fontWeight: "600" },

  // --- LIST & CARDS ---
  horizontalList: { paddingHorizontal: 20 },
  catCard: {
    backgroundColor: "#fff",
    width: 200,
    marginRight: 15,
    borderRadius: 16,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 10,
  },
  catImage: {
    width: "100%",
    height: 130,
    borderRadius: 12,
    marginBottom: 10,
    backgroundColor: "#f0f0f0",
  },
  catInfo: { paddingHorizontal: 2 },
  catName: { fontSize: 16, fontWeight: "bold", color: "#333", marginBottom: 8 },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: 10,
  },
  tagBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  tagText: { fontSize: 10, fontWeight: "600" },
  separatorLine: { height: 1, backgroundColor: "#f0f0f0", marginBottom: 8 },
  locationRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  locationText: { fontSize: 11, color: "#888", flex: 1 },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 30,
    opacity: 0.7,
  },
  emptyText: { marginTop: 10, color: "#888", fontSize: 14 },

  // --- LOGOUT ---
  logoutContainer: {
    marginTop: 40,
    paddingHorizontal: 20,
    alignItems: "center",
    gap: 15,
  },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFEBEE",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    width: "100%",
    borderWidth: 1,
    borderColor: "#FFCDD2",
  },
  logoutText: {
    color: "#FF5252",
    fontWeight: "bold",
    fontSize: 16,
    marginLeft: 8,
  },
  versionText: { color: "#CCC", fontSize: 12 },

  // --- MODAL STYLES (ADDED) ---
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 20,
    minHeight: "45%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  modalTitle: { fontSize: 18, fontWeight: "bold" },
  filterSection: { marginBottom: 20 },
  filterLabel: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
    color: "#333",
  },
  chipWrapper: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#F5F5F5",
    borderWidth: 1,
    borderColor: "#EEE",
  },
  chipActive: { backgroundColor: "#E3F2FD", borderColor: "#2196F3" },
  chipText: { color: "#666" },
  chipTextActive: { color: "#2196F3", fontWeight: "bold" },
  modalFooter: { flexDirection: "row", marginTop: 20, gap: 10 },
  btnReset: {
    flex: 1,
    padding: 15,
    alignItems: "center",
    borderRadius: 12,
    backgroundColor: "#f5f5f5",
  },
  btnResetText: { color: "#666", fontWeight: "bold" },
  btnApply: {
    flex: 1,
    padding: 15,
    alignItems: "center",
    borderRadius: 12,
    backgroundColor: "#007bff",
  },
  btnApplyText: { color: "#fff", fontWeight: "bold" },
});

export default HomeScreen;
