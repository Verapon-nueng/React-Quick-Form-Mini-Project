import { useState } from "react";
import { movies } from "../data/movies";
import { hasErrors, validateSurvey } from "../utils/validateSurvey";
import MovieList from "./MovieList";
import TextField from "./TextField";

const INITIAL_FORM_DATA = { name: "", email: "", movie: "", comment: "" };

// ฟอร์มหลัก: ถือ state ของข้อมูลและ error แล้วส่งข้อมูลที่ผ่านการตรวจให้ App
function SurveyForm({ onSubmit }) {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});

  // ใช้ได้ทุกช่อง เพราะ input แต่ละตัวมี name ตรงกับ key ใน formData
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateSurvey(formData);
    setErrors(validationErrors);

    if (!hasErrors(validationErrors)) {
      onSubmit(formData);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <TextField
        label="ชื่อ"
        name="name"
        value={formData.name}
        onChange={handleChange}
        error={errors.name}
        placeholder="กรอกชื่อของคุณ"
      />
      <TextField
        label="อีเมล"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        placeholder="example@email.com"
      />
      <MovieList
        movies={movies}
        selectedMovie={formData.movie}
        onSelect={handleChange}
        error={errors.movie}
      />
      <div>
        <label htmlFor="comment" className="mb-1 block font-medium text-slate-700">
          ความคิดเห็นเกี่ยวกับหนัง
        </label>
        <textarea
          id="comment"
          name="comment"
          rows={3}
          value={formData.comment}
          onChange={handleChange}
          placeholder="พิมพ์ความคิดเห็นของคุณ (ไม่บังคับ)"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-400"
        />
      </div>
      <div className="flex gap-3">
        <button
          type="submit"
          className="flex-1 rounded-lg bg-indigo-600 py-2 font-medium text-white hover:bg-indigo-700"
        >
          ส่งแบบสำรวจ
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="rounded-lg border border-slate-300 px-4 py-2 font-medium text-slate-600 hover:bg-slate-100"
        >
          รีเซ็ต
        </button>
      </div>
    </form>
  );
}

export default SurveyForm;
