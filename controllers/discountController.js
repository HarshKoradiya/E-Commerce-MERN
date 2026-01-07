const mongoose = require('mongoose')
const Discount = require('../models/Discount/Discount')
const express = require('express')
const authController = require('../Middlewares/authMiddleware')

const router = express.Router('/',authController)


router.use('/',authController)
 
// get All discount
router.get('/',async(req,res)=>{
    try{
        const data = await Discount.find()
        const ans = {
            "status" : 200,
            "count" : data.length,
            "data" : data
        }
        res.status(200).send(ans)
    }
    catch(e){
        const ans = {
            "status" : 500,
            "message" : e
        }
        res.status(500).send(ans)
    }
})
// get Discount by Id
router.get('/:id',async(req,res)=>{
    id = req.params.id
    if(id==null){
        res.status(401).send("Id is Required")
    }
    else{
        try{
            const data = await Discount.findOne({_id:id})
            const ans = {
                "status" : 200,
                "data" : data
            }
            res.status(200).send(ans)
        }
        catch(e){
            const ans = {
                "status" : 500,
                "message" : e
            }
            res.status(500).send(ans)
        }
    }
})
// get Discount by category Id
router.get('/discount/category/:id',async(req,res)=>{
    const categoryId = req.params.id
    if(categoryId == null){
        res.status(401).send("Category Id Required")
    }
    else{
        try{
            const data = await Discount.find({categoryId:categoryId})
            const ans = {
                "status" : 200,
                "count" : data.length,
                "data" : data
            }
            res.status(200).send(ans)
        }  
        catch(e){
            const ans = {
                "status" : 500,
                "message" : e
            }
            res.status(500).send(ans)
        }
    }
})
// get Discount by product Id
router.get('/discount/product/:id',async(req,res)=>{
    const productId = req.params.id
    if(productId == null){
        res.status(401).send("Product Id Required")
    }
    else{
        try{
            const data = await Discount.find({productId:productId})
            const ans = {
                "status" : 200,
                "count" : data.length,
                "data" : data
            }
            res.status(200).send(ans)
        }  
        catch(e){
            const ans = {
                "status" : 500,
                "message" : e
            }
            res.status(500).send(ans)
        }
    }
})
// Insert Discount
router.post('/add',async(req,res)=>{
    const discount = new Discount({
       name:req.body.name,
       product_id : req.body.productId,
       category_id : req.body.categoryId,
       discount_percentage : req.body.percentage,
       is_active : req.body.is_active,
       start_at : req.body.start,
       end_at : req.body.end,
       created_at : Date.now,
    }) 
    if(discount.name == null || discount.name == ''){
        res.status(400).send('Unique Discount Name is Required')
    }
    else if(discount.product_id == [] || discount.product_id == null){
        res.status(400).send('atleast one Product Id is Required')
    }
    else if(discount.category_id == [] || discount.category_id == null){
        res.status(400).send('atleast one Category Id is Required')
    }
    else if(discount.start_at == null || discount.start_at == ''){
        res.status(400).send("Discount Start Date is not mentioned")
    }
    else if(discount.end_at == null || discount.end_at == ''){
        res.status(400).send("Discount End Date is not mentioned")
    }
    else{
        try{
            const data = discount.save()
            const ans = {
                "status" : 200,
                "message" : "Discount Added"
            }
            res.status(200).send(ans)
        }
        catch(e){
            const ans = {
                "status" : 500,
                "message" : e
            }
            res.status(500).send(ans)
        }
    }
})
// Update Discount

// Delete Discount
router.delete('/:id',async(req,res)=>{
    const id = req.params.id
    if(id==null){
        res.status(401).send("Id Required")
    }
    else{
        try{
            const data = await Discount.deleteOne({_id : id})
            const ans = {
                "status" : 200,
                "message" : "Discount Details Deleted"
            }
            res.status(200).send(ans)
        }
        catch(e){
            const ans = {
                "status" : 500,
                "message" : e
            }
            res.status(500).send(e)
        }
    }
})

module.exports = router