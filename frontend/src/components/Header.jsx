import React from 'react';
import { useCart } from '../context/CartContext';
import { Link , useNavigate} from 'react-router-dom';

export default function Header() {
  const { itemsArray } = useCart();
  const count = itemsArray.reduce((s, it) => s + it.qty, 0);
  const navigate = useNavigate();


  const loadCartPage = () => {
    navigate('/cartpage');
  }
  return (
    <div className="header">
      <div style={{fontWeight:700}}>Shop</div>
      <div>
        <button className="button" onClick={loadCartPage}>Cart <span style={{marginLeft:8}} className="cart-badge">{count}</span></button>

      </div>
    </div>
  );
}
