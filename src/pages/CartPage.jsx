import { useEffect, useState } from "react";
import { getCart, updateCart } from "../services/api";

function CartPage() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const data = await getCart();
        setCart(data);
      } catch (error) {
        console.error("Error fetching cart:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  const handleQuantityChange = (productId, quantity) => {
    const updatedProducts = cart.products.map((item) =>
      item.productId === productId
        ? { ...item, quantity: Number(quantity) }
        : item
    );

    setCart({
      ...cart,
      products: updatedProducts,
    });
  };

  const handleSaveCart = async () => {
    try {
      const updatedCart = await updateCart(cart.id, cart);

      setCart(updatedCart);

      alert("Cart updated successfully");
    } catch (error) {
      console.error("Error updating cart:", error);
    }
  };

  if (loading) {
    return <h2>Loading cart...</h2>;
  }

  return (
    <div>
      <h1>Cart Page</h1>

      {cart.products.map((item) => (
        <div
          key={item.productId}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "10px",
          }}
        >
          <h3>Product ID: {item.productId}</h3>

          <input
            type="number"
            value={item.quantity}
            onChange={(e) =>
              handleQuantityChange(item.productId, e.target.value)
            }
          />
        </div>
      ))}

      <button onClick={handleSaveCart}>Save Cart</button>
    </div>
  );
}

export default CartPage;
