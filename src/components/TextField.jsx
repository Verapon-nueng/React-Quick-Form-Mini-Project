import ErrorMessage from "./ErrorMessage";

// ช่องกรอกข้อความที่ใช้ซ้ำได้ ใช้กับช่อง "ชื่อ" และ "อีเมล"
function TextField({ label, name, type = "text", value, onChange, error, placeholder }) {
  const errorId = `${name}-error`;

  return (
    <div>
      <label htmlFor={name} className="mb-1 block font-medium text-slate-700">
        {label} <span className="text-red-500">*</span>
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-400 ${
          error ? "border-red-400" : "border-slate-300"
        }`}
      />
      <ErrorMessage id={errorId} message={error} />
    </div>
  );
}

export default TextField;
