export default function CartItem({ item, dispatch }) {
  return (
    <div className="cart-item">
      <span>{item.title}</span>

      <input
        type="number"
        min="1"
        max={item.stock}
        value={item.qty}
        onChange={e =>
          dispatch({
            type: "UPDATE_QTY",
            payload: {
              id: item.id,
              qty: Number(e.target.value)
            }
          })
        }
      />

      <button
        onClick={() =>
          dispatch({ type: "REMOVE", payload: item.id })
        }
      >
        Remove
      </button>
    </div>
  );
}
