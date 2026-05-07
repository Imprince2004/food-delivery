const mongoose = require('mongoose');
const OrderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    customerName: String,
    address: String,
    items: Array,
    total: Number,
    paymentStatus: { type: String, enum: ['Pending', 'Completed'], default: 'Pending' },
    invoiceId: { type: String, unique: true },
    createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Order', OrderSchema);