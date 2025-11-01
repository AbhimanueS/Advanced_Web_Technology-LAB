const express = require('express')
const app = express()

app.get("/", (req, res)=>{
  res.send(`get request`)
})

app.put("/", (req, res)=>{
  res.send(`put request `)
})

app.delete("/", (req, res)=>{
  res.send(`delete request`)
})

app.listen(3000, ()=>{
  console.log("App listening at http://localhost:3000/")
})