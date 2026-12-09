import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { CartList } from "./CartList";
import { CartSummary } from "./CartSummary";
import "./Cart.css";

export const CartView = () => {
  const { cart } = useCart();
  const navigate = useNavigate();
  return (
    <section className="cart-container">
      <h1>Tu carrito de compras</h1>
      {cart.length ? (
        <>
          <CartList />
          <CartSummary />
        </>
      ) : (
        <>
          <p>El carrito esta vacío</p>
          <button type="button" onClick={() => navigate(-1)}>
            Volver
          </button>
        </>
      )}
    </section>
  );
};
