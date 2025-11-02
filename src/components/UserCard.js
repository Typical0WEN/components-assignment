export function UserCard({ name, email, age }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <div className="small">{email} • Age: {age}</div>
    </div>
  );
}
