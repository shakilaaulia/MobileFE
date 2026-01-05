import { Tabs } from "expo-router";
import { FontAwesome6 } from "@expo/vector-icons"; // Menggunakan FA6 agar icon sama persis dengan Web
import CustomHeader from "../components/CustomHeader";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        header: (props) => <CustomHeader {...props} />,
        headerShown: true,
        tabBarActiveTintColor: "#3B82F6", // Warna Biru (sama dengan CSS .router-link-exact-active)
        tabBarInactiveTintColor: "#94A3B8", // Warna Abu-abu
        tabBarStyle: {
          height: 70, // Sedikit lebih tinggi untuk menampung 6 menu
          paddingBottom: 10,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 9, // Font diperkecil agar muat 6 label berjejer
          fontWeight: "600",
          marginTop: 2,
        },
      }}
    >
      {/* 1. BERANDA (fa-house) */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Beranda",
          tabBarLabel: "Beranda",
          tabBarIcon: ({ color }) => (
            <FontAwesome6 name="house" size={20} color={color} />
          ),
        }}
      />

      {/* 3. ADOPSI (fa-paw) */}
      <Tabs.Screen
        name="adopsi"
        options={{
          title: "Adopsi",
          tabBarLabel: "Adopsi",
          tabBarIcon: ({ color }) => (
            <FontAwesome6 name="paw" size={20} color={color} />
          ),
        }}
      />

      {/* 2. LAPOR (fa-flag) */}
      <Tabs.Screen
        name="lapor"
        options={{
          title: "Lapor",
          tabBarLabel: "Lapor",
          tabBarIcon: ({ color }) => (
            <FontAwesome6 name="flag" size={20} color={color} />
          ),
        }}
      />

      {/* 4. DONASI (fa-hand-holding-dollar) */}
      <Tabs.Screen
        name="donasi"
        options={{
          title: "Donasi",
          tabBarLabel: "Donasi",
          tabBarIcon: ({ color }) => (
            <FontAwesome6 name="hand-holding-dollar" size={20} color={color} />
          ),
        }}
      />

      {/* 6. RAWAT KUCING (fa-notes-medical) */}
      <Tabs.Screen
        name="rawatkucing" // Pastikan nama filenya app/(tabs)/rawat.tsx
        options={{
          title: "Rawat Kucing",
          tabBarLabel: "Rawat Kucing", // Label dipendekkan
          tabBarIcon: ({ color }) => (
            <FontAwesome6 name="notes-medical" size={20} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
