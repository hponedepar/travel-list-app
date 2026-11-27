import { useState } from "react";

function Logo() {
  return <h1>My Travel List</h1>;
}

// Activity 9d: Form takes in the prop and uses it instead of handleAddItems
function Form({ onAddItems }) {
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);

  function handleSubmit(e) {
    e.preventDefault();

    // Activity 8c: description must not be empty
    if (!description) return;

    // Activity 8c(1): create a new item based on the user input
    const newItem = {
      id: Date.now(),
      description: description,
      quantity: quantity,
      packed: false,
    };

    // Activity 9d: call the function received via prop
    onAddItems(newItem);

    // Activity 8c(3): set description and quantity back to the default values
    setDescription("");
    setQuantity(1);
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need to pack?</h3>
      <select
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
      >
        <option value={1}>1</option>
        <option value={2}>2</option>
        <option value={3}>3</option>
      </select>
      <input
        type="text"
        placeholder="Item..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button>add</button>
    </form>
  );
}

function Item({ item }) {
  return (
    <li style={item.packed ? { textDecoration: "line-through" } : {}}>
      {item.description} ({item.quantity})
    </li>
  );
}

// Activity 9b(2): PackingList uses the "items" prop (initialItems removed)
function PackingList({ items }) {
  return (
    <div className="list">
      <ul>
        {items.map((item) => (
          // Activity 9b(3): the id of the item is set as the key
          <Item item={item} key={item.id} />
        ))}
      </ul>
    </div>
  );
}

function Stats() {
  return (
    <footer className="stats">
      <em>You have X items in the list. You already packed Y (Z%).</em>
    </footer>
  );
}

function App() {
  // Activity 9a: state "items" lifted up from Form to App
  const [items, setItems] = useState([]);

  // Activity 9c: handleAddItems moved to App
  function handleAddItems(item) {
    setItems([...items, item]);
  }

  return (
    <div className="app">
      <Logo />
      {/* Activity 9c: pass handleAddItems to Form via prop */}
      <Form onAddItems={handleAddItems} />
      {/* Activity 9b(1): pass the state "items" to PackingList via prop */}
      <PackingList items={items} />
      <Stats />
    </div>
  );
}

export default App;
