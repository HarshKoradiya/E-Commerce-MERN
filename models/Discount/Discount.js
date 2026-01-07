const {Schema} = require('mongoose')
const mongoose = require('mongoose')

const schema = new Schema({
    name: { type: String, required: true },
    product_id: [{ type: Schema.Types.ObjectId, ref: 'Product', required: true }], 
    category_id: [{ type: Schema.Types.ObjectId, ref: 'Category', required: true }],
    discount_percentage: { type: Number, required: true }, 
    is_active: { type: Boolean, required: true, default: false }, 
    start_at: { type: Date, required: true },
    end_at: { type: Date, required: true },
    deleted_at: { type: Date, default: null } 
}, { timestamps: true }); 

module.exports = mongoose.model("Discount",schema)