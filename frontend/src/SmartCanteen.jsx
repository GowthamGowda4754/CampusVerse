import { useState } from "react";
import "./SmartCanteen.css";

const foodMenu = [
  { id: 1, name: "Veg Burger", category: "Snacks", price: 60, emoji: "🍔" },
  { id: 2, name: "Masala Dosa", category: "Breakfast", price: 50, emoji: "🥞" },
  { id: 3, name: "Veg Sandwich", category: "Snacks", price: 45, emoji: "🥪" },
  { id: 4, name: "Veg Fried Rice", category: "Lunch", price: 90, emoji: "🍚" },
  { id: 5, name: "Paneer Roll", category: "Snacks", price: 70, emoji: "🌯" },
  { id: 6, name: "Tea", category: "Drinks", price: 15, emoji: "☕" },
  { id: 7, name: "Fresh Juice", category: "Drinks", price: 40, emoji: "🧃" },
  { id: 8, name: "Idli Vada", category: "Breakfast", price: 40, emoji: "🍽️" },
];

export default function SmartCanteen() {
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [lastOrder, setLastOrder] = useState(null);
  const [showOrder, setShowOrder] = useState(false);
  const [editingOrder, setEditingOrder] = useState(false);
  const [orderMessage, setOrderMessage] = useState("");

  const categories = ["All", "Breakfast", "Snacks", "Lunch", "Drinks"];

  const filteredMenu =
    category === "All"
      ? foodMenu
      : foodMenu.filter((food) => food.category === category);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  function addToCart(food) {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === food.id);

      if (existing) {
        return currentCart.map((item) =>
          item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [...currentCart, { ...food, quantity: 1 }];
    });
    setOrderMessage("");
  }

  function changeQuantity(id, amount) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + amount } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function removeItem(id) {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id));
  }

  function placeOrder() {
    if (cart.length === 0) return;

    const updatedOrder = {
      id: lastOrder?.id || `ORD-${Date.now().toString().slice(-6)}`,
      items: cart.map((item) => ({ ...item })),
      subtotal,
      tax,
      total,
      date: editingOrder ? lastOrder.date : new Date().toLocaleString(),
      status: "Order placed",
    };

    setLastOrder(updatedOrder);
    setCart([]);
    setEditingOrder(false);
    setShowOrder(true);
    setOrderMessage(
      editingOrder
        ? "Your order has been updated successfully!"
        : "Your order has been placed successfully!",
    );
  }

  function editOrder() {
    if (!lastOrder) return;

    setCart(lastOrder.items.map((item) => ({ ...item })));
    setEditingOrder(true);
    setShowOrder(false);
    setOrderMessage("Edit your items and save your changes.");
  }

  function cancelEditing() {
    setCart([]);
    setEditingOrder(false);
    setShowOrder(true);
    setOrderMessage(
      "Changes were cancelled. Your previous order is unchanged.",
    );
  }

  return (
    <div className="canteen-page">
      <div className="canteen-banner">
        <div>
          <p className="canteen-label">CAMPUSVERSE SMART SYSTEM</p>
          <h1>Smart Canteen 🍽️</h1>
          <p>Choose your food, manage your cart and place your order.</p>
        </div>
      </div>

      {orderMessage && <div className="canteen-message">{orderMessage}</div>}

      {lastOrder && !editingOrder && (
        <section className="last-order">
          <div>
            <h2>My Order</h2>
            <p>Order ID: {lastOrder.id}</p>
            <p>Status: {lastOrder.status}</p>
            <p>Total: ₹{lastOrder.total.toFixed(2)}</p>
          </div>

          <div className="order-actions">
            <button
              className="view-order-button"
              onClick={() => setShowOrder(!showOrder)}
            >
              {showOrder ? "Hide Order" : "View Order"}
            </button>

            <button className="edit-order-button" onClick={editOrder}>
              Edit Order
            </button>
          </div>
        </section>
      )}

      {showOrder && lastOrder && !editingOrder && (
        <section className="order-details">
          <h2>Order Details</h2>
          <p>
            <strong>Order ID:</strong> {lastOrder.id}
          </p>
          <p>
            <strong>Order Date:</strong> {lastOrder.date}
          </p>

          <div className="order-detail-list">
            {lastOrder.items.map((item) => (
              <div className="order-detail-item" key={item.id}>
                <span>
                  {item.emoji} {item.name} × {item.quantity}
                </span>
                <strong>₹{(item.price * item.quantity).toFixed(2)}</strong>
              </div>
            ))}
          </div>

          <div className="bill-summary">
            <p>Subtotal: ₹{lastOrder.subtotal.toFixed(2)}</p>
            <p>Tax (5%): ₹{lastOrder.tax.toFixed(2)}</p>
            <h3>Total: ₹{lastOrder.total.toFixed(2)}</h3>
          </div>
        </section>
      )}

      <div className="canteen-layout">
        <section className="menu-section">
          <h2>Food Menu</h2>

          <div className="category-filters">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="food-grid">
            {filteredMenu.map((food) => (
              <div className="food-card" key={food.id}>
                <div className="food-emoji">{food.emoji}</div>
                <h3>{food.name}</h3>
                <p>{food.category}</p>
                <strong>₹{food.price}</strong>
                <button onClick={() => addToCart(food)}>Add to Cart</button>
              </div>
            ))}
          </div>
        </section>

        <aside className="cart-panel">
          <h2>{editingOrder ? "Edit Your Order" : "Your Cart"} 🛒</h2>

          {cart.length === 0 ? (
            <p className="empty-cart">Your cart is empty.</p>
          ) : (
            <div className="cart-items">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div>
                    <strong>
                      {item.emoji} {item.name}
                    </strong>
                    <p>₹{item.price} each</p>
                  </div>

                  <div className="quantity-controls">
                    <button onClick={() => changeQuantity(item.id, -1)}>
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => changeQuantity(item.id, 1)}>
                      +
                    </button>
                  </div>

                  <button
                    className="remove-item-button"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="bill-summary">
            <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
            <p>Tax (5%): ₹{tax.toFixed(2)}</p>
            <h3>Total: ₹{total.toFixed(2)}</h3>
          </div>

          <button
            className="place-order-button"
            onClick={placeOrder}
            disabled={cart.length === 0}
          >
            {editingOrder ? "Save Order Changes" : "Place Order"}
          </button>

          {editingOrder && (
            <button className="cancel-edit-button" onClick={cancelEditing}>
              Cancel Editing
            </button>
          )}
        </aside>
      </div>
    </div>
  );
}
