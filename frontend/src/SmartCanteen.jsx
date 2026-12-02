import API_BASE_URL from "./api";
import { useEffect, useState } from "react";
import "./SmartCanteen.css";

const API_URL = `${API_BASE_URL}/api/canteen`;

const defaultMenu = [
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
  const [menu, setMenu] = useState(defaultMenu);
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [lastOrder, setLastOrder] = useState(null);
  const [showOrder, setShowOrder] = useState(false);
  const [editingOrder, setEditingOrder] = useState(false);
  const [orderMessage, setOrderMessage] = useState("");
  const [menuLoading, setMenuLoading] = useState(true);
  const [savingOrder, setSavingOrder] = useState(false);

  const categories = ["All", "Breakfast", "Snacks", "Lunch", "Drinks"];

  // Load the food menu from the Java backend.
  useEffect(() => {
    async function loadMenu() {
      try {
        const response = await fetch(`${API_URL}/menu`);

        if (!response.ok) {
          throw new Error("Unable to load the food menu.");
        }

        const data = await response.json();
        setMenu(data);
      } catch (error) {
        setOrderMessage(
          "Could not connect to the canteen server. Showing the default menu. Please check that the backend is running.",
        );
      } finally {
        setMenuLoading(false);
      }
    }

    loadMenu();
  }, []);

  const filteredMenu =
    category === "All"
      ? menu
      : menu.filter((food) => food.category === category);

  const subtotal = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0,
  );

  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  function addToCart(food) {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === food.id);

      if (existing) {
        return currentCart.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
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
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function removeItem(id) {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id));
  }

  // Send a new order or an edited order to the Java backend.
  async function placeOrder() {
    if (cart.length === 0 || savingOrder) return;

    setSavingOrder(true);
    setOrderMessage("");

    const orderDate = editingOrder
      ? lastOrder.date
      : new Date().toLocaleString();

    const orderData = {
      items: cart.map((item) => ({ ...item })),
      subtotal,
      tax,
      total,
      date: orderDate,
    };

    try {
      const url = editingOrder
        ? `${API_URL}/orders/${lastOrder.id}`
        : `${API_URL}/orders`;

      const response = await fetch(url, {
        method: editingOrder ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not save your order.");
      }

      const savedOrder = {
        ...data,
        subtotal: Number(data.subtotal),
        tax: Number(data.tax),
        total: Number(data.total),
        date: data.date || orderDate,
        items: data.items.map((item) => ({
          ...item,
          price: Number(item.price),
          quantity: Number(item.quantity),
        })),
      };

      setLastOrder(savedOrder);
      setCart([]);
      setEditingOrder(false);
      setShowOrder(true);

      setOrderMessage(
        editingOrder
          ? "Your order has been updated successfully!"
          : "Your order has been placed successfully!",
      );
    } catch (error) {
      setOrderMessage(
        error.message || "Something went wrong. Please try again.",
      );
    } finally {
      setSavingOrder(false);
    }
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
                <strong>
                  ₹{(item.price * item.quantity).toFixed(2)}
                </strong>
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

          {menuLoading && <p>Loading food menu...</p>}

          {!menuLoading && (
            <div className="food-grid">
              {filteredMenu.map((food) => (
                <div className="food-card" key={food.id}>
                  <div className="food-emoji">{food.emoji}</div>
                  <h3>{food.name}</h3>
                  <p>{food.category}</p>
                  <strong>₹{food.price}</strong>
                  <button onClick={() => addToCart(food)}>
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          )}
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
            disabled={cart.length === 0 || savingOrder}
          >
            {savingOrder
              ? "Saving..."
              : editingOrder
                ? "Save Order Changes"
                : "Place Order"}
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
