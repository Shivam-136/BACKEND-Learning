require('dotenv').config()
const express = require("express")
const nodemailer = require("nodemailer")

const app = express()
app.use(express.json())

const transpoter = nodemailer.createTransport({
    service:"gmail",
    auth:{
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    }
})

app.post("/send" ,async(req,res)=>{
    const {to, subject, message} = req.body

    try {
        await transpoter.sendMail({
            from: process.env.EMAIL_USER,
            to,
            subject,
            html: `<h1>${message}</h1>`
        })
        res.json({
           success:true, 
           msg:"EMAIL SENT"
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success:false
        })
    }
})

app.listen(5000,()=> console.log("Server Running on port 5000"))
