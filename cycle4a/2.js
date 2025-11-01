const port=300;
const express=require("express")
const app =express()
const path= require("path");

//home page
app.get('/',(req,res) =>{
    res.sendFile(path.join(__dirname, 'index.html'))
})

//product page
    app.get('/about',(req,res) =>{
        res.send("about page!")
    })
    app.get('/contact',(req,res) =>{
        res.send("contact page!")
    })

    

app.listen(port, () =>{
    console.log(`App running at http://localhost:${port}/`)
} )