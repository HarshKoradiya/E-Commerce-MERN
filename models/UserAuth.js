const mongoose = require('mongoose')
const {Schema} = mongoose


const schema = mongoose.Schema({
    customer_id : {type:mongoose.Types.ObjectId,required:true},
    bearerToken : {type:String,required:true}
})


module.exports = mongoose.model("UserAuth",schema)