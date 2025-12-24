import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import TabNavigator from "./TabNavigator"
import TopicsScreen from "../screens/TopicsScreen"
import LessonContentScreen from "../screens/LessonContentScreen"

const Stack = createNativeStackNavigator()

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {/* 🔹 Alt sekmeler */}
        <Stack.Screen
          name="MainTabs"
          component={TabNavigator}
          options={{ headerShown: false }}
        />

        {/* 🔹 Konular */}
        <Stack.Screen
          name="Topics"
          component={TopicsScreen}
          options={{ title: "Konular" }}
        />

        {/* 🔹 İçerik */}
        <Stack.Screen
          name="LessonContent"
          component={LessonContentScreen}
          options={{ title: "Konu İçeriği" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  )
}
