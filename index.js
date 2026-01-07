const express = require('express')
require('dotenv').config();
const bodyParser = require('body-parser')
const mongoose = require('mongoose')
const jwt = require('jsonwebtoken')
const Customer = require('./models/Customer/Customer')
const CustomerAddress = require('./models/Customer/Customer_address')
//const UserAuth = require('./models/UserAuth')
const customerRoute = require('./controllers/customerController')
const categoryRoute = require('./controllers/categoryControllers')
const cartRoute = require('./controllers/cartController')
const discountRoute = require('./controllers/discountController')
const orderRoute = require('./controllers/orderController')
const productRoute = require('./controllers/productController')
const bcrypt = require('bcrypt')
const cors = require('cors')


mongoose.connect(process.env.CONNECTIONSTRING).then(()=>{
    console.log("Connected to DB Server......")
    const app = express();
    app.use(cors())
    app.use(bodyParser.json())
    app.use('/api/v1/customer',customerRoute)
    app.use('/api/v1/category',categoryRoute)
    app.use('/api/v1/cart',cartRoute)
    app.use('/api/v1/discount',discountRoute)
    app.use('/api/v1/order',orderRoute)
    app.use('/api/v1/product',productRoute)

    //login User api
    app.post('/api/v1/login', async (req, res) => {
        try {
            const { email, password } = req.body;
    
            const user = await Customer.findOne({ customerEmail: email });
            if (!user) {
                return res.status(401).json({ status: 401, message: "User not found" });
            }
    
            const isMatch = await bcrypt.compare(password, user.customerPassword);
            if (!isMatch) {
                return res.status(401).json({ status: 401, message: "Invalid credentials" });
            }
    
            const token = jwt.sign(
                {userId: user._id, email: user.customerEmail}, 
                'vibeMartadmin@123',
                {expiresIn: '7d'} 
            );
            
            sessionStorage.setItem('token',token)
    
            // const authObj = new UserAuth({
            //     customer_id: user._id,
            //     bearerToken: token
            // });
            // await authObj.save(); 
    
            res.status(200).json({
                status: 200,
                message: "Login successful",
                token: token
            });
    
        } catch (error) {
            console.error(error);
            res.status(500).json({ status: 500, message: "Server error" });
        }
    });


    //register User api
    app.post('/api/v1/register', async (req, res) => {
        try {
            const saltRounds = 10; 
            const hashedPassword = await bcrypt.hash(req.body.customerPassword, saltRounds);

            
            const obj = new Customer({
                _id: new mongoose.Types.ObjectId(),
                customerName: req.body.customerName,
                customerMobile: req.body.customerMobile,
                customerEmail: req.body.customerEmail,
                customerAddress: new mongoose.Types.ObjectId(),
                customerPassword: hashedPassword,
                customerFcm: req.body.customerFcm
            });
    
            const customer = await obj.save();
    
            const addressObj = new CustomerAddress({
                _id: obj.customerAddress,
                customer_id: customer._id,
                address: req.body.address,
                city: req.body.city,
                postalCode: req.body.pincode,
                country: req.body.country
            });
    
            await addressObj.save(); 
    
            res.status(200).json({
                status: 200,
                message: "User Registered",
                customerId: customer._id
            });
    
        } catch (error) {
            console.error(error);
            res.status(500).json({
                status: 500,
                message: error.toString()
            });
        }
});    

    app.listen(process.env.PORT,()=>{
        console.log("Server Started on ",process.env.PORT)
    })
})