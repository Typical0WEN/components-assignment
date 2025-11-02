export function CourseCard({ title, instructor, duration }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <div className="small">
        Instructor: {instructor} • Duration: {duration}
      </div>
    </div>
  );
}
