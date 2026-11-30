// Activity 13: Form moved into its own file (it uses state, so useState is imported here)
import { useState } from "react";

// Activity 9d: Form takes in the prop and uses it instead of handleAddItems
export default function Form({ onAddItems }) {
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
