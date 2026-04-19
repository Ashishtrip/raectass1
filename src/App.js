import './App.css';

// Task 5 - User Card Component
function UserCard(props) {
  return (
    <div style={{border: '1px solid gray', padding: '15px', margin: '10px', borderRadius: '5px'}}>
      <h3>{props.name}</h3>
      <p>Age: {props.age}</p>
      <p>Email: {props.email}</p>
    </div>
  );
}

// Task 6 - Product Item (child)
function ProductItem(props) {
  return (
    <li style={{padding: '10px', backgroundColor: '#f0f0f0', margin: '5px 0'}}>
      {props.name} costs ${props.price}
    </li>
  );
}

// Task 6 - Product List (parent)
function ProductList(props) {
  const listItems = props.products.map(product =>
    <ProductItem 
      name={product.name} 
      price={product.price} 
      key={product.id} />
  );
  return (
    <ul style={{listStyleType: 'none', padding: 0}}>
      {listItems}
    </ul>
  );
}

function App() {
  // Task 1 data
  var myName = 'ashish';
  var myProfession = 'student';
  var myHobby = 'consuming podcast';
  
  // Task 3
  var message = 'Hello, World from Ashish!';
  
  // Task 2
  var now = new Date();
  
  // Task 4 - simple list
  var stories = [
    {title: 'React is great', url: 'reactjs.org', author: 'me', num_comments: 10, points: 100, objectID: 0},
    {title: 'Learning JSX', url: 'reactjs.org/docs', author: 'ashish', num_comments: 5, points: 50, objectID: 1},
    {title: 'First Component', url: 'reactjs.org/tutorial', author: 'student', num_comments: 3, points: 20, objectID: 2}
  ];
  
  // Task 6 products
  var productList = [
    {id: 1, name: 'book', price: 10},
    {id: 2, name: 'pen', price: 1},
    {id: 3, name: 'notebook', price: 5}
  ];

  return (
    <div style={{padding: '20px', fontFamily: 'Arial'}}>
      
      <h1>My React Tasks - by Ashish (beginner)</h1>
      
      {/* Task 1: Personal Info with JSX */}
      <div style={{margin: '20px 0', padding: '20px', border: '2px solid blue'}}>
        <h2>Task 1 - My Info</h2>
        <h3>{myName}</h3>
        <p>I am {myProfession}</p>
        <p>I like {myHobby}</p>
      </div>
      
      {/* Task 2: Date Time */}
      <div style={{margin: '20px 0', padding: '20px', border: '2px solid green'}}>
        <h2>Task 2 - Current Time</h2>
        <p>{now.toLocaleString()}</p>
      </div>
      
      {/* Task 3: Dynamic Greeting */}
      <div style={{margin: '20px 0', padding: '20px', border: '2px solid orange'}}>
        <h2>Task 3 - Greeting</h2>
        <h3>{message}</h3>
      </div>
      
      {/* Task 4: List with map */}
      <div style={{margin: '20px 0', padding: '20px', border: '2px solid purple'}}>
        <h2>Task 4 - List with map()</h2>
        <table style={{borderCollapse: 'collapse', width: '100%'}}>
          <thead>
            <tr style={{backgroundColor: '#ddd'}}>
              <th style={{border: '1px solid black', padding: '10px'}}>Title</th>
              <th style={{border: '1px solid black', padding: '10px'}}>URL</th>
              <th style={{border: '1px solid black', padding: '10px'}}>Author</th>
              <th style={{border: '1px solid black', padding: '10px'}}>Comments</th>
              <th style={{border: '1px solid black', padding: '10px'}}>Points</th>
            </tr>
          </thead>
          <tbody>
            {stories.map(function(story) {
              return (
                <tr key={story.objectID}>
                  <td style={{border: '1px solid black', padding: '10px'}}>
                    <a href={story.url} target="_blank">{story.title}</a>
                  </td>
                  <td style={{border: '1px solid black', padding: '10px'}}>{story.url}</td>
                  <td style={{border: '1px solid black', padding: '10px'}}>{story.author}</td>
                  <td style={{border: '1px solid black', padding: '10px'}}>{story.num_comments}</td>
                  <td style={{border: '1px solid black', padding: '10px'}}>{story.points}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      
      {/* Task 5: UserCard */}
      <div style={{margin: '20px 0', padding: '20px', border: '2px solid red'}}>
        <h2>Task 5 - User Card with Props</h2>
        <UserCard name="Ashish" age="20" email="ashish@example.com" />
        <UserCard name="Friend" age="21" email="friend@example.com" />
      </div>
      
      {/* Task 6: Product List */}
      <div style={{margin: '20px 0', padding: '20px', border: '2px solid brown'}}>
        <h2>Task 6 - Products Parent Child</h2>
        <ProductList products={productList} />
      </div>
      
    </div>
  );
}

export default App;

