import { useState } from "react";

export default function Dashboard() {
  const [role] = useState("ADMIN"); // change to "STAFF" to test
  const [items, setItems] = useState([
    { id: 1, name: "Item A", quantity: 15 },
    { id: 2, name: "Item B", quantity: 5 },
    { id: 3, name: "Item C", quantity: 0 },
  ]);

  const [newItem, setNewItem] = useState("");
  const [newQty, setNewQty] = useState(0);

  const getStatus = (qty: number) => {
    if (qty > 10) return "In Stock";
    if (qty > 0) return "Low Stock";
    return "Out of Stock";
  };

  const createItem = () => {
    if (!newItem || newQty < 0) return alert("Invalid input");

    const newData = {
      id: Date.now(),
      name: newItem,
      quantity: newQty,
    };

    setItems([...items, newData]);
    setNewItem("");
    setNewQty(0);
  };

  const stockIn = (id: number) => {
    setItems(items.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ));
  };

  const stockOut = (id: number) => {
    setItems(items.map(item =>
      item.id === id && item.quantity > 0
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Inventory Dashboard</h1>

      {/* ADMIN ONLY */}
      {role === "ADMIN" && (
        <div className="mb-4 flex gap-2">
          <input
            placeholder="Item name"
            className="border p-2 rounded"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
          />
          <input
            type="number"
            placeholder="Qty"
            className="border p-2 rounded w-20"
            value={newQty}
            onChange={(e) => setNewQty(Number(e.target.value))}
          />
          <button
            onClick={createItem}
            className="bg-green-500 text-white px-4 rounded"
          >
            Create
          </button>
        </div>
      )}

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">Item</th>
            <th className="p-2">Qty</th>
            <th className="p-2">Status</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="text-center border-t">
              <td className="p-2">{item.name}</td>
              <td className="p-2">{item.quantity}</td>
              <td className="p-2">{getStatus(item.quantity)}</td>

              <td className="p-2 flex justify-center gap-2">
                {role === "ADMIN" && (
                  <>
                    <button
                      onClick={() => stockIn(item.id)}
                      className="bg-blue-500 text-white px-2 rounded"
                    >
                      + Add
                    </button>

                    <button
                      onClick={() => stockOut(item.id)}
                      className="bg-red-500 text-white px-2 rounded"
                    >
                      - Use
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}