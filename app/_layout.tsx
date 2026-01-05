import { Stack } from "expo-router";
import { AuthProvider } from "../contexts/AuthContext";
import CustomHeader from "./components/CustomHeader";

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack
        screenOptions={{
          // Header default untuk semua halaman stack (Detail, Form, dll)
          header: (props) => <CustomHeader {...props} />,
          headerShown: true,
        }}
      >
        {/* 1. Sembunyikan Header Stack saat di halaman Tabs 
            Biarkan Tabs menangani headernya sendiri agar Title-nya dinamis (Home/Explore) */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

        {/* 2. Sembunyikan Header di Login/Signup */}
        <Stack.Screen name="LoginScreen" options={{ headerShown: false }} />
        <Stack.Screen name="SignupScreen" options={{ headerShown: false }} />

        {/* Halaman loading awal (index) */}
        <Stack.Screen name="index" options={{ headerShown: false }} />

        <Stack.Screen
          name="adopsi/[catId]" // <-- Harus SAMA PERSIS dengan nama file (tanpa .tsx)
          options={{
            title: "Formulir Adopsi", // <-- Ganti teks ini sesuai keinginan
          }}
        />
      </Stack>
    </AuthProvider>
  );
}