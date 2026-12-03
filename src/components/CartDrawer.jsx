
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "../context/CartContext.jsx";
import { formatPrice } from "../data/product.js";

const stateCityData = {
  "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Tirupati", "Nellore", "Kurnool"],
  "Arunachal Pradesh": ["Itanagar", "Naharlagun", "Pasighat"],
  Assam: ["Guwahati", "Dibrugarh", "Silchar", "Jorhat"],
  Bihar: ["Patna", "Gaya", "Muzaffarpur", "Bhagalpur"],
  Chhattisgarh: ["Raipur", "Bhilai", "Bilaspur", "Korba"],
  Goa: ["Panaji", "Margao", "Vasco da Gama"],
  Gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Gandhinagar", "Bhavnagar"],
  Haryana: ["Gurugram", "Faridabad", "Panipat", "Ambala", "Hisar"],
  "Himachal Pradesh": ["Shimla", "Manali", "Dharamshala", "Solan"],
  Jharkhand: ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro"],
  Karnataka: ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi", "Belagavi"],
  Kerala: ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur", "Kollam"],
  "Madhya Pradesh": ["Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain"],
  Maharashtra: [
    "Mumbai",
    "Pune",
    "Thane",
    "Navi Mumbai",
    "Nashik",
    "Nagpur",
    "Aurangabad",
    "Kolhapur",
    "Solapur",
    "Amravati",
  ],
  Manipur: ["Imphal"],
  Meghalaya: ["Shillong", "Tura"],
  Mizoram: ["Aizawl"],
  Nagaland: ["Kohima", "Dimapur"],
  Odisha: ["Bhubaneswar", "Cuttack", "Rourkela", "Puri"],
  Punjab: ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Mohali"],
  Rajasthan: ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Ajmer"],
  Sikkim: ["Gangtok"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Salem", "Tiruchirappalli"],
  Telangana: ["Hyderabad", "Warangal", "Karimnagar", "Nizamabad"],
  Tripura: ["Agartala"],
  "Uttar Pradesh": ["Lucknow", "Noida", "Agra", "Kanpur", "Varanasi", "Prayagraj", "Ghaziabad"],
  Uttarakhand: ["Dehradun", "Haridwar", "Haldwani", "Roorkee"],
  "West Bengal": ["Kolkata", "Howrah", "Durgapur", "Siliguri"],
  Delhi: ["New Delhi", "Delhi"],
  Chandigarh: ["Chandigarh"],
  "Jammu and Kashmir": ["Srinagar", "Jammu"],
  Ladakh: ["Leh", "Kargil"],
  Puducherry: ["Puducherry", "Karaikal"],
  "Andaman and Nicobar Islands": ["Port Blair"],
  "Dadra and Nagar Haveli and Daman and Diu": ["Daman", "Silvassa"],
  Lakshadweep: ["Kavaratti"],
};

