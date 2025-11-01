const port=3000;
const express=require("express")
const app =express()

app.get('/',(req,res) =>{
    res.send("Hello express")
})

app.listen(port, () =>{
    console.log(`App running at http://localhost:${port}/`)
})