const express = require('express')

const app = express()

const port = process.env.port || 5000

app.get('/superman',(req,res)=>{
    res.send("<h1>THIS IS SUPERMAN 🦸🏼‍♂️")
})

app.listen(port,()=>{
    console.log("server is started and running succesfully")
})
