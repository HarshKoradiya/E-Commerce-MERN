const mongoose = require('mongoose')

const schema = mongoose.Schema({
    _id:{type: mongoose.Types.ObjectId},
    categoryName:{type:String,required:true},
    categoryDescription : String,
    categoryImage:{type:String},
    deleted_at : Date
},{timestamp : true})

module.exports = mongoose.model('Category',schema)