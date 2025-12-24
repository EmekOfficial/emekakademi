// 🔍 Verilen listeyi seçili sınava göre filtreler
export function filterByExam(list, exam) {
  return list.filter(item => item.exams.includes(exam))
}
