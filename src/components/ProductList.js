import { Product } from './Product';

export function ProductList() {
  const products = [
    { id: 1, name: 'Shoes', price: 59 },
    { id: 2, name: 'Hat', price: 29 },
  ];

  return (
    <div>
      <h3 style={{ marginTop: 0 }}>Product List</h3>
      <div className="grid">
        {products.map(p => (
          <Product key={p.id} name={p.name} price={p.price} />
        ))}
      </div>
    </div>
  );
}
