const mongoose = require('mongoose')

const schema = new Schema({
    payment_id: { type: Schema.Types.ObjectId, auto: true }, 
    customer_id: { type: Schema.Types.ObjectId, ref: 'Customer', required: true },
    order_id: { type: Schema.Types.ObjectId, ref: 'Order', required: true }, 
    paymentType: { type: String, required: true, default: 'COD' }, 
    paymentAmount: { type: Number, required: true }, 
    paymentStatus: { 
        type: String, 
        required: true, 
        enum: ['pending', 'success', 'failed'], 
        default: 'pending'
    }, 
    paymentDate: { type: Date, required: true, default: Date.now } 
}, { timestamps: true });

module.exports = mongoose.model('Customer_payment',schema)