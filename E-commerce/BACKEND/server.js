const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcrypt');
const User = require('./models/User');
const Order = require('./models/Order');
const path = require('path');


const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB (Local or MongoDB Atlas)
mongoose.connect('mongodb://127.0.0.1:27017/shrianand', {
}).then(() => console.log('✅ MongoDB Connected'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// Signup Route
app.post('/api/signup', async (req, res) => {
  const { name, email, phone, company, password } = req.body;

  try {
    // Validation checks
    if (!name || !email || !phone || !password) {
      return res.status(400).json({ msg: 'All fields are required' });
    }

    // Email validation - must contain @
    if (!email.includes('@')) {
      return res.status(400).json({ msg: 'Email must contain @ symbol' });
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ msg: 'Please enter a valid email address' });
    }

    // Phone number validation - must be exactly 10 digits
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone)) {
      return res.status(400).json({ msg: 'Mobile number must be exactly 10 digits' });
    }

    // Check if email already exists
    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({ msg: 'Email already exists' });
    }

    // Check if phone number already exists
    const existingPhone = await User.findOne({ phone });
    if (existingPhone) {
      return res.status(400).json({ msg: 'Mobile number already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, phone, company, password: hashedPassword });
    await newUser.save();

    res.json({ msg: 'Signup successful' });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// Login Route
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ $or: [{ email }, { phone: email }] });
    if (!user) {
      return res.status(401).json({ msg: 'User not found' });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ msg: 'Incorrect password' });
    }

    // Check if user is admin (you can modify this logic as needed)
    const isAdmin = email === 'admin@srianand.com' || email === 'srianand@gmail.com';

    res.json({ 
      token: 'fake-jwt-token', 
      name: user.name, 
      email: user.email,
      isAdmin: isAdmin 
    });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Admin Check Route
app.get('/api/check-admin', async (req, res) => {
  try {
    const email = req.query.email;
    
    if (!email) {
      return res.status(400).json({ msg: 'Email required' });
    }

    // Check if user is admin
    const isAdmin = email === 'admin@srianand.com' || email === 'srianand@gmail.com';
    
    res.json({ isAdmin: isAdmin });
  } catch (err) {
    console.error('Admin check error:', err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// Create Order Route
app.post('/api/orders', async (req, res) => {
  try {
    const orderData = req.body;
    
    // Validate required fields
    if (!orderData.customer || !orderData.address || !orderData.items || orderData.items.length === 0) {
      return res.status(400).json({ msg: 'Missing required order data' });
    }

    // Generate order ID
    orderData.orderId = 'SA' + Date.now();
    
    // Calculate pricing
    let subtotal = 0;
    orderData.items.forEach(item => {
      const price = item.price || 50;
      subtotal += price * item.quantity;
    });
    
    const tax = subtotal * 0.18; // 18% GST
    const total = subtotal + tax;
    
    orderData.pricing = {
      subtotal: subtotal,
      tax: tax,
      total: total
    };
    
    orderData.payment = {
      method: orderData.payment || 'cod',
      status: 'pending'
    };

    const order = new Order(orderData);
    await order.save();

    res.json({ 
      msg: 'Order placed successfully',
      orderId: order.orderId,
      order: order
    });
  } catch (err) {
    console.error('Order creation error:', err);
    res.status(500).json({ msg: 'Failed to create order' });
  }
});

// Get Orders Route
app.get('/api/orders/:email', async (req, res) => {
  try {
    const { email } = req.params;
    const orders = await Order.find({ 'customer.email': email }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error('Get orders error:', err);
    res.status(500).json({ msg: 'Failed to fetch orders' });
  }
});

// Get All Orders Route (for admin/fallback)
app.get('/api/orders', async (req, res) => {
  try {
    const orders = await Order.find({}).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error('Get all orders error:', err);
    res.status(500).json({ msg: 'Failed to fetch orders' });
  }
});

// Update Order Status Route (Admin only)
app.put('/api/orders/:orderId/status', async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status, adminEmail, trackingNumber, notes } = req.body;
    
    console.log(`🔄 Status update request received:`);
    console.log(`   Order ID: ${orderId}`);
    console.log(`   New Status: ${status}`);
    console.log(`   Admin: ${adminEmail}`);
    console.log(`   Tracking: ${trackingNumber}`);
    console.log(`   Notes: ${notes}`);
    
    // Validate status
    const validStatuses = ['received', 'processing', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      console.log(`❌ Invalid status: ${status}`);
      return res.status(400).json({ msg: 'Invalid status' });
    }
    
    // Prepare update object
    const updateData = {
      status: status,
      updatedAt: new Date(),
      lastUpdatedBy: adminEmail || 'admin'
    };
    
    // Add tracking info if provided
    if (trackingNumber) {
      updateData['trackingInfo.trackingNumber'] = trackingNumber;
    }
    
    // Add admin notes if provided
    if (notes && notes.trim()) {
      updateData['adminNotes'] = notes.trim();
    }
    
    console.log(`🔍 Searching for order with orderId: ${orderId}`);
    
    // Find and update the order
    const order = await Order.findOneAndUpdate(
      { orderId: orderId },
      updateData,
      { new: true }
    );
    
    if (!order) {
      console.log(`❌ Order not found: ${orderId}`);
      return res.status(404).json({ msg: 'Order not found' });
    }
    
    console.log(`✅ Order ${orderId} status updated to: ${status}`);
    res.json({ 
      msg: 'Order status updated successfully',
      order: order
    });
    
  } catch (err) {
    console.error('Update order status error:', err);
    res.status(500).json({ msg: 'Failed to update order status' });
  }
});

// Get Order by ID Route
app.get('/api/orders/id/:orderId', async (req, res) => {
  try {
    const { orderId } = req.params;
    const order = await Order.findOne({ orderId: orderId });
    
    if (!order) {
      return res.status(404).json({ msg: 'Order not found' });
    }
    
    res.json(order);
  } catch (err) {
    console.error('Get order by ID error:', err);
    res.status(500).json({ msg: 'Failed to fetch order' });
  }
});

// Get Single Order Route
app.get('/api/order/:orderId', async (req, res) => {
  try {
    const { orderId } = req.params;
    const order = await Order.findOne({ orderId });
    
    if (!order) {
      return res.status(404).json({ msg: 'Order not found' });
    }
    
    res.json(order);
  } catch (err) {
    console.error('Get order error:', err);
    res.status(500).json({ msg: 'Failed to fetch order' });
  }
});

// Update Order Status Route
app.put('/api/order/:orderId/status', async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;
    
    const validStatuses = ['received', 'processing', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ msg: 'Invalid status' });
    }
    
    const order = await Order.findOneAndUpdate(
      { orderId },
      { status, updatedAt: Date.now() },
      { new: true }
    );
    
    if (!order) {
      return res.status(404).json({ msg: 'Order not found' });
    }
    
    res.json({ msg: 'Order status updated', order });
  } catch (err) {
    console.error('Update order error:', err);
    res.status(500).json({ msg: 'Failed to update order' });
  }
});

app.listen(3000, () => {
  console.log('🚀 Server running on http://localhost:3000');
});
