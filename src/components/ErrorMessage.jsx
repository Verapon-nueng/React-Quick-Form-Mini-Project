// แสดงข้อความ error สีแดง ใช้ร่วมกันทุกช่องในฟอร์ม (DRY)
function ErrorMessage({ id, message }) {
  if (!message) return null;

  return (
    <p id={id} className="mt-1 text-sm text-red-600">
      {message}
    </p>
  );
}

export default ErrorMessage;
