import { useState } from "react";
import "./styles.css";

export default function App() {
  const [products, setProducts] = useState([
    { id: 1, name: "Молоко", bought: false },
    { id: 2, name: "Хлеб", bought: false },
    { id: 3, name: "Яйца", bought: false },
  ]);

  const [filter, setFilter] = useState("all");

  const toggleBought = (id) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id
          ? { ...product, bought: !product.bought }
          : product
      )
    );
  };

  const filteredProducts = products.filter((product) => {
    if (filter === "bought") return product.bought;
    if (filter === "notBought") return !product.bought;
    return true;
  });

  return (
    <div className="app">
      <h1>Список покупок</h1>

      <div className="filters">
        <button onClick={() => setFilter("all")}>Все</button>
        <button onClick={() => setFilter("bought")}>Купленные</button>
        <button onClick={() => setFilter("notBought")}>Не купленные</button>
      </div>

      <ul>
        {filteredProducts.map((product) => (
          <li
            key={product.id}
            className={product.bought ? "bought" : ""}
          >
            {product.name}

            <button onClick={() => toggleBought(product.id)}>
              {product.bought ? "Не куплено" : "Куплено"}
            </button>

            {product.bought && (
              <span className="badge">✔ Куплено</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}