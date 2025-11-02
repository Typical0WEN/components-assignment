export function Product({ name, price }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <div className="small">${price}</div>
    </div>
  );
}
