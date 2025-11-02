import { CustomerReviewCard } from './CustomerReviewCard';

export function ReviewsList() {
  const reviews = [
    { id: 1, name: 'Jane', rating: 5, feedback: 'Love the shoes, comfy!' },
    { id: 2, name: 'Tom', rating: 4, feedback: 'Good value for money.' },
  ];

  return (
    <div>
      <h3 style={{ marginTop: 0 }}>Customer Reviews</h3>
      <div className="grid">
        {reviews.map(r => (
          <CustomerReviewCard key={r.id} name={r.name} rating={r.rating} feedback={r.feedback} />
        ))}
      </div>
    </div>
  );
}
