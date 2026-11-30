// Activity 10c(1) & 11c(2): Item receives the delete and update functions as props
export default function Item({ item, onDeleteItem, onUpdateItem }) {
  return (
    <li>
      {/* Activity 11c(1)(3): controlled checkbox.
          Its value comes from item.packed, and changing it calls onUpdateItem */}
      <input
        type="checkbox"
        checked={item.packed}
        onChange={() => onUpdateItem(item.id)}
      />
      <span style={item.packed ? { textDecoration: "line-through" } : {}}>
        {item.description} ({item.quantity})
      </span>
      {/* Activity 10c(2)(3): button that deletes this item when clicked */}
      <button onClick={() => onDeleteItem(item.id)}>❌</button>
    </li>
  );
}
