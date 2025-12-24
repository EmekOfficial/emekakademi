import { View, Text, TouchableOpacity } from "react-native"
import { useContext } from "react"
import { DataContext } from "../store/DataContext"
import { contents } from "../data/content"

export default function LessonContentScreen({ route }) {
  // 📥 Parametreler
  const { topicId, topicName } = route.params

  // 🌍 Kullanıcı durumu
  const { isPremium } = useContext(DataContext)

  // 🔎 Bu konuya ait içerik
  const content = contents.find(c => c.topicId === topicId)

  // ❗ İçerik yoksa
  if (!content) {
    return (
      <View style={{ padding: 16 }}>
        <Text>Bu konu için içerik yok.</Text>
      </View>
    )
  }

  // 🔒 Premium kontrolü
  if (content.access === "premium" && !isPremium) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ fontSize: 18, marginBottom: 12 }}>
          🔒 Bu içerik Premium
        </Text>

        <TouchableOpacity
          style={{
            backgroundColor: "#4CAF50",
            padding: 12,
            borderRadius: 8
          }}
        >
          <Text style={{ color: "#fff" }}>
            Premium Satın Al
          </Text>
        </TouchableOpacity>
      </View>
    )
  }

  // ✅ Ücretsiz veya Premium kullanıcı
  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 22, marginBottom: 12 }}>
        {topicName}
      </Text>

      <Text style={{ fontSize: 16 }}>
        {content.text}
      </Text>
    </View>
  )
}
