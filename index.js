console.log('Code and Deploy');

require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000
require('dotenv').config()

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter',(req,res)=>{
    res.send('dineshprojectdeploy.com')
})

app.get('/login',(req,res)=>{
    res.send('<h1> please login at code and deploy</h1>')
})

app.get('/youtube',(req,res)=>{
    res.send('<h2>Chai and Code</h2>')
})

app.listen(process.env.port,() => {
  console.log(`Example app listening on port ${port}`)
})
