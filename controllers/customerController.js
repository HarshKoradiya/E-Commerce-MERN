const express = require('express')
const Customer = require('../models/Customer/Customer')
const Customer_address = require('../models/Customer/Customer_address')
const mongoose = require('mongoose')
const router = express.Router()
const authMiddleware = require('../Middlewares/authMiddleware')

router.use('/',authMiddleware)


//get User List
router.get('/getallusers',async(req,res)=>{
    const data = await Customer.find()
    const ans={
        "status" : 200,
        "count" : data.length,
        "data" : data
    }
    res.status(200).send(ans)
})


//get User By Id api
router.get('/getProfileById/:id',async(req,res)=>{
    id = req.params.id
    const data = await Customer.findOne({_id:id})
    if(data!=null && data!={}){
        const ans = {
            "status" : 200,
            "count" : 1,
            "data" : data
        }
        res.status(200).send(data)
    }
    else if(id==null){
        const ans = {
            "status" : 400,
            "message" : "Customer id must not be null"
        }
        res.status(400).send(ans)
    }
    else{
        const ans = {
            "status" : 500,
            "message" : "User Not Found"
        }
        res.status(500).send(ans)
    }
})


//update user profile api
router.patch('/:id',async(req,res)=>{
    id = req.params.id
    try{
        let user = await Customer.findOne({_id:id}).populate('customerAddress').exec();
        user.customerName=req.body.name!=null?req.body.name:user.customerName,
        user.customerAddress = user.customerAddress!=null?user.customerAddress:user.customerAddress,
        user.customerMobile = req.body.mobile!=null?req.body.mobile:user.customerMobile,
        user.customerEmail = req.body.email!=null?req.body.email:user.customerEmail,
        user.customerFcm = req.body.fcm!=null?req.body.fcm:user.customerFcm
        const data = user.save()
        const ans = {
            "status" : 200,
            "message" : "User Updated"
        }
        res.status(200).send(ans)
    }
    catch(err){

    }
})

//delete user api
router.delete('/:id',async(req,res)=>{
    id = req.params.id
    try{
        const data = await Customer.deleteOne({_id:id})
    }
    catch(e){
        const ans = {
            "status" : 500,
            "message" : e,
        }
        res.status(500).send(ans)
    }
})

module.exports = router