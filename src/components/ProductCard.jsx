export default function ProductCard({ product, dispatch, cart }) {
  const cartItem = cart.find(i => i.id === product.id);
  const remainingStock = product.stock - (cartItem?.qty || 0);
  const outOfStock = remainingStock === 0;

  return (
    <div className="card">
      {/* product name, category, price , in stock or out */}
      <h3>{product.title}</h3>
      <p className="category">{product.category}</p>
      <p className="price">₹{product.price}</p>
      <p className={`stock ${outOfStock ? "out" : ""}`}>
      {outOfStock ? "Out of stock" : "In stock"}
     </p>

{/* after out of stock disable the button */}
      <button
        disabled={outOfStock}
        onClick={() =>
          dispatch({ type: "ADD", payload: product })
        }
      >
        Add to Cart
      </button>
    </div>
  );
}
