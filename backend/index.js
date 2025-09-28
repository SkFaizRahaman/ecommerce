const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const products = require('./products');

const app = express();
app.use(cors());
app.use(bodyParser.json());

 
app.get('/api/products', (req, res) => {
  return res.json(products);
});


app.post('/api/orders', (req, res) => {
  const { firstName, lastName, address, items } = req.body || {};


  const missing = [];
  if (!firstName || firstName.trim() === '') missing.push('First Name');
  if (!lastName || lastName.trim() === '') missing.push('Last Name');
  if (!address || address.trim() === '') missing.push('Address');

  if (missing.length > 0) {
    return res.status(400).json({
      success: false,
      message: `Missing required fields: ${missing.join(', ')}`
    });
  }


  const order = {
    id: `ord_${Date.now()}`,
    firstName,
    lastName,
    address,
    items: items || [],
    placedAt: new Date().toISOString()
  };

  console.log(JSON.stringify(order, null, 2));

  return res.json({ success: true, message: 'Order placed successfully', orderId: order.id });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
