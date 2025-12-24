import { View, Text, TouchableOpacity, FlatList } from "react-native"
import { useContext } from "react"
import { DataContext } from "../store/DataContext"
import { lessons } from "../data/content"
import { EXAMS } from "../data/schema"
import { filterByExam } from "../utils/filter"
import { useNavigation } from "@react-navigation/native"

export default function LessonsScreen() {

  const navigation = useNavigation()


  // 🌍 Global state'ten seçili sınavı al
  const { selectedExam, setSelectedExam } = useContext(DataContext)

  // 🔍 Seçili sınava göre dersleri filtrele
  const filteredLessons = filterByExam(lessons, selectedExam)

  return (
    <View style={{ flex: 1, padding: 16 }}>

      {/* 🔹 SINAV FİLTRE BUTONLARI */}
      <View style={{ flexDirection: "row", marginBottom: 16 }}>
        {EXAMS.map(exam => (
          <TouchableOpacity
            key={exam}
            onPress={() => setSelectedExam(exam)}
            style={{
              padding: 10,
              marginRight: 8,
              borderRadius: 8,
              backgroundColor:
                selectedExam === exam ? "#4CAF50" : "#E0E0E0"
            }}
          >
            <Text
              style={{
                color: selectedExam === exam ? "#fff" : "#000"
              }}
            >
              {exam}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 🔹 DERS LİSTESİ */}
      <FlatList
        data={filteredLessons}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
  <TouchableOpacity
    onPress={() =>
      navigation.navigate("Topics", {
        lessonId: item.id,
        lessonName: item.name
      })
    }
    style={{
      padding: 16,
      marginBottom: 10,
      borderRadius: 8,
      backgroundColor: "#F5F5F5"
    }}
  >
    <Text style={{ fontSize: 18 }}>
      {item.name}
    </Text>
  </TouchableOpacity>
)}      />
    </View>
  )
}
