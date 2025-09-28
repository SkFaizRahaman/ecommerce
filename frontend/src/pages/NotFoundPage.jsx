import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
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
        fontSize: '4rem',
        color: '#d32f2f',
        marginBottom: 18
      }}>
        <span role="img" aria-label="404">🚫</span>
      </div>
      <h2 style={{
        fontSize: '2rem',
        fontWeight: 700,
        color: '#d32f2f',
        marginBottom: 12
      }}>
        404 - Page Not Found
      </h2>
      <p style={{
        color: '#444',
        fontSize: '1.1rem',
        marginBottom: 28
      }}>
        Sorry, the page you are looking for does not exist.<br />
        Please check the URL or return to the homepage.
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