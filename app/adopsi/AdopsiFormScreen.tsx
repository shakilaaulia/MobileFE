import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Modal,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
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

const AdopsiFormScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const params = route.params as { catId: number } | undefined;
  const catId = params?.catId || 1;

  const [currentStep, setCurrentStep] = useState<
    "informasi" | "verifikasi" | "adopsi"
  >("informasi");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [currentCat, setCurrentCat] = useState<Cat | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    pernahRawat: null as string | null,
    cukupUang: null as string | null,
    adaWaktu: null as string | null,
    alasan: "",
  });

  const [statusVerifikasi, setStatusVerifikasi] = useState<string | null>(null);

  // --- LOAD DATA MOCK ---
  const loadCatData = useCallback(async () => {
    try {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const mockCat: Cat = {
        id: catId,
        nama: "Mochi",
        gender: "Jantan",
        ras: "Domestik Short Hair",
        kondisi: "Sehat & Vaksin",
        umurTeks: "5 bulan",
        // Deskripsi dibuat lebih panjang untuk simulasi real
        deskripsi:
          "Mochi adalah kucing yang sangat aktif, manja, dan suka bermain bola. Dia ditemukan di jalanan saat masih bayi dan kini sudah sehat sepenuhnya. Mochi sudah divaksin lengkap tahap pertama dan obat cacing rutin. Dia butuh adopter yang sabar karena energinya cukup tinggi di pagi hari.",
        gambar:
          "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        shelter: {
          nama: "Rumah Kucing Bandung",
          lokasi: "Bandung Wetan",
        },
      };

      setCurrentCat(mockCat);
    } catch {
      Alert.alert("Error", "Gagal memuat data kucing");
    } finally {
      setIsLoading(false);
    }
  }, [catId]);

  useEffect(() => {
    loadCatData();
  }, [loadCatData]);

  // --- ACTIONS ---
  const submitForm = async () => {
    if (
      !formData.pernahRawat ||
      !formData.cukupUang ||
      !formData.adaWaktu ||
      !formData.alasan.trim()
    ) {
      Alert.alert(
        "Mohon Lengkapi",
        "Harap isi semua pertanyaan sebelum mengajukan adopsi."
      );
      return;
    }
    try {
      setIsSubmitting(true);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setCurrentStep("verifikasi");
      setStatusVerifikasi("Meninjau Formulir");
      setTimeout(() => {
        setStatusVerifikasi("Disetujui");
      }, 4000);
    } catch {
      Alert.alert("Gagal", "Terjadi kesalahan saat mengirim formulir.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- COMPONENTS RENDERERS ---
  const renderStepper = () => {
    const steps = ["informasi", "verifikasi", "adopsi"];
    const labels = ["Formulir", "Verifikasi", "Selesai"];

    return (
      <View style={styles.stepperContainer}>
        {steps.map((step, index) => {
          const isActive = step === currentStep;
          const isCompleted = steps.indexOf(currentStep) > index;
          return (
            <View key={step} style={styles.stepWrapper}>
              <View
                style={[
                  styles.stepCircle,
                  isActive && styles.stepCircleActive,
                  isCompleted && styles.stepCircleCompleted,
                ]}
              >
                {isCompleted ? (
                  <Ionicons name="checkmark" size={16} color="#fff" />
                ) : (
                  <Text
                    style={[
                      styles.stepNumber,
                      isActive && styles.stepNumberActive,
                    ]}
                  >
                    {index + 1}
                  </Text>
                )}
              </View>
              <Text
                style={[styles.stepLabel, isActive && styles.stepLabelActive]}
              >
                {labels[index]}
              </Text>
              {index < steps.length - 1 && (
                <View
                  style={[
                    styles.stepLine,
                    isCompleted && styles.stepLineActive,
                  ]}
                />
              )}
            </View>
          );
        })}
      </View>
    );
  };

  const OptionCard = ({
    label,
    selected,
    onPress,
  }: {
    label: string;
    selected: boolean;
    onPress: () => void;
  }) => (
    <TouchableOpacity
      style={[styles.optionCard, selected && styles.optionCardSelected]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
        {label}
      </Text>
      {selected && (
        <Ionicons name="checkmark-circle" size={20} color="#2196F3" />
      )}
    </TouchableOpacity>
  );

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#2196F3" />
        <Text style={styles.loadingText}>Memuat data...</Text>
      </View>
    );
  }

  if (!currentCat) return null;

  const isMale = currentCat.gender === "Jantan";

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* STEPPER */}
          {renderStepper()}

          {/* --- DETAIL KUCING LENGKAP --- */}
          <View style={styles.catDetailCard}>
            <Image
              source={{ uri: currentCat.gambar }}
              style={styles.catDetailImage}
            />

            <View style={styles.catDetailInfo}>
              {/* Header: Nama & Gender */}
              <View style={styles.detailHeaderRow}>
                <Text style={styles.detailCatName}>{currentCat.nama}</Text>
                <View
                  style={[
                    styles.genderBadge,
                    { backgroundColor: isMale ? "#E3F2FD" : "#FCE4EC" },
                  ]}
                >
                  <MaterialCommunityIcons
                    name={isMale ? "gender-male" : "gender-female"}
                    size={14}
                    color={isMale ? "#2196F3" : "#E91E63"}
                  />
                  <Text
                    style={[
                      styles.genderText,
                      { color: isMale ? "#2196F3" : "#E91E63" },
                    ]}
                  >
                    {currentCat.gender}
                  </Text>
                </View>
              </View>

              {/* Badges: Ras, Kondisi, Umur */}
              <View style={styles.detailTags}>
                <View style={[styles.tagBadge, { backgroundColor: "#FFF3E0" }]}>
                  <FontAwesome5
                    name="paw"
                    size={10}
                    color="#EF6C00"
                    style={{ marginRight: 4 }}
                  />
                  <Text style={[styles.tagText, { color: "#EF6C00" }]}>
                    {currentCat.ras}
                  </Text>
                </View>
                <View style={[styles.tagBadge, { backgroundColor: "#E8F5E9" }]}>
                  <FontAwesome5
                    name="heartbeat"
                    size={10}
                    color="#4CAF50"
                    style={{ marginRight: 4 }}
                  />
                  <Text style={[styles.tagText, { color: "#2E7D32" }]}>
                    {currentCat.kondisi}
                  </Text>
                </View>
                <View style={[styles.tagBadge, { backgroundColor: "#F3E5F5" }]}>
                  <FontAwesome5
                    name="calendar-alt"
                    size={10}
                    color="#9C27B0"
                    style={{ marginRight: 4 }}
                  />
                  <Text style={[styles.tagText, { color: "#7B1FA2" }]}>
                    {currentCat.umurTeks}
                  </Text>
                </View>
              </View>

              {/* --- BAGIAN DESKRIPSI --- */}
              <View style={styles.descriptionSection}>
                <Text style={styles.descTitle}>Tentang {currentCat.nama}</Text>
                <Text style={styles.descBody}>{currentCat.deskripsi}</Text>
              </View>

              {/* Shelter Info */}
              <View style={styles.detailShelter}>
                <View style={styles.shelterRow}>
                  <FontAwesome5
                    name="home"
                    size={12}
                    color="#FF9800"
                    style={{ width: 20 }}
                  />
                  <Text style={styles.shelterName}>
                    {currentCat.shelter.nama}
                  </Text>
                </View>
                <View style={styles.shelterRow}>
                  <Ionicons
                    name="location-sharp"
                    size={14}
                    color="#EF5350"
                    style={{ width: 20 }}
                  />
                  <Text style={styles.shelterLocation}>
                    {currentCat.shelter.lokasi}
                  </Text>
                </View>
              </View>

              {/* Separator */}
              <View style={styles.separatorLine} />

              {/* --- TOMBOL HUBUNGI SHELTER (SELALU ADA) --- */}
              <TouchableOpacity
                style={styles.alwaysContactBtn}
                onPress={() => setIsChatOpen(true)}
              >
                <Ionicons
                  name="chatbubble-ellipses-outline"
                  size={18}
                  color="#28a745"
                />
                <Text style={styles.alwaysContactText}>Hubungi Shelter</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* FORM CONTENT AREA */}
          <View style={styles.formCard}>
            {/* --- STEP 1: INFORMASI --- */}
            {currentStep === "informasi" && (
              <View>
                <Text style={styles.sectionTitle}>Kuesioner Singkat</Text>

                <Text style={styles.questionLabel}>
                  Pernah merawat kucing sebelumnya?
                </Text>
                <View style={styles.optionsRow}>
                  <OptionCard
                    label="Sudah Pernah"
                    selected={formData.pernahRawat === "pernah"}
                    onPress={() =>
                      setFormData({ ...formData, pernahRawat: "pernah" })
                    }
                  />
                  <OptionCard
                    label="Belum Pernah"
                    selected={formData.pernahRawat === "belum"}
                    onPress={() =>
                      setFormData({ ...formData, pernahRawat: "belum" })
                    }
                  />
                </View>

                <Text style={styles.questionLabel}>
                  Apakah finansial cukup untuk vaksin & pakan?
                </Text>
                <View style={styles.optionsRow}>
                  <OptionCard
                    label="Cukup"
                    selected={formData.cukupUang === "cukup"}
                    onPress={() =>
                      setFormData({ ...formData, cukupUang: "cukup" })
                    }
                  />
                  <OptionCard
                    label="Tidak Yakin"
                    selected={formData.cukupUang === "tidak"}
                    onPress={() =>
                      setFormData({ ...formData, cukupUang: "tidak" })
                    }
                  />
                </View>

                <Text style={styles.questionLabel}>
                  Punya waktu luang untuk bermain?
                </Text>
                <View style={styles.optionsRow}>
                  <OptionCard
                    label="Ada Waktu"
                    selected={formData.adaWaktu === "ada"}
                    onPress={() =>
                      setFormData({ ...formData, adaWaktu: "ada" })
                    }
                  />
                  <OptionCard
                    label="Sangat Sibuk"
                    selected={formData.adaWaktu === "tidak"}
                    onPress={() =>
                      setFormData({ ...formData, adaWaktu: "tidak" })
                    }
                  />
                </View>

                <Text style={styles.questionLabel}>
                  Alasan ingin mengadopsi {currentCat.nama}:
                </Text>
                <TextInput
                  style={styles.textArea}
                  multiline
                  placeholder="Ceritakan sedikit tentang dirimu..."
                  value={formData.alasan}
                  onChangeText={(text) =>
                    setFormData({ ...formData, alasan: text })
                  }
                  textAlignVertical="top"
                />

                <TouchableOpacity
                  style={[
                    styles.primaryButton,
                    isSubmitting && styles.buttonDisabled,
                  ]}
                  onPress={submitForm}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <ActivityIndicator color="#fff" />
                  ) : (
                    <Text style={styles.primaryButtonText}>Kirim Formulir</Text>
                  )}
                </TouchableOpacity>
              </View>
            )}

            {/* --- STEP 2: VERIFIKASI --- */}
            {currentStep === "verifikasi" && (
              <View style={styles.centerContent}>
                <View style={styles.statusIconContainer}>
                  {statusVerifikasi === "Disetujui" ? (
                    <Ionicons
                      name="checkmark-done-circle"
                      size={80}
                      color="#4CAF50"
                    />
                  ) : (
                    <ActivityIndicator
                      size="large"
                      color="#FF9800"
                      style={{ transform: [{ scale: 1.5 }] }}
                    />
                  )}
                </View>
                <Text style={styles.statusTitle}>
                  {statusVerifikasi === "Disetujui"
                    ? "Adopsi Disetujui!"
                    : "Sedang Diverifikasi..."}
                </Text>
                <Text style={styles.statusDesc}>
                  {statusVerifikasi === "Disetujui"
                    ? "Selamat! Shelter telah menyetujui formulir Anda."
                    : "Mohon tunggu, pihak shelter sedang meninjau jawaban Anda."}
                </Text>
                {statusVerifikasi === "Disetujui" && (
                  <TouchableOpacity
                    style={[
                      styles.primaryButton,
                      { backgroundColor: "#4CAF50", marginTop: 20 },
                    ]}
                    onPress={() => setCurrentStep("adopsi")}
                  >
                    <Text style={styles.primaryButtonText}>
                      Lanjut Proses Adopsi
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            )}

            {/* --- STEP 3: SELESAI --- */}
            {currentStep === "adopsi" && (
              <View style={styles.centerContent}>
                <Image
                  source={require("../../assets/images/cat-icon.png")}
                  style={{ width: 100, height: 100, marginBottom: 20 }}
                />
                <Text style={styles.finishTitle}>Selamat! 🎉</Text>
                <Text style={styles.finishDesc}>
                  Anda resmi menjadi kandidat adopter untuk {currentCat.nama}.
                </Text>
                <View style={styles.instructionBox}>
                  <Text style={styles.instructionTitle}>
                    Langkah Selanjutnya:
                  </Text>
                  <Text style={styles.instructionText}>
                    1. Hubungi shelter via chat.
                  </Text>
                  <Text style={styles.instructionText}>
                    2. Bawa pet cargo saat penjemputan.
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.homeButton}
                  onPress={() => navigation.goBack()}
                >
                  <Text style={styles.homeButtonText}>Kembali ke Beranda</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* CHAT MODAL */}
      <Modal visible={isChatOpen} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                Chat dengan {currentCat.shelter.nama}
              </Text>
              <TouchableOpacity onPress={() => setIsChatOpen(false)}>
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            <View style={styles.modalBody}>
              <Ionicons name="chatbubbles-outline" size={50} color="#ccc" />
              <Text style={{ color: "#999", marginTop: 10 }}>
                Fitur Chat belum tersedia.
              </Text>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FAFAFA" },
  centerContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { marginTop: 10, color: "#666" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  backButton: { padding: 5 },
  headerTitle: { fontSize: 18, fontWeight: "bold", color: "#333" },
  scrollContent: { padding: 20, paddingBottom: 40 },

  // Stepper
  stepperContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 25,
  },
  stepWrapper: { alignItems: "center", width: 80 },
  stepCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#eee",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 5,
  },
  stepCircleActive: { backgroundColor: "#2196F3" },
  stepCircleCompleted: { backgroundColor: "#4CAF50" },
  stepNumber: { fontSize: 14, color: "#999", fontWeight: "bold" },
  stepNumberActive: { color: "#fff" },
  stepLabel: { fontSize: 10, color: "#999" },
  stepLabelActive: { color: "#2196F3", fontWeight: "bold" },
  stepLine: {
    position: "absolute",
    top: 15,
    right: -40,
    width: 40,
    height: 2,
    backgroundColor: "#eee",
    zIndex: -1,
  },
  stepLineActive: { backgroundColor: "#4CAF50" },

  // --- NEW DETAILED CAT CARD STYLES ---
  catDetailCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    overflow: "hidden",
  },
  catDetailImage: { width: "100%", height: 220, resizeMode: "cover" },
  catDetailInfo: { padding: 18 },
  detailHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  detailCatName: { fontSize: 24, fontWeight: "bold", color: "#333" },
  genderBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    gap: 4,
  },
  genderText: { fontSize: 12, fontWeight: "bold" },

  detailTags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 20,
  },
  tagBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  tagText: { fontSize: 12, fontWeight: "600" },

  // Description Styles
  descriptionSection: {
    marginBottom: 20,
    backgroundColor: "#FAFAFA",
    padding: 12,
    borderRadius: 8,
  },
  descTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 6,
  },
  descBody: {
    fontSize: 14,
    color: "#555",
    lineHeight: 22,
    textAlign: "justify",
  },

  // Shelter Styles
  detailShelter: { marginBottom: 15, gap: 8 },
  shelterRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  shelterName: { fontSize: 14, color: "#333", fontWeight: "600" },
  shelterLocation: { fontSize: 14, color: "#666" },

  separatorLine: { height: 1, backgroundColor: "#eee", marginBottom: 15 },

  // Always Contact Btn
  alwaysContactBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    backgroundColor: "#E8F5E9",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#C8E6C9",
  },
  alwaysContactText: {
    color: "#28a745",
    fontWeight: "bold",
    marginLeft: 8,
    fontSize: 14,
  },

  // Form Card & Inputs
  formCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    minHeight: 400,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  questionLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#444",
    marginBottom: 10,
    marginTop: 5,
  },
  optionsRow: { flexDirection: "row", gap: 10, marginBottom: 20 },
  optionCard: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#FAFAFA",
    gap: 5,
  },
  optionCardSelected: { borderColor: "#2196F3", backgroundColor: "#E3F2FD" },
  optionText: { fontSize: 13, color: "#666", fontWeight: "600" },
  optionTextSelected: { color: "#2196F3" },
  textArea: {
    backgroundColor: "#FAFAFA",
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 12,
    padding: 15,
    height: 100,
    fontSize: 14,
    marginBottom: 25,
    color: "#333",
  },

  // Buttons
  primaryButton: {
    backgroundColor: "#2196F3",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#2196F3",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  primaryButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  buttonDisabled: { backgroundColor: "#B0BEC5", shadowOpacity: 0 },
  homeButton: {
    alignItems: "center",
    justifyContent: "center",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    marginTop: 20,
    width: "100%",
  },
  homeButtonText: { color: "#666", fontWeight: "bold" },

  // Steps Styles
  centerContent: { alignItems: "center", paddingTop: 20 },
  statusIconContainer: { marginBottom: 20 },
  statusTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
  },
  statusDesc: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 20,
  },
  finishTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
  },
  finishDesc: {
    fontSize: 15,
    color: "#666",
    textAlign: "center",
    marginBottom: 30,
    paddingHorizontal: 10,
  },
  instructionBox: {
    width: "100%",
    backgroundColor: "#FFF8E1",
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: "#FFC107",
  },
  instructionTitle: { fontWeight: "bold", color: "#F57F17", marginBottom: 8 },
  instructionText: { fontSize: 13, color: "#555", marginBottom: 4 },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: 300,
    padding: 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  modalTitle: { fontSize: 18, fontWeight: "bold" },
  modalBody: { flex: 1, justifyContent: "center", alignItems: "center" },
});

export default AdopsiFormScreen;
