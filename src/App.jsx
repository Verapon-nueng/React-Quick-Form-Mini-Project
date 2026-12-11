import { useState } from "react";
import SurveyForm from "./components/SurveyForm";
import SurveySummary from "./components/SurveySummary";

// App ตัดสินใจอย่างเดียวว่าจะแสดงฟอร์มหรือหน้าสรุป
function App() {
  const [submittedData, setSubmittedData] = useState(null);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <section className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-lg sm:p-8">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-slate-800">🎬 แบบสำรวจหนังที่ชอบ</h1>
          <p className="text-slate-500">บอกเราหน่อยว่าคุณชอบหนังเรื่องไหน</p>
        </header>
        {submittedData ? (
          <SurveySummary data={submittedData} onRestart={() => setSubmittedData(null)} />
        ) : (
          <SurveyForm onSubmit={setSubmittedData} />
        )}
      </section>
    </main>
  );
}

export default App;
