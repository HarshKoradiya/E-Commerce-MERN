const mongoose = require('mongoose')
const {Schema} = require('mongoose')

const schema = new Schema({
    order_id: { type: Schema.Types.ObjectId, ref: 'Order', required: true }, 
    customer_id: { type: Schema.Types.ObjectId, ref: 'Customer', required: true }, 
    amount: { type: Number, required: true },
    order_status: { 
        type: String, 
        required: true, 
        enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
        default: 'pending' 
    },
    discount_id: { type: Schema.Types.ObjectId, ref: 'Discount' },
    payment_id: { type: Schema.Types.ObjectId, ref: 'CustomerPayment' }
}, { timestamps: true }); 

module.exports = mongoose.model('Order_details',schema)