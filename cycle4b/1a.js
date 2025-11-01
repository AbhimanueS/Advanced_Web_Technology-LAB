const express = require('express')
const app = express()

app.use(express.json())

app.post('/data',(req,res)=>{
    res.send({
        message: "Data Received",
        data: req.body
  
    })
})

app.listen(3000,()=>{
console.log('Server running on http://localhost:3000')
}
)

/*
http://localhost:3000/data
 m 
POST
{
  "name": "Abhimanue",
  "age": 20
}
*/