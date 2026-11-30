// Activity 12a(2): Stats receives "items" as a prop
export default function Stats({ items }) {
  // Derived state: these are normal variables calculated from "items", not useState
  // Activity 12a(2): number of items
  const numItems = items.length;
  // Activity 12b(1): number of packed items (filter)
  const numPacked = items.filter((item) => item.packed).length;
  // Activity 12b(2): percentage packed (avoid dividing by 0 when the list is empty)
  const percentage = numItems === 0 ? 0 : Math.round((numPacked / numItems) * 100);

  return (
    <footer className="stats">
      <em>
        {/* Activity 12c: conditional rendering + template literals */}
        {percentage === 100
          ? "You got everything!"
          : `You have ${numItems} items in the list. You already packed ${numPacked} (${percentage}%).`}
      </em>
    </footer>
  );
}
