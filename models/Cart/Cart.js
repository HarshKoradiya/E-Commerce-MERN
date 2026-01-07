const mongoose = require('mongoose')
const {Schema} = require('mongoose')


const schema = new Schema({
    cart_id: {type: Schema.Types.ObjectId, auto: true}, 
    customer_id: {type: Schema.Types.ObjectId, ref: 'Customer', required: true },
    product_id: {type: Schema.Types.ObjectId, ref: 'Product', required: true}, 
    category_id: {type: Schema.Types.ObjectId, ref: 'Category'}, 
    quantity: {type: Number, required: true, default: 1}, 
    total_amount: {type: Number, required: true},
    deleted_at: {type: Date, default: null} 
}, { timestamps: true });

module.exports = mongoose.model("Cart",schema)