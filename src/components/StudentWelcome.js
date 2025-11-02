export function StudentWelcome({ name, course }) {
  return (
    <div className="card">
      <h3>Welcome</h3>
      <p className="small">A friendly message for students</p>
      <div style={{ marginTop: 10 }}>
        <strong>Hello, {name}!</strong>
        <div>You're enrolled in: <em>{course}</em></div>
      </div>
    </div>
  );
}
