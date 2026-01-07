const mongoose = require('mongoose')
const express = require('express')
const authMiddleware = require('../Middlewares/authMiddleware')
const router = express.Router()
const Category = require('../models/Category/Category')
router.use('/insert',authMiddleware)
router.use('/delete',authMiddleware)
router.use('/edit',authMiddleware)


//get All Category Api
router.get('/',async(req,res)=>{
    const data = await Category.find()
    res.status(200).json({
        "status" : 200,
        "count" : data.length,
        "Data" : data
    })
})

//get Category By Id Api
router.get('/:id',async(req,res)=>{
    try{
        const id = req.params.id;
        const data = await Category.findOne({_id:id})
        res.status(200).json({
            "status" : 200,
            "data" : data 
        })
    }
    catch(e){
        console.error(error);
        res.status(500).json({ status: 500, message: "Server error" });
    }
})

//insert Category
router.post('/insert', async (req, res) => {
    try {
        // Validate category name
        if (!req.body.categoryName || req.body.categoryName.trim() === '') {
            return res.status(400).json({
                status: 400,
                message: "Category Name is required"
            });
        }

        const categoryObj = new Category({
            _id: new mongoose.Types.ObjectId(),
            categoryName: req.body.categoryName.trim(),
            categoryDescription: req.body.description?.trim() || null,
            categoryImage: req.body.image || null,
            deleted_at: null
        });

        await categoryObj.save();

        return res.status(201).json({
            status: 201,
            message: "Category Inserted Successfully"
        });
    } catch (err) {
        return res.status(500).json({
            status: 500,
            message: "Internal Server Error",
            error: err.message
        });
    }
});
//update Category
router.patch('/edit/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const obj = await Category.findById(id);
        if (!obj) {
            return res.status(404).json({
                status: 404,
                message: "Category not found"
            });
        }

        if (req.body.name?.trim()) obj.categoryName = req.body.name.trim();
        if (req.body.description?.trim()) obj.categoryDescription = req.body.description.trim();
        if (req.body.categoryImage) obj.categoryImage = req.body.categoryImage;

        await obj.save();

        return res.status(200).json({
            status: 200,
            message: "Category updated successfully"
        });
    } catch (err) {
        return res.status(500).json({
            status: 500,
            message: "Internal Server Error",
            error: err.message
        });
    }
});

//delete Category
router.delete('/delete/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const category = await Category.findById(id);
        if (!category) {
            return res.status(404).json({
                status: 404,
                message: "Category not found"
            });
        }

        // Delete category
        await Category.deleteOne({ _id: id });

        return res.status(200).json({
            status: 200,
            message: "Category deleted successfully"
        });
    } catch (e) {
        return res.status(500).json({
            status: 500,
            message: "Internal Server Error",
            error: e.message
        });
    }
});

module.exports = router