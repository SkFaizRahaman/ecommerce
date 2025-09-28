import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
export default function CartPage({ onClose }) {
  const { itemsArray, setQty, total, clear } = useCart();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [status, setStatus] = useState(null);
   const navigate = useNavigate();

  const handlePlace = async () => {
    setStatus({ type: 'loading', message: 'Placing order...' });
    const payload = {
      firstName, lastName, address,
      items: itemsArray.map(item => ({
        id: item.product.id,
        name: item.product.name,
        price: item.product.price,
        qty: item.qty
      }))
    };

    try {
      const apiUrl = process.env.REACT_APP_API_URL;
      const res = await fetch(`${apiUrl}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const json = await res.json();
      if (!res.ok) {
            // navigate("/orderplace", {state: {status : "error"}})
          throw new Error(json.message || 'Failed to place order');
      }
    
      // setStatus({ type: 'success', message: json.message });
      navigate("/orderplace", {state: {status : "success"}});
      clear();
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    }
  };

  const changeQty = (id, q) => setQty(id, Number(q));

  const back = ()=>{
   navigate(-1);
  }

  return (
    <div style={{
      maxWidth: 600,
      margin: '40px auto',
      padding: 24,
      background: 'white',
      borderRadius: 12,
      boxShadow: '0 2px 16px rgba(0,0,0,0.10)'
    }}>
      <button
        className="button"
        style={{ marginBottom: 16, float: 'left' }}
        onClick={back}
      >
        Back
      </button>
      <div style={{ clear: 'both' }}></div>

      <h2 style={{
        fontSize: '2rem',
        fontWeight: 700,
        marginBottom: 18,
        color: '#0b5ed7',
        letterSpacing: '0.5px'
      }}>🛒 Your Cart</h2>

      {itemsArray.length === 0 ? (
        <div style={{ color: '#888', fontSize: '1.1rem', textAlign: 'center', margin: '40px 0' }}>
          Your cart is empty.
        </div>
      ) : (
        <div>
          <div style={{ borderTop: '1px solid #eee', marginBottom: 24 }}>
            {itemsArray.map(it => (
              <div
                key={it.product.id}
                className="card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  margin: '18px 0',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
                }}
              >
                <img
                  src={it.product.image}
                  alt=""
                  style={{
                    width: 90,
                    height: 70,
                    objectFit: 'cover',
                    borderRadius: 8,
                    border: '1px solid #eee'
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, color: '#333', fontSize: '1.1rem' }}>{it.product.name}</div>
                  <div style={{ color: '#666', fontSize: '1rem', marginTop: 2 }}>₹{it.product.price.toFixed(2)}</div>
                </div>
                <div>
                  <input
                    className="input"
                    style={{ width: 60, textAlign: 'center' }}
                    type="number"
                    min={0}
                    value={it.qty}
                    onChange={e => changeQty(it.product.id, e.target.value)}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="total" style={{
            margin: '18px 0 0',
            textAlign: 'right',
            color: '#0b5ed7',
            fontSize: '1.2rem'
          }}>
            Total: ₹{total.toFixed(2)}
          </div>

          <h3 style={{
            margin: '32px 0 12px',
            fontSize: '1.3rem',
            fontWeight: 600,
            color: '#222'
          }}>Your details</h3>
          <div className="form-row">
            <input
              className="input"
              placeholder="First name *"
              value={firstName}
              onChange={e => setFirstName(e.target.value)}
            />
          </div>
          <div className="form-row">
            <input
              className="input"
              placeholder="Last name *"
              value={lastName}
              onChange={e => setLastName(e.target.value)}
            />
          </div>
          <div className="form-row">
            <textarea
              className="input"
              placeholder="Address *"
              value={address}
              onChange={e => setAddress(e.target.value)}
              rows={3}
              style={{ resize: 'vertical' }}
            />
          </div>

          <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
            <button
              className="button"
              style={{ fontWeight: 600, fontSize: '1rem', padding: '10px 24px' }}
              onClick={handlePlace}
              disabled={itemsArray.length === 0}
            >
              Place Order
            </button>
          </div>

          {status && (
            <div style={{
              marginTop: 24,
              padding: 12,
              borderRadius: 8,
              background: status.type === 'error'
                ? '#ffeaea'
                : status.type === 'success'
                ? '#eaffea'
                : '#f7f7f7',
              color: status.type === 'error'
                ? '#d32f2f'
                : status.type === 'success'
                ? '#388e3c'
                : '#333',
              fontWeight: 500
            }}>
              <strong>{status.type === 'error' ? 'Error: ' : ''}</strong>
              {status.message}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
