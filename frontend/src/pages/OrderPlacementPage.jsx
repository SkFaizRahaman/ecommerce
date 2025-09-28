import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function OrderPlacementPage() {
  const { state } = useLocation();

  const isError = state === "error";

  return (
    <div style={{
      maxWidth: 500,
      margin: '60px auto',
      padding: 32,
      background: 'white',
      borderRadius: 14,
      boxShadow: '0 2px 16px rgba(0,0,0,0.10)',
      textAlign: 'center'
    }}>
      <div style={{
        fontSize: '3rem',
        color: isError ? '#d32f2f' : '#388e3c',
        marginBottom: 18
      }}>
        <span role="img" aria-label={isError ? "error" : "success"}>
          {isError ? "❌" : "✅"}
        </span>
      </div>
      <h2 style={{
        fontSize: '2rem',
        fontWeight: 700,
        color: isError ? '#d32f2f' : '#388e3c',
        marginBottom: 12
      }}>
        {isError ? "Order Not Placed!" : "Order Placed Successfully!"}
      </h2>
      <p style={{
        color: '#444',
        fontSize: '1.1rem',
        marginBottom: 28
      }}>
        {isError
          ? "Sorry, there was a problem placing your order. Please try again later or contact support."
          : (
            <>
              Thank you for shopping with us.<br />
              Your order has been received and is being processed.<br />
            </>
          )
        }
      </p>
      <Link to="/" className="button" style={{
        padding: '10px 28px',
        fontSize: '1.1rem',
        fontWeight: 600,
        borderRadius: 8,
        background: '#0b5ed7',
        color: 'white',
        textDecoration: 'none',
        display: 'inline-block'
      }}>
        Back to Home
      </Link>
    </div>
  );
}