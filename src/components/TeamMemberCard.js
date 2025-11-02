export function TeamMemberCard({ name, role, photo }) {
  return (
    <div className="card row">
      <img className="img-thumb" src={photo} alt={name} />
      <div>
        <h4 style={{ margin: '0 0 6px 0' }}>{name}</h4>
        <div className="small">{role}</div>
      </div>
    </div>
  );
}
