import { BookCard } from './BookCard';

export function BookList() {
  const books = [
    { id: 1, title: 'The Pragmatic Programmer', author: 'Andy Hunt', price: 35 },
    { id: 2, title: 'Clean Code', author: 'Robert C. Martin', price: 28 },
  ];

  return (
    <div>
      <h3 style={{ marginTop: 0 }}>Book List</h3>
      <div className="grid">
        {books.map(b => (
          <BookCard key={b.id} title={b.title} author={b.author} price={b.price} />
        ))}
      </div>
    </div>
  );
}
