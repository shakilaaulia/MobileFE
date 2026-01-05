import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList,
  Image,
  StyleSheet,
  Modal,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { useRouter } from "expo-router";
import {
  Ionicons,
  FontAwesome5,
  MaterialCommunityIcons,
} from "@expo/vector-icons";

// --- TIPE DATA ---
interface Cat {
  id: number;
  nama: string;
  gender: string;
  ras: string;
  kondisi?: string;
  umurTeks: string;
  deskripsi: string;
  gambar?: string;
  shelter: {
    nama: string;
    lokasi: string;
  };
}

// --- MOCK DATA ---
const mockCatsData: Cat[] = [
  {
    id: 1,
    nama: "Whiskers",
    gender: "Jantan",
    ras: "Persia",
    kondisi: "Sehat",
    umurTeks: "2 thn",
    deskripsi: "Sangat manja dan suka dielus.",
    gambar: "https://placedog.net/500/500?id=1",
    shelter: { nama: "Rumah Kucing", lokasi: "Jakarta Selatan" },
  },
  {
    id: 2,
    nama: "Luna",
    gender: "Betina",
    ras: "Anggora",
    kondisi: "Perawatan",
    umurTeks: "1 thn",
    deskripsi: "Sedikit pemalu tapi setia.",
    gambar: "https://placedog.net/500/500?id=2",
    shelter: { nama: "Shelter Bandung", lokasi: "Bandung Kota" },
  },
  {
    id: 3,
    nama: "Tiger",
    gender: "Jantan",
    ras: "Kampung",
    kondisi: "Sehat",
    umurTeks: "3 thn",
    deskripsi: "Mandiri dan suka tidur di sofa.",
    gambar: "https://placedog.net/500/500?id=3",
    shelter: { nama: "Peduli Satwa", lokasi: "Surabaya" },
  },
  {
    id: 4,
    nama: "Bella",
    gender: "Betina",
    ras: "Domestik",
    kondisi: "Sehat",
    umurTeks: "1.5 thn",
    deskripsi: "Aktif bermain tali dan lincah.",
    gambar: "https://placedog.net/500/500?id=4",
    shelter: { nama: "Rumah Kucing", lokasi: "Jakarta Pusat" },
  },
  {
    id: 5,
    nama: "Mochi",
    gender: "Jantan",
    ras: "Munchkin",
    kondisi: "Sehat",
    umurTeks: "5 bln",
    deskripsi: "Kaki pendek yang sangat lucu.",
    gambar: "https://placedog.net/500/500?id=5",
    shelter: { nama: "Meow Shelter", lokasi: "Yogyakarta" },
  },
  {
    id: 6,
    nama: "Oyen",
    gender: "Jantan",
    ras: "Tabby",
    kondisi: "Sehat",
    umurTeks: "8 bln",
    deskripsi: "Penuh energi dan makan lahap.",
    gambar: "https://placedog.net/500/500?id=6",
    shelter: { nama: "Shelter Bandung", lokasi: "Cimahi" },
  },
];

