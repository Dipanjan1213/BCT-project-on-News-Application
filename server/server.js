const express=require('express')
const app=express()
const mongoose=require('mongoose')
const cors=require('cors')
const port=process.env.PORT || 3000;

const mongooseModel=require('./src/db/mongoose');
mongoose.connect("mongodb://127.0.0.1:27017/newsApp")
.then(result=>console.log("MongoDb connected successfully"))
.catch(err=>console.log(err));

// middleware
app.use(express.json())
app.use(cors())

// HTTP methods
app.post("/signup",async(req,res)=>{
    await mongooseModel.create(req.body)
    .then(result=>{
        console.log(result)
        res.json({status:true,msg:"Account created"})
    })
    .catch(err=>res.json({status:false,msg:"Something went wrong"}));
})

app.post("/login",(req,res)=>{
    const {name,email,password}=req.body;
    mongooseModel.findOne({email:email})
    .then(user=>{
        (user.password===password)?res.json({status:true,msg:"Login successfully"}):res.json({status:false,msg:"Invalid user or incorrect password"})
    })
    .catch(err=>res.json(err));
})



app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})