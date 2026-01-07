const mongoose = require('mongoose')

const schema = mongoose.Schema({
    _id : {type:mongoose.Types.ObjectId,required:true},
    category_id : {type:Number,required:true,ref:'Category'},
    name : {type:String,required:true},
    price : {type:Number,required:true,default:0.0},
    varients : [{}],
    productImage:{type:String},
    sku : {type:String,required:true,unique:true},
    isFavorite : {type:Boolean,default :false},
    created_at : Date,
    modified_at : Date,
    deleted_at : Date
})

module.exports = mongoose.model("Product",schema)