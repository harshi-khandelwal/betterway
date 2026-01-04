import CartItem from "./CartItem";

export default function Cart({ cart, dispatch }) {
  if (!cart.length) return <p>Cart is empty</p>;

  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  //total price upto two decimal value 
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0).toFixed(2);


  return (
    <div className="cart">
      <h2>Cart</h2>

      {cart.map(item => (
        <CartItem key={item.id} item={item} dispatch={dispatch} />
      ))}

      <div className="cart-summary">
        <p>Total items: {totalItems}</p>
        <p>Total price: ₹{totalPrice}</p>
        </div>

    </div>
  );
}
