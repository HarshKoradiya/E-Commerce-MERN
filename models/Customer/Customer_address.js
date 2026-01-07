const mongoose = require('mongoose')
const Customer = require('./Customer')
const {Schema} = mongoose

const schema = new Schema({
    customer_id: { type: Schema.Types.ObjectId, ref: 'Customer', required: true }, 
    address: { type: String, required: true },
    city: { type: String },
    postalCode: { type: String }, 
    country: { type: String },
    deleted_at: { type: Date }
}, { timestamps: true });



// schema.pre('save',async function(){
//     try{
//         //checking wheather the given customer is exists or not 
//         const customerExists = await Customer.exists({customer_id:this.customer_id}) 
//         if(!customerExists){
//             return next(new Error('Customer not Exists.'));
//         }
//         next(); // customer is exists.
//     }
//     catch(Error){
//         next(Error)
//     }

// })


module.exports = mongoose.model('CustomerAddress',schema)