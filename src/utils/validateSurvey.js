const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ERROR_MESSAGES = {
  nameRequired: "โปรดใส่ชื่อของคุณ",
  emailRequired: "โปรดใส่อีเมลของคุณ",
  emailInvalid: "รูปแบบอีเมลไม่ถูกต้อง",
  movieRequired: "กรุณาเลือกหนังที่คุณชอบ",
};

// รับข้อมูลฟอร์ม -> คืน object ของ error (ถ้าไม่มี error คืน {})
export function validateSurvey({ name, email, movie }) {
  const errors = {};
  const trimmedEmail = email.trim();

  if (!name.trim()) {
    errors.name = ERROR_MESSAGES.nameRequired;
  }

  if (!trimmedEmail) {
    errors.email = ERROR_MESSAGES.emailRequired;
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = ERROR_MESSAGES.emailInvalid;
  }

  if (!movie) {
    errors.movie = ERROR_MESSAGES.movieRequired;
  }

  return errors;
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}
