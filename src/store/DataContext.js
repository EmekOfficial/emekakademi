import { createContext, useState } from "react"

// Uygulamanın her yerinden erişilecek context
export const DataContext = createContext()

export function DataProvider({ children }) {
  // 🔹 Kullanıcının seçtiği sınav
  // Varsayılan olarak YKS
  const [selectedExam, setSelectedExam] = useState("YKS")

  // 🔹 Kullanıcı premium mi?
  // Şimdilik false (ücretsiz kullanıcı)
  const [isPremium, setIsPremium] = useState(false)

  return (
    <DataContext.Provider
      value={{
        selectedExam,   // örn: "YKS", "KPSS"
        setSelectedExam,
        isPremium,      // true / false
        setIsPremium
      }}
    >
      {children}
    </DataContext.Provider>
  )
}
