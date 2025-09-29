
import { useSelector } from "react-redux";

export default function Cart() {
  const cart = useSelector((state) => state.cart);

  if (cart.length === 0) return <h2>Cart is empty</h2>;

  return (
    <div>
      <h2>Shopping Cart</h2>
      <ul>
        {cart.map((item, index) => (
          <li key={index}>
            <strong>{item.title}</strong> - ${item.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
