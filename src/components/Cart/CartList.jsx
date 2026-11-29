import { useCart } from "../../context/CartContext";
import { CartItem } from "./CartItem";

export const CartList = () => {
  const { cart } = useCart();
  console.log("Productos del carrito:", cart.map((element)=>({
   name: element.name,
   id: element.id,    

  }))
);
  return (
    <div className="cart-items-container">
      {cart.map((element) => (
        <CartItem item={element} key={element.id} />
      ))}
    </div>
  );
};