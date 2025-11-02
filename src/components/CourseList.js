import { CourseCard } from './CourseCard';

export function CourseList() {
  const courses = [
    { id: 1, title: 'Intro to React', instructor: 'Sarah', duration: '6 weeks' },
    { id: 2, title: 'Data Structures', instructor: 'Michael', duration: '8 weeks' },
  ];

  return (
    <div>
      <h3 style={{ marginTop: 0 }}>Course Catalog</h3>
      <div className="grid">
        {courses.map(c => (
          <CourseCard key={c.id} title={c.title} instructor={c.instructor} duration={c.duration} />
        ))}
      </div>
    </div>
  );
}
