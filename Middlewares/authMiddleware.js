const jwt = require('jsonwebtoken')

const authMiddleware = (req,res,next)=>{
    try{
        var decode = jwt.verify(req.headers.authorization.split(' ')[1],'vibeMartadmin@123')
        next()
    }
    catch(err){
        console.log(err)
       res.status(401).send({err:"Unauthorized"}) 
    }
}

module.exports = authMiddleware