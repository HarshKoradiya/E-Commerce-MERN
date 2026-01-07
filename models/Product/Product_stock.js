const mongoose = require('mongoose')

const schema = new Schema({
    stock_id: { type: Schema.Types.ObjectId, auto: true }, 
    product_id: { type: Schema.Types.ObjectId, ref: 'Product', required: true }, 
    category_id: { type: Schema.Types.ObjectId, ref: 'Category', required: true }, 
    min_quantity: { type: Number, default: 0 }, 
    quantity: { type: Number, default: 0 }, 
    deleted_at: { type: Date, default: null } 
}, { timestamps: true });

module.exports = mongoose.Model("Product_stock",schema)