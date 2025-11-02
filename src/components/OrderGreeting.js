export function OrderGreeting({ customerName }) {
  return (
    <div className="card">
      <h3>Order Greeting</h3>
      <p className="small">Destructured props</p>
      <p style={{ marginTop: 10 }}>
        Hello, <strong>{customerName}</strong>! Your order is being processed.
      </p>
    </div>
  );
}
