import './index.css';
import Message from './components/Message';
import { StudentWelcome } from './components/StudentWelcome';
import { OrderGreeting } from './components/OrderGreeting';
import { UserCard } from './components/UserCard';
import { ProductList } from './components/ProductList';
import { BookList } from './components/BookList';
import { TeamList } from './components/TeamList';
import { CourseList } from './components/CourseList';
import { ReviewsList } from './components/ReviewsList';

export default function App() {
  const users = [
    { id: 1, name: 'Promise', email: 'promise@example.com', age: 20 },
    { id: 2, name: 'Kehinde', email: 'kehinde@example.com', age: 22 },
  ];

  return (
    <div className="container">
      <div className="header">
        <div>
          <h1 style={{ margin: 0 }}>React Classwork Showcase</h1>
         </div>
      </div>

      <div className="grid">
        <div className="card">
          <h3>Message (child component)</h3>
          <Message text="This is passed from the parent!" />
        </div>

        <StudentWelcome name="Promise" course="CS 101" />
        <OrderGreeting customerName="Gabriel" />

        <div className="card">
          <h3>User Cards</h3>
          <div className="list" style={{ marginTop: 10 }}>
            {users.map(u => (
              <UserCard key={u.id} name={u.name} email={u.email} age={u.age} />
            ))}
          </div>
        </div>

        <ProductList />
        <BookList />
        <TeamList />
        <CourseList />
        <ReviewsList />
      </div>
    </div>
  );
}
