const express = require('express')
const mongoose = require('mongoose')
const Category = require('../models/Category/Category')
const Product = require('../models/Product/Product')
const authMiddleware = require('../Middlewares/authMiddleware')
const router = express.Router()

router.use('/',authMiddleware)

//get All Product
router.get('/',async(req,res)=>{
    try{
        const data = await Product.find()
        const ans = {
            "status" : 200,
            "count" : data.length,
            "data" : data
        }
        res.status(200).send(ans)
    }
    catch(err){
        const ans = {
            "status" : 500,
            "message" : err
        }
        res.status(500).send(ans)
    }
})

//get Product by Id
router.get('/:id',async(req,res)=>{
    id = req.params.id
    try{
        const data = await Product.findOne({_id:id})
        const ans = {
            "status" : 200,
            "data" : data
        }
        res.status(200).send(ans)
    }
    catch(err){
        const ans = {
            "status" : 500,
            "message" : err
        }
        res.status(500).send(ans)
    }
})

//get Product by Category
router.get('/category/:id',async(req,res)=>{
    let categoryId = req.params.id
    try{
        if(categoryId == null){
            const ans = {
                "status" : 401,
                "message" : "Category id Required"
            }
            res.status(401).send(ans)
        }
        else if(Category.exists(categoryId)==true){
            const data = await Product.find({category_id:categoryId})
            const ans = {
                "status" : 200,
                "count" : data.length,
                "data" : data
            }
            res.status(200).send(ans)
        }
        else{
            const ans = {
                "status" : 404,
                "message" : "Category id Not Exists"
            }
            res.status(404).send(ans)
        }
    }
    catch(err){
        const ans = {
            "status" : 500,
            "message" : err
        }
        res.status(500).send(ans)
    }
})
//insert Product
router.post('/add',async(req,res)=>{
    if(req.body.name==null){
        const ans={
            "status" : 401,
            "message" : "Product must have Name",
        }
        res.status(401).send(ans)
    }
    else if(req.body.category==null){
        const ans={
            "status" : 401,
            "message" : "Product must have a category",
        }
        res.status(401).send(ans)
    }
    else if(req.body.sku == null){
        const ans={
            "status" : 401,
            "message" : "Product must have SKU",
        }
        res.status(401).send(ans)
    }
    else{
        const productObj = new Product({
            _id : new mongoose.Types.ObjectId(),
            category_id : req.body.category,
            name : req.body.name,
            price : req.body.price,
            productImage : req.body.image ?? "",
            varients : req.body.varients,
            sku : req.body.sku,
            created_at : Date.now(),
        })
        try{
            const data = await productObj.save()
            const ans={
                "status" : 200,
                "message" : "Product inserted"
            }
            res.status(200).send(ans)
        }
        catch(err){
            const data = await productObj.save()
            const ans={
                "status" : 500,
                "message" : err
            }
            res.status(500).send(ans)
        }
    }
})

//update Product
router.patch('/edit/:id',async(req,res)=>{      
        try{
            const productObj = await Product.findById(req.params.id)

            if (!productObj) {
                return res.status(404).json({
                    status: 404,
                    message: "Product not found"
                });
            }
            else{
                    if(req.body.name?.trim()) productObj.name = req.body.name.trim()
                    if(req.body.category) productObj.category_id = req.body.category
                    if(req.body.price) productObj.price = req.body.price
                    if(req.body.varients) productObj.varients = req.body.varients
                    if(req.body.image) productObj.productImage = req.body.image
                    if(req.body.sku) productObj.sku = req.body.sku
                    if(req.body.isFavorite) productObj.isFavorite = req.body.isFavorite
                    productObj.modified_at = Date.now()             
                    const data = await productObj.save()
                    const ans={
                        "status" : 200,
                        "message" : "Product Updated"
                    }
                    res.status(200).send(ans)
            }
        }
        catch(err){
            const ans={
                "status" : 500,
                "message" : err
            }
            res.status(500).send(ans)
        }
})

//delete Product
router.delete('/:id',async(req,res)=>{
    try{
        const data = await Product.deleteOne({_id:req.params.id})
        const ans ={
            "status" : 200,
            "message" : "Product Deleted"
        }
        res.status(200).send(ans)
    } 
    catch(err){
        const ans ={
            "status" : 500,
            "message" : err
        }
        res.status(500).send(ans)
    }
})

module.exports = router