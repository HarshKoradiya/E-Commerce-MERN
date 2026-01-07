const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const OrderSchema = new Schema({
    order_id: { type: Schema.Types.ObjectId, auto: true }, 
    address_id: { type: Schema.Types.ObjectId, ref: "Customer_address", required: true }, 
    product_id: [{ type: Schema.Types.ObjectId, ref: 'Product', required: true }], 
    quantity: { type: Number, required: true },
    order_date: { type: Date, required: true, default: Date.now },
    isReturnable: { type: Boolean, required: true, default: true },
    deleted_at: { type: Date, default: null } 
}, { timestamps: true });

module.exports = mongoose.model("Order", OrderSchema);