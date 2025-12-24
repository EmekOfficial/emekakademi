import { ACCESS } from "./schema"

/*
  🔹 DERSLER
  Aynı ders birden fazla sınava ait olabilir
*/
export const lessons = [
  {
    id: "math",
    name: "Matematik",
    exams: ["YKS", "LGS", "KPSS"],
    access: ACCESS.FREE
  },
  {
    id: "turkish",
    name: "Türkçe",
    exams: ["YKS", "LGS"],
    access: ACCESS.FREE
  }
]

/*
  🔹 KONULAR
  Konular da sınavlara göre filtrelenir
*/
export const topics = [
  {
    id: "functions",
    lessonId: "math",
    name: "Fonksiyonlar",
    exams: ["YKS"],
    access: ACCESS.PREMIUM
  },
  {
    id: "problems",
    lessonId: "math",
    name: "Problemler",
    exams: ["YKS", "KPSS"],
    access: ACCESS.FREE
  }
]

/*
  🔹 İÇERİKLER
  Asıl ders anlatımı burada olur
*/
export const contents = [
  {
    id: "functions-1",
    topicId: "functions",
    title: "Fonksiyon Tanımı",
    text: "Fonksiyonlar bir kümenin elemanlarını başka bir kümeye bağlar...",
    access: ACCESS.PREMIUM
  }
]
