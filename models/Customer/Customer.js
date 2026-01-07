const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const schema = new Schema({
    customerName: { type: String, required: true },
    customerAddress: { type: Schema.Types.ObjectId, ref: 'CustomerAddress' }, 
    isLoggedin: { type: Boolean, default: false },
    customerMobile: { type: Number },
    customerEmail: { type: String },
    customerFcm: { type: String },
    customerPassword: { type: String, required: true }, 
    deleted_at: { type: Date }
}, { timestamps: true }); 

module.exports = mongoose.model('Customer',schema)