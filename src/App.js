import React, { useState, useEffect } from 'react';
import './App.css';

/**
 * UserCard component displays user information in a card layout.
 * @param {Object} props - Component props
 * @param {string} props.name - The name of the user
 * @param {number|string} props.age - The age of the user
 * @param {string} props.email - The email address of the user
 */
function UserCard({ name, age, email }) {
  return (
    <div className="user-card">
      <h3>{name}</h3>
      <p><strong>Age:</strong> {age}</p>
      <p><strong>Email:</strong> {email}</p>
    </div>
  );
}

/**
 * ProductItem component displays a single product's details.
 * @param {Object} props - Component props
 * @param {string} props.name - Product name
 * @param {number} props.price - Product price
 */
function ProductItem({ name, price }) {
  return (
    <li className="product-item">
      <span className="product-name">{name}</span>
      <span className="product-price">${price}</span>
    </li>
  );
}

/**
 * ProductList component renders a list of ProductItem components.
 * @param {Object} props - Component props
 * @param {Array} props.products - Array of product objects
 */
function ProductList({ products }) {
  return (
    <ul className="product-list">
      {products.map(product => (
        <ProductItem 
          key={product.id}
          name={product.name} 
          price={product.price} 
        />
      ))}
    </ul>
  );
}

/**
 * StoryItem component renders a single row in the stories table.
 * @param {Object} props - Component props
 * @param {Object} props.story - Story object containing title, url, author, etc.
 */
function StoryItem({ story }) {
  return (
    <tr>
      <td>
        <a href={story.url} target="_blank" rel="noopener noreferrer" className="story-link">
          {story.title}
        </a>
      </td>
      <td>{story.url}</td>
      <td>{story.author}</td>
      <td>{story.num_comments}</td>
      <td>{story.points}</td>
    </tr>
  );
}

/**
 * Main App component containing all tasks.
 */
function App() {
  // Task 1 data - Personal Information
  const myName = 'Ashish';
  const myProfession = 'Student';
  const myHobby = 'Consuming Podcasts';
  
  // Task 3 - Message
  const message = 'Hello, World from Ashish!';
  
  // Task 2 - Real-time Clock State
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Cleanup interval on component unmount
    return () => clearInterval(timer);
  }, []);
  
  // Task 4 - Story List Data
  const stories = [
    { title: 'React is great', url: 'https://reactjs.org', author: 'me', num_comments: 10, points: 100, objectID: 0 },
    { title: 'Learning JSX', url: 'https://reactjs.org/docs', author: 'ashish', num_comments: 5, points: 50, objectID: 1 },
    { title: 'First Component', url: 'https://reactjs.org/tutorial', author: 'student', num_comments: 3, points: 20, objectID: 2 }
  ];
  
  // Task 6 - Product Data
  const productList = [
    { id: 1, name: 'Premium Book', price: 10 },
    { id: 2, name: 'Elegant Pen', price: 1 },
    { id: 3, name: 'Designer Notebook', price: 5 }
  ];

  return (
    <div className="container">
      <h1>My React Tasks</h1>
      
      {/* Task 1: Personal Info with JSX */}
      <section className="section">
        <h2>Task 1 - My Info</h2>
        <h3>{myName}</h3>
        <p>I am a <strong>{myProfession}</strong></p>
        <p>I like <strong>{myHobby}</strong></p>
      </section>
      
      {/* Task 2: Real-time Date Time */}
      <section className="section">
        <h2>Task 2 - Real-time Clock</h2>
        <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#334155' }}>
          {currentTime.toLocaleString()}
        </p>
      </section>
      
      {/* Task 3: Dynamic Greeting */}
      <section className="section">
        <h2>Task 3 - Greeting</h2>
        <h3>{message}</h3>
      </section>
      
      {/* Task 4: List with map and StoryItem Component */}
      <section className="section">
        <h2>Task 4 - List with map()</h2>
        <table className="story-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>URL</th>
              <th>Author</th>
              <th>Comments</th>
              <th>Points</th>
            </tr>
          </thead>
          <tbody>
            {stories.map(story => (
              <StoryItem key={story.objectID} story={story} />
            ))}
          </tbody>
        </table>
      </section>
      
      {/* Task 5: UserCard with Props */}
      <section className="section">
        <h2>Task 5 - User Cards</h2>
        <div className="user-card-grid">
          <UserCard name="Ashish" age="20" email="ashish@example.com" />
          <UserCard name="Friend" age="21" email="friend@example.com" />
        </div>
      </section>
      
      {/* Task 6: Product List Parent-Child */}
      <section className="section">
        <h2>Task 6 - Products List</h2>
        <ProductList products={productList} />
      </section>
      
    </div>
  );
}

export default App;


