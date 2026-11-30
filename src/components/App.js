import { useState } from "react";

// Activity 13: each component now lives in its own file and is imported here
import Logo from "./Logo";
import Form from "./Form";
import PackingList from "./PackingList";
import Stats from "./Stats";

function App() {
  // Activity 9a: state "items" lifted up from Form to App
  const [items, setItems] = useState([]);

  // Activity 9c: handleAddItems moved to App
  function handleAddItems(item) {
    setItems([...items, item]);
  }

  // Activity 10a(1): delete an item based on its id (filter keeps every other item)
  function handleDeleteItem(id) {
    setItems(items.filter((item) => item.id !== id));
  }

  // Activity 11a(1): flip the packed status of one item based on its id (map)
  function handleUpdateItem(id) {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }

  // More Challenges 2: clear all items (ask first, because it can't be undone)
  function handleClearItems() {
    if (items.length === 0) return;
    const confirmed = window.confirm("Are you sure you want to delete all items?");
    if (confirmed) setItems([]);
  }

  return (
    <div className="app">
      <Logo />
      {/* Activity 9c: pass handleAddItems to Form via prop */}
      <Form onAddItems={handleAddItems} />
      {/* Activity 9b(1), 10a(2), 11b(1): pass the state and functions to PackingList */}
      <PackingList
        items={items}
        onDeleteItem={handleDeleteItem}
        onUpdateItem={handleUpdateItem}
        onClearItems={handleClearItems}
      />
      {/* Activity 12a(1): pass the state "items" to Stats */}
      <Stats items={items} />
    </div>
  );
}

export default App;
