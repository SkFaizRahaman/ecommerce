import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import CartPage from './pages/CartPage';
import ProductListPage from './pages/ProductListPage';
import OrderPlacementPage from './pages/OrderPlacementPage';
import NotFoundPage from './pages/NotFoundPage';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

export default function App() {

  return (
    <CartProvider>
      <Router>
          <Header />
        <Routes>
          <Route path="/" element={<ProductListPage/>} />
          <Route path="/cartpage" element={<CartPage/>} />
          <Route path="/orderplace" element={<OrderPlacementPage/>} />
         <Route path="/*" element={<NotFoundPage/>} />
        </Routes>
      </Router>
    </CartProvider>

  );
}
