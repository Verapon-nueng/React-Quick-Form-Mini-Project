// ฟอร์มหลัก: ถือ state ของข้อมูลในฟอร์มและ error
// - formData: { name, email, movie, comment }
// - errors: ผลจาก validateSurvey()
// props ที่น่าจะต้องมี: onSubmit (ส่งข้อมูลที่ผ่านแล้วขึ้นไปให้ App)
//
// TODO 1: สร้าง state ด้วย useState
// TODO 2: เขียน handleChange ตัวเดียวใช้ได้ทุกช่อง (ใช้ event.target.name + spread)
// TODO 3: handleSubmit -> event.preventDefault() -> validate -> ถ้าผ่านเรียก onSubmit(formData)
// TODO 4: handleReset -> ล้าง formData และ errors
// TODO 5: render TextField x2, MovieList, textarea ความคิดเห็น, ปุ่มส่ง, ปุ่มรีเซ็ต

function SurveyForm() {
  return null;
}

export default SurveyForm;
