// Activity 13: PackingList moved into its own file (it uses state for sorting)
import { useState } from "react";
import Item from "./Item";

// Activity 10b & 11b(2): PackingList receives the functions and passes them down to Item
export default function PackingList({ items, onDeleteItem, onUpdateItem, onClearItems }) {
  // More Challenges 1: how the list is sorted
  const [sortBy, setSortBy] = useState("input");

  // Derived state: the sorted list is calculated from "items", not stored in state.
  // slice() makes a copy first, because sort() changes the array it is called on.
  let sortedItems = items;
  if (sortBy === "description") {
    sortedItems = items.slice().sort((a, b) => a.description.localeCompare(b.description));
  }
  if (sortBy === "packed") {
    sortedItems = items.slice().sort((a, b) => Number(a.packed) - Number(b.packed));
  }

  return (
    <div className="list">
      <ul>
        {sortedItems.map((item) => (
          // Activity 9b(3): the id of the item is set as the key
          <Item
            item={item}
            key={item.id}
            onDeleteItem={onDeleteItem}
            onUpdateItem={onUpdateItem}
          />
        ))}
      </ul>

      <div className="actions">
        {/* More Challenges 1: sort by input order, description or packed status */}
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="input">Sort by input order</option>
          <option value="description">Sort by description</option>
          <option value="packed">Sort by packed status</option>
        </select>
        {/* More Challenges 2: clear all items */}
        <button onClick={onClearItems}>Clear list</button>
      </div>
    </div>
  );
}
