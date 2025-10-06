
import { useState } from "react";
import { products } from "./products";
import ProductList from "./components/ProductList";


function App() {
  const [cartCount, setCartCount] = useState(0);
  const [search, setSearch] = useState("");

  const addToCart = () => setCartCount(cartCount + 1);

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ padding: 16 }}>
      <h2 style={{fontSize: "2.5rem"}}>🛒 Product Store — Cart: {cartCount}</h2>

      <input style={{display:"block", width: "60%", padding: 15 , fontSize: 18}}type ="" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)}/>
      <ProductList products={filtered} addToCart={addToCart} />
    </div>
  );
}

export default App;