export default function CartDrawer({ isOpen, onClose }) {
  const {
    cartItems,
    cartCount,
    cartTotal,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCart();

  const [view, setView] = useState("cart");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [order, setOrder] = useState(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const availableCities = formData.state
    ? stateCityData[formData.state] || []
    : [];

  const handleClose = () => {
    onClose();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "state" ? { city: "" } : {}),
    }));
  };

  const handleCheckout = () => {
    setView("checkout");
  };

  const handleBackToCart = () => {
    setView("cart");
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) return;

    const newOrder = {
      id: `ORD-${Date.now().toString().slice(-8)}`,
      items: [...cartItems],
      total: cartTotal,
      customer: { ...formData },
      paymentMethod,
      date: new Date().toLocaleDateString("en-IN"),
    };

    setOrder(newOrder);
    setView("success");
    clearCart();
  };

  const handleContinueShopping = () => {
    setView("cart");
    setOrder(null);
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
    });
    setPaymentMethod("cod");
    onClose();
  };

  const paymentLabels = {
    cod: "Cash on Delivery",
    upi: "UPI Payment (Demo)",
    card: "Credit / Debit Card (Demo)",
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="cart-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />

          <motion.aside
            className="cart-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            <div className="cart-drawer-header">
              <div>
                <p>
                  {view === "cart"
                    ? "YOUR SELECTION"
                    : view === "checkout"
                    ? "SECURE CHECKOUT"
                    : "ORDER CONFIRMED"}
                </p>

                <h2>
                  {view === "cart"
                    ? `Your Bag (${cartCount})`
                    : view === "checkout"
                    ? "Checkout"
                    : "Thank You!"}
                </h2>
              </div>

              <button onClick={handleClose}>CLOSE ×</button>
            </div>

            <div className="cart-drawer-content">
              {view === "cart" && (
                <>
                  {cartItems.length === 0 ? (
                    <div className="empty-cart">
                      <h3>Your bag is empty.</h3>
                      <p>Discover something you'll love.</p>

                      <button onClick={handleClose}>
                        CONTINUE SHOPPING
                      </button>
                    </div>
                  ) : (
                    cartItems.map((item) => (
                      <div className="cart-item" key={item.id}>
                        <img src={item.image} alt={item.name} />

                        <div className="cart-item-details">
                          <p>{item.brand}</p>
                          <h3>{item.name}</h3>
                          <strong>{formatPrice(item.price)}</strong>

                          <div className="cart-item-actions">
                            <div className="quantity-control">
                              <button
                                onClick={() =>
                                  updateQuantity(item.id, "decrease")
                                }
                              >
                                −
                              </button>

                              <span>{item.quantity}</span>

                              <button
                                onClick={() =>
                                  updateQuantity(item.id, "increase")
                                }
                              >
                                +
                              </button>
                            </div>

                            <button
                              className="remove-cart-item"
                              onClick={() => removeFromCart(item.id)}
                            >
                              REMOVE
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </>
              )}

              {view === "checkout" && (
                <form
                  id="checkout-form"
                  className="checkout-form"
                  onSubmit={handlePlaceOrder}
                >
                  <button
                    type="button"
                    className="checkout-back-button"
                    onClick={handleBackToCart}
                  >
                    ← BACK TO BAG
                  </button>

                  <div className="checkout-section">
                    <span className="checkout-step">01</span>
                    <div>
                      <h3>Delivery information</h3>
                      <p>Where should we deliver your order?</p>
                    </div>
                  </div>

                  <div className="checkout-fields">
                    <label>
                      Full name
                      <input
                        type="text"
                        name="fullName"
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        required
                        autoComplete="name"
                      />
                    </label>

                    <label>
                      Email address
                      <input
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        autoComplete="email"
                      />
                    </label>

                    <label>
                      Mobile number
                      <input
                        type="tel"
                        name="phone"
                        placeholder="10-digit mobile number"
                        value={formData.phone}
                        onChange={handleInputChange}
                        pattern="[6-9][0-9]{9}"
                        title="Enter a valid 10-digit Indian mobile number"
                        required
                        autoComplete="tel"
                      />
                    </label>

                    <label>
                      Full address
                      <textarea
                        name="address"
                        placeholder="House no., street, area..."
                        value={formData.address}
                        onChange={handleInputChange}
                        rows="3"
                        required
                        autoComplete="street-address"
                      />
                    </label>

                    <div className="checkout-field-row">
                      <label>
                        State
                        <select
                          name="state"
                          value={formData.state}
                          onChange={handleInputChange}
                          required
                          autoComplete="address-level1"
                        >
                          <option value="">Select State</option>

                          {Object.keys(stateCityData)
                            .sort()
                            .map((state) => (
                              <option key={state} value={state}>
                                {state}
                              </option>
                            ))}
                        </select>
                      </label>

                      <label>
                        City
                        <select
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          required
                          disabled={!formData.state}
                          autoComplete="address-level2"
                        >
                          <option value="">
                            {formData.state
                              ? "Select City"
                              : "Select State First"}
                          </option>

                          {availableCities.map((city) => (
                            <option key={city} value={city}>
                              {city}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <label>
                      PIN code
                      <input
                        type="text"
                        name="pincode"
                        placeholder="6-digit PIN code"
                        value={formData.pincode}
                        onChange={handleInputChange}
                        pattern="[0-9]{6}"
                        title="Enter a valid 6-digit PIN code"
                        required
                        autoComplete="postal-code"
                      />
                    </label>
                  </div>

                  <div className="checkout-divider" />

                  <div className="checkout-section">
                    <span className="checkout-step">02</span>
                    <div>
                      <h3>Payment method</h3>
                      <p>Choose how you want to pay</p>
                    </div>
                  </div>

                  <div className="payment-options">
                    <label
                      className={`payment-option ${
                        paymentMethod === "cod" ? "selected" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value="cod"
                        checked={paymentMethod === "cod"}
                        onChange={() => setPaymentMethod("cod")}
                      />
                      <span>
                        <strong>Cash on Delivery</strong>
                        <small>Pay when your order arrives</small>
                      </span>
                    </label>

                    <label
                      className={`payment-option ${
                        paymentMethod === "upi" ? "selected" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value="upi"
                        checked={paymentMethod === "upi"}
                        onChange={() => setPaymentMethod("upi")}
                      />
                      <span>
                        <strong>UPI Payment</strong>
                        <small>Demo selection only</small>
                      </span>
                    </label>

                    <label
                      className={`payment-option ${
                        paymentMethod === "card" ? "selected" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value="card"
                        checked={paymentMethod === "card"}
                        onChange={() => setPaymentMethod("card")}
                      />
                      <span>
                        <strong>Credit / Debit Card</strong>
                        <small>Demo selection only</small>
                      </span>
                    </label>
                  </div>

                  <div className="checkout-divider" />

                  <div className="checkout-section">
                    <span className="checkout-step">03</span>
                    <div>
                      <h3>Order summary</h3>
                      <p>{cartCount} items in your bag</p>
                    </div>
                  </div>

                  <div className="checkout-summary">
                    {cartItems.map((item) => (
                      <div className="checkout-summary-item" key={item.id}>
                        <span>
                          {item.name} × {item.quantity}
                        </span>
                        <strong>
                          {formatPrice(item.price * item.quantity)}
                        </strong>
                      </div>
                    ))}

                    <div className="checkout-summary-item">
                      <span>Shipping</span>
                      <strong>FREE</strong>
                    </div>

                    <div className="checkout-total">
                      <span>Total amount</span>
                      <strong>{formatPrice(cartTotal)}</strong>
                    </div>
                  </div>
                </form>
              )}

              {view === "success" && order && (
                <motion.div
                  className="order-success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="success-mark">✓</div>

                  <p className="success-eyebrow">
                    ORDER PLACED SUCCESSFULLY
                  </p>

                  <h3>Your order is confirmed!</h3>

                  <p className="success-description">
                    Thank you for shopping with us. Your demo order has been
                    recorded on this screen.
                  </p>

                  <div className="order-detail-card">
                    <div>
                      <span>ORDER ID</span>
                      <strong>{order.id}</strong>
                    </div>

                    <div>
                      <span>ORDER DATE</span>
                      <strong>{order.date}</strong>
                    </div>

                    <div>
                      <span>PAYMENT METHOD</span>
                      <strong>{paymentLabels[order.paymentMethod]}</strong>
                    </div>

                    <div>
                      <span>ORDER TOTAL</span>
                      <strong>{formatPrice(order.total)}</strong>
                    </div>
                  </div>

                  <div className="success-delivery">
                    <p>DELIVERY ADDRESS</p>
                    <strong>{order.customer.fullName}</strong>
                    <span>{order.customer.address}</span>
                    <span>
                      {order.customer.city}, {order.customer.state} -{" "}
                      {order.customer.pincode}
                    </span>
                    <span>{order.customer.phone}</span>
                  </div>

                  <div className="success-items">
                    <h4>YOUR ITEMS</h4>

                    {order.items.map((item) => (
                      <div key={item.id}>
                        <span>
                          {item.name} × {item.quantity}
                        </span>
                        <strong>
                          {formatPrice(item.price * item.quantity)}
                        </strong>
                      </div>
                    ))}
                  </div>

                  <button
                    className="success-continue-button"
                    onClick={handleContinueShopping}
                  >
                    CONTINUE SHOPPING →
                  </button>
                </motion.div>
              )}
            </div>

            {view === "cart" && cartItems.length > 0 && (
              <div className="cart-drawer-footer">
                <div className="cart-subtotal">
                  <span>SUBTOTAL</span>
                  <strong>{formatPrice(cartTotal)}</strong>
                </div>

                <p>Shipping is free on this demo order.</p>

                <button
                  className="checkout-button"
                  onClick={handleCheckout}
                >
                  CONTINUE TO CHECKOUT
                </button>

                <button
                  className="continue-shopping"
                  onClick={handleClose}
                >
                  CONTINUE SHOPPING
                </button>
              </div>
            )}

            {view === "checkout" && (
              <div className="cart-drawer-footer checkout-footer">
                <div className="cart-subtotal">
                  <span>TOTAL PAYABLE</span>
                  <strong>{formatPrice(cartTotal)}</strong>
                </div>

                <button
                  className="checkout-button"
                  type="submit"
                  form="checkout-form"
                  disabled={cartItems.length === 0}
                >
                  PLACE ORDER · {formatPrice(cartTotal)}
                </button>

                <p className="demo-payment-note">
                  Demo checkout only. No real payment will be collected.
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