const AdopsiScreen: React.FC = () => {
  const router = useRouter();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilters, setSelectedFilters] = useState({
    gender: [] as string[],
    ras: [] as string[],
  });

  // --- LOGIKA FILTER ---
  const filteredCats = useMemo(() => {
    return mockCatsData.filter((cat) => {
      const catGender = cat.gender ? cat.gender.toLowerCase() : "jantan";
      const matchGender =
        selectedFilters.gender.length === 0 ||
        selectedFilters.gender.some(
          (filter) => filter.toLowerCase() === catGender
        );

      const catRas = cat.ras ? cat.ras.toLowerCase() : "";
      const matchRas =
        selectedFilters.ras.length === 0 ||
        selectedFilters.ras.some((filter) =>
          catRas.includes(filter.toLowerCase())
        );

      const matchSearch =
        searchQuery === "" ||
        cat.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cat.ras.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cat.shelter.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cat.shelter.lokasi.toLowerCase().includes(searchQuery.toLowerCase());

      return matchGender && matchRas && matchSearch;
    });
  }, [selectedFilters, searchQuery]);

  const toggleFilter = () => setIsFilterOpen(!isFilterOpen);
  const clearFilters = () => {
    setSelectedFilters({ gender: [], ras: [] });
    setSearchQuery("");
  };

  const handleNavigateToDetail = (item: Cat) => {
    router.push("/adopsi/1" as any);
  };

  // --- RENDER CARD ---
  const renderCatCard = ({ item }: { item: Cat }) => {
    const isMale = item.gender.toLowerCase() === "jantan";

    return (
      <TouchableOpacity
        style={styles.catCard}
        activeOpacity={0.9}
        onPress={() => handleNavigateToDetail(item)}
      >
        <Image source={{ uri: item.gambar }} style={styles.catImage} />

        <View style={styles.catInfo}>
          {/* Header: Nama Only (Gender dipindah ke badge) */}
          <View style={styles.nameRow}>
            <Text style={styles.catName} numberOfLines={1}>
              {item.nama}
            </Text>
          </View>

          {/* --- TAGS / BADGES (Gender disatukan disini) --- */}
          <View style={styles.tagsContainer}>
            {/* 1. Badge Gender */}
            <View
              style={[
                styles.tagBadge,
                { backgroundColor: isMale ? "#E3F2FD" : "#FCE4EC" },
              ]}
            >
              <MaterialCommunityIcons
                name={isMale ? "gender-male" : "gender-female"}
                size={10}
                color={isMale ? "#2196F3" : "#E91E63"}
                style={styles.badgeIcon}
              />
              <Text
                style={[
                  styles.tagText,
                  { color: isMale ? "#2196F3" : "#E91E63" },
                ]}
              >
                {item.gender}
              </Text>
            </View>

            {/* 2. Badge Ras */}
            <View style={[styles.tagBadge, { backgroundColor: "#FFF3E0" }]}>
              <MaterialCommunityIcons
                name="paw"
                size={10}
                color="#EF6C00"
                style={styles.badgeIcon}
              />
              <Text style={[styles.tagText, { color: "#EF6C00" }]}>
                {item.ras}
              </Text>
            </View>

            {/* 3. Badge Kondisi */}
            <View style={[styles.tagBadge, { backgroundColor: "#E8F5E9" }]}>
              <MaterialCommunityIcons
                name="heart-pulse"
                size={10}
                color="#2E7D32"
                style={styles.badgeIcon}
              />
              <Text style={[styles.tagText, { color: "#2E7D32" }]}>
                {item.kondisi}
              </Text>
            </View>

            {/* 4. Badge Umur */}
            <View style={[styles.tagBadge, { backgroundColor: "#F3E5F5" }]}>
              <MaterialCommunityIcons
                name="calendar-clock"
                size={10}
                color="#7B1FA2"
                style={styles.badgeIcon}
              />
              <Text style={[styles.tagText, { color: "#7B1FA2" }]}>
                {item.umurTeks}
              </Text>
            </View>
          </View>

          {/* Shelter Info */}
          <View style={styles.shelterContainer}>
            <View style={styles.shelterRow}>
              <FontAwesome5
                name="home"
                size={9}
                color="#FF9800"
                style={styles.shelterIcon}
              />
              <Text style={styles.shelterNameText} numberOfLines={1}>
                {item.shelter.nama}
              </Text>
            </View>
            <View style={styles.shelterRow}>
              <Ionicons
                name="location-sharp"
                size={10}
                color="#EF5350"
                style={styles.shelterIcon}
              />
              <Text style={styles.shelterLocationText} numberOfLines={1}>
                {item.shelter.lokasi}
              </Text>
            </View>
          </View>

          {/* Deskripsi */}
          <Text style={styles.descriptionText} numberOfLines={2}>
            {item.deskripsi}
          </Text>

          <View style={styles.separatorLine} />

          {/* Tombol Detail */}
          <TouchableOpacity
            style={styles.detailButton}
            onPress={() => handleNavigateToDetail(item)}
          >
            <Text style={styles.detailButtonText}>Adopsi</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons
          name="search"
          size={20}
          color="#999"
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Cari kucing impianmu..."
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <TouchableOpacity style={styles.filterBtn} onPress={toggleFilter}>
          <Ionicons name="options" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Grid List */}
      <FlatList
        data={filteredCats}
        renderItem={renderCatCard}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Tidak ada kucing ditemukan 😿</Text>
          </View>
        }
      />

      {/* --- MODAL FILTER (Sama seperti sebelumnya) --- */}
      <Modal visible={isFilterOpen} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filter Pencarian</Text>
              <TouchableOpacity onPress={() => setIsFilterOpen(false)}>
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>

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

            <View style={styles.filterSection}>
              <Text style={styles.filterLabel}>Ras</Text>
              <View style={styles.chipWrapper}>
                {["Persia", "Anggora", "Kampung", "Domestik", "Munchkin"].map(
                  (r) => (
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
                  )
                )}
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
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },
  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 5,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#333",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#888",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    marginTop: 15,
    marginBottom: 15,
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
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  columnWrapper: {
    justifyContent: "space-between",
  },

  // --- CARD STYLES ---
  catCard: {
    backgroundColor: "#fff",
    width: "48%",
    borderRadius: 16,
    padding: 10,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  catImage: {
    width: "100%",
    height: 120,
    borderRadius: 12,
    marginBottom: 10,
    backgroundColor: "#f0f0f0",
    resizeMode: "cover",
  },
  catInfo: { paddingHorizontal: 2 },
  nameRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  catName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    flex: 1,
    marginRight: 5,
  },
  // (Style miniGenderBadge dihapus karena sudah tidak dipakai)

  // --- BADGE STYLES ---
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 5,
    marginBottom: 10,
  },
  tagBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeIcon: {
    marginRight: 3,
  },
  tagText: {
    fontSize: 9,
    fontWeight: "700",
  },

  // --- SHELTER INFO ---
  shelterContainer: {
    marginBottom: 8,
    backgroundColor: "#FAFAFA",
    borderRadius: 8,
    padding: 6,
    gap: 4,
  },
  shelterRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  shelterIcon: {
    width: 14,
    textAlign: "center",
    marginRight: 4,
  },
  shelterNameText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#555",
    flex: 1,
  },
  shelterLocationText: {
    fontSize: 10,
    color: "#888",
    flex: 1,
  },

  // --- DESCRIPTION & BUTTON ---
  descriptionText: {
    fontSize: 11,
    color: "#666",
    lineHeight: 16,
    marginBottom: 8,
    height: 32,
  },
  separatorLine: {
    height: 1,
    backgroundColor: "#F0F0F0",
    marginVertical: 8,
  },
  detailButton: {
    backgroundColor: "#E3F2FD",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 2,
  },
  detailButtonText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#007bff",
  },

  // --- MODAL & EMPTY ---
  emptyContainer: { alignItems: "center", marginTop: 50 },
  emptyText: { color: "#999", fontSize: 16 },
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

export default AdopsiScreen;
