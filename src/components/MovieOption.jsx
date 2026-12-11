// หนัง 1 เรื่องในรายการ: radio button + ชื่อเรื่อง (ปี) + ผู้กำกับ
function MovieOption({ movie, isSelected, onSelect }) {
  return (
    <label
      className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition ${
        isSelected
          ? "border-indigo-500 bg-indigo-50"
          : "border-slate-200 hover:border-indigo-300"
      }`}
    >
      <input
        type="radio"
        name="movie"
        value={movie.title}
        checked={isSelected}
        onChange={onSelect}
        className="mt-1 accent-indigo-600"
      />
      <span>
        <span className="block font-medium text-slate-800">
          {movie.title} ({movie.year})
        </span>
        <span className="block text-sm text-slate-500">ผู้กำกับ: {movie.director}</span>
      </span>
    </label>
  );
}

export default MovieOption;
