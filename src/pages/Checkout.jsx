import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const initial = { name: '', email: '', phone: '', address: '', city: '', state: '', pin: '' };

export default function Checkout() {
  const { cart, subtotal, hasDigitalItems, clearCart } = useCart();
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [paymentMethod, setPaymentMethod] = useState(hasDigitalItems ? 'online' : 'cod');
  const navigate = useNavigate();

  if (!cart.length) {
    return (
      <main className="container empty-state">
        <h2>Your cart is empty.</h2>
        <Link className="btn btn-primary" to="/products">Browse games</Link>
      </main>
    );
  }

  const update = (event) => {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
    setErrors(current => ({ ...current, [name]: '' }));
    setSubmitError('');
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Enter your full name.';
    if (!/^[^\s@]+@[^.\s@]+(?:\.[^.\s@]+)+$/.test(form.email)) next.email = 'Enter a valid email address.';
    if (!/^[6-9]\d{9}$/.test(form.phone)) next.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (form.address.trim().length < 8) next.address = 'Enter a complete delivery address.';
    if (form.city.trim().length < 2) next.city = 'Enter your city.';
    if (!form.state.trim()) next.state = 'Enter your state.';
    if (!/^\d{6}$/.test(form.pin)) next.pin = 'Enter a valid 6-digit PIN code.';
    return next;
  };

  const placeOrder = (event) => {
    event.preventDefault();

    // Frontend-only demo: no real payment transaction is processed.
    if (hasDigitalItems && paymentMethod === 'cod') {
      setSubmitError('Cash on Delivery is available for physical products only. Select Online Payment for a cart containing digital products.');
      return;
    }

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setSubmitError('Please correct the highlighted fields.');
      return;
    }

    const order = {
      orderId: `GV${Date.now().toString().slice(-8)}`,
      date: new Date().toLocaleString('en-IN'),
      customer: form,
      items: cart.map(({ id, title, category, format, price, quantity }) => ({
        id, title, category, format, price, quantity
      })),
      subtotal,
      delivery: 0,
      total: subtotal,
      payment: paymentMethod === 'online' ? 'Online Payment (Demo)' : 'Cash on Delivery',
      paymentStatus: paymentMethod === 'online' ? 'Simulated successfully — no real payment was processed' : 'Pay on delivery'
    };

    sessionStorage.setItem('gamevault_latest_order', JSON.stringify(order));
    clearCart();
    navigate('/order-confirmation', { replace: true });
  };

  const field = (name, label, placeholder, type = 'text') => (
    <label className="form-field" key={name}>
      <span>{label} <b>*</b></span>
      <input
        name={name}
        type={type}
        value={form[name]}
        onChange={update}
        placeholder={placeholder}
        className={errors[name] ? 'input-error' : ''}
      />
      {errors[name] && <small>{errors[name]}</small>}
    </label>
  );

  return (
    <main className="container page-shell">
      <div className="page-title-row">
        <div>
          <span className="eyebrow">ALMOST THERE</span>
          <h1>Secure <em>checkout.</em></h1>
          <p>Enter your delivery details to place your order.</p>
        </div>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={placeOrder} noValidate>
          <section className="form-section">
            <div className="form-section-title">
              <span>01</span>
              <div><h2>Contact information</h2><p>How can we reach you?</p></div>
            </div>
            <div className="form-grid">
              {field('name', 'Full name', 'Your full name')}
              {field('email', 'Email address', 'you@example.com', 'email')}
              {field('phone', 'Mobile number', '10-digit mobile number', 'tel')}
            </div>
          </section>

          <section className="form-section">
            <div className="form-section-title">
              <span>02</span>
              <div><h2>Shipping address</h2><p>Where should we deliver your games?</p></div>
            </div>
            <div className="form-grid">
              {field('address', 'Street address', 'Flat, building, street and area')}
              {field('city', 'City', 'Your city')}
              {field('state', 'State', 'Your state')}
              {field('pin', 'PIN code', '6-digit PIN code')}
            </div>
          </section>

          <section className="form-section">
            <div className="form-section-title">
              <span>03</span>
              <div><h2>Payment method</h2><p>Choose how you want to complete this demo order.</p></div>
            </div>
            <div className="payment-method-list">
              <label className={`payment-option payment-choice ${paymentMethod === 'cod' ? 'selected' : ''} ${hasDigitalItems ? 'disabled' : ''}`}>
                <input type="radio" name="paymentMethod" value="cod" checked={paymentMethod === 'cod'} disabled={hasDigitalItems} onChange={() => setPaymentMethod('cod')} />
                <div>
                  <strong>Cash on Delivery</strong>
                  <small>{hasDigitalItems ? 'Unavailable when your cart contains digital products.' : 'Pay when your physical order arrives.'}</small>
                </div>
                {paymentMethod === 'cod' && <b>SELECTED</b>}
              </label>
              <label className={`payment-option payment-choice ${paymentMethod === 'online' ? 'selected' : ''}`}>
                <input type="radio" name="paymentMethod" value="online" checked={paymentMethod === 'online'} onChange={() => setPaymentMethod('online')} />
                <div>
                  <strong>Online Payment</strong>
                  <small>UPI · Cards · Net banking (demo simulation only)</small>
                </div>
                {paymentMethod === 'online' && <b>SELECTED</b>}
              </label>
            </div>
            {paymentMethod === 'online' && (
              <div className="notice notice-info">Demo mode: clicking the button will simulate a successful payment. No payment gateway is connected and no money will be charged.</div>
            )}
            {hasDigitalItems && (
              <div className="notice notice-warning">Your cart contains digital products, so Online Payment is required.</div>
            )}
          </section>

          {submitError && <div className="notice notice-warning">{submitError}</div>}

          <button className="btn btn-primary place-order-btn" type="submit">
            {paymentMethod === 'online' ? 'Simulate payment & place order' : 'Place order'} · ₹{subtotal.toLocaleString('en-IN')} ↗
          </button>
          <p className="form-legal">By placing this order, you confirm that your shipping information is correct.</p>
        </form>

        <aside className="order-summary checkout-summary">
          <span className="eyebrow">YOUR ORDER</span>
          <h2>Order summary</h2>
          {cart.map(item => (
            <div className="checkout-product" key={item.id}>
              <div><strong>{item.title}</strong><small>{item.category} · Qty {item.quantity}</small></div>
              <b>₹{(item.price * item.quantity).toLocaleString('en-IN')}</b>
            </div>
          ))}
          <div className="summary-line"><span>Subtotal</span><strong>₹{subtotal.toLocaleString('en-IN')}</strong></div>
          <div className="summary-line"><span>Delivery</span><strong className="free-text">FREE</strong></div>
          <div className="summary-total"><span>Total</span><strong>₹{subtotal.toLocaleString('en-IN')}</strong></div>
          <div className="summary-footnote">✦ Free delivery on all physical orders</div>
        </aside>
      </div>
    </main>
  );
}
