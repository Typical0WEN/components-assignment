export function CustomerReviewCard({ name, rating, feedback }) {
  return (
    <div className="card">
      <h4 style={{ margin: '0 0 6px 0' }}>
        {name} <span className="small">• {rating}/5</span>
      </h4>
      <div className="small">"{feedback}"</div>
    </div>
  );
}
