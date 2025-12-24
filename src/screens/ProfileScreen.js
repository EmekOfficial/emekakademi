import { View, Text, TouchableOpacity } from "react-native"
import { useContext } from "react"
import { DataContext } from "../store/DataContext"

export default function ProfileScreen() {
  const { isPremium, setIsPremium } = useContext(DataContext)

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 18, marginBottom: 16 }}>
        Premium Durum: {isPremium ? "AKTİF ✅" : "KAPALI ❌"}
      </Text>

      <TouchableOpacity
        onPress={() => setIsPremium(!isPremium)}
        style={{
          padding: 12,
          backgroundColor: "#4CAF50",
          borderRadius: 8
        }}
      >
        <Text style={{ color: "#fff" }}>
          Premium {isPremium ? "Kapat" : "Aç"}
        </Text>
      </TouchableOpacity>
    </View>
  )
}
