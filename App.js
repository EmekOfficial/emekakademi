import AppNavigator from "./src/navigation/AppNavigator"
import { DataProvider } from "./src/store/DataContext"

export default function App() {
  return (
    <DataProvider>
      <AppNavigator />
    </DataProvider>
  )
}
