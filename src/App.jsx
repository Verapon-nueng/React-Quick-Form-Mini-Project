// App ตัดสินใจอย่างเดียวว่าจะแสดงฟอร์มหรือหน้าสรุป
// TODO 1: state submittedData (เริ่มต้นเป็น null)
// TODO 2: ถ้ายังเป็น null -> แสดง <SurveyForm onSubmit={...} />
//         ถ้ามีข้อมูลแล้ว -> แสดง <SurveySummary data={...} onRestart={...} />

function App() {
  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center">
      <h1 className="text-3xl font-bold text-slate-800">React Quick Form</h1>
    </main>
  )
}

export default App
