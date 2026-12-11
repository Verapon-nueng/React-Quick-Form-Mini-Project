import ErrorMessage from "./ErrorMessage";
import MovieOption from "./MovieOption";

// รายการหนังทั้งหมด render จาก array movies ที่ส่งเข้ามาทาง props
function MovieList({ movies, selectedMovie, onSelect, error }) {
  return (
    <fieldset>
      <legend className="mb-2 font-medium text-slate-700">
        เลือกหนังที่คุณชอบ <span className="text-red-500">*</span>
      </legend>
      <div className="grid gap-2">
        {movies.map((movie) => (
          <MovieOption
            key={movie.title}
            movie={movie}
            isSelected={selectedMovie === movie.title}
            onSelect={onSelect}
          />
        ))}
      </div>
      <ErrorMessage id="movie-error" message={error} />
    </fieldset>
  );
}

export default MovieList;
