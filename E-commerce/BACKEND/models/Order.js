const mongoose = require('mongoose');

// Order Schema
const OrderSchema = new mongoose.Schema({
  orderId: {
    type: String,
    required: true,
    unique: true
  },
  customer: {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    company: { type: String }
  },
  address: {
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    pincode: { type: String, required: true },
    country: { type: String, required: true }
  },
  items: [{
    id: String,
    name: String,
    price: Number,
    quantity: Number,
    branding: String,
    image: String
  }],
  pricing: {
    subtotal: { type: Number, required: true },
    tax: { type: Number, required: true },
    total: { type: Number, required: true }
  },
  payment: {
    method: { type: String, required: true },
    status: { type: String, default: 'pending' } // pending, confirmed, paid, failed
  },
  status: {
    type: String,
    default: 'received',
    enum: ['received', 'processing', 'shipped', 'delivered', 'cancelled']
  },
  instructions: String,
  lastUpdatedBy: {
    type: String,
    default: 'system'
  },
  statusHistory: [{
    status: String,
    timestamp: { type: Date, default: Date.now },
    updatedBy: String,
    notes: String
  }],
  trackingInfo: {
    trackingNumber: String,
    courier: String,
    estimatedDelivery: Date
  },
  adminNotes: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Pre-save middleware to update the updatedAt field
OrderSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Order', OrderSchema);
