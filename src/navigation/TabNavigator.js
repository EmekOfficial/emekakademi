import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import LessonsScreen from "../screens/LessonsScreen"
import ExamsScreen from "../screens/ExamsScreen"
import ProfileScreen from "../screens/ProfileScreen"
import SettingsScreen from "../screens/SettingsScreen"

const Tab = createBottomTabNavigator()

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false // üst başlığı kapatıyoruz
      }}
    >
      {/* 📚 Dersler */}
      <Tab.Screen
        name="LessonsTab"
        component={LessonsScreen}
        options={{ title: "Dersler" }}
      />

      {/* 📝 Sınavlar */}
      <Tab.Screen
        name="ExamsTab"
        component={ExamsScreen}
        options={{ title: "Sınavlar" }}
      />

      {/* 👤 Profil */}
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{ title: "Profil" }}
      />

      {/* ⚙️ Ayarlar */}
      <Tab.Screen
        name="SettingsTab"
        component={SettingsScreen}
        options={{ title: "Ayarlar" }}
      />
    </Tab.Navigator>
  )
}
