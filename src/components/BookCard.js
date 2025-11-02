export function BookCard({ title, author, price }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <div className="small">by {author} • ${price}</div>
    </div>
  );
}
