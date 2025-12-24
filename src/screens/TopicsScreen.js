import { View, Text, FlatList } from "react-native"
import { useContext } from "react"
import { DataContext } from "../store/DataContext"
import { topics } from "../data/content"
import { filterByExam } from "../utils/filter"
import { useNavigation } from "@react-navigation/native"
import { TouchableOpacity } from "react-native"

export default function TopicsScreen({ route }) {
  
  const navigation = useNavigation()

  // 📥 Ders bilgileri
  const { lessonId, lessonName } = route.params

  // 🌍 Seçili sınav
  const { selectedExam, isPremium } = useContext(DataContext)

  // 🔍 Ders + sınava göre konuları filtrele
  const filteredTopics = filterByExam(
    topics.filter(t => t.lessonId === lessonId),
    selectedExam
  )

  return (
    
    <View style={{ flex: 1, padding: 16 }}>
      {/* Başlık */}
      <Text style={{ fontSize: 22, marginBottom: 16 }}>
        {selectedExam} / {lessonName}
      </Text>

      <FlatList
      
        data={filteredTopics}
        keyExtractor={item => item.id}
       renderItem={({ item }) => (
  <TouchableOpacity
    onPress={() =>
      navigation.navigate("LessonContent", {
        topicId: item.id,
        topicName: item.name
      })
    }
    style={{
      padding: 16,
      marginBottom: 10,
      borderRadius: 8,
      backgroundColor: "#EEE"
    }}
  >
    <Text style={{ fontSize: 18 }}>
      {item.name}
    </Text>

    {item.access === "premium" && !isPremium && (
      <Text style={{ color: "red", marginTop: 4 }}>
        🔒 Premium
      </Text>
    )}
  </TouchableOpacity>
)}
      />
    </View> 
  )
}
