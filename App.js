const express = require('express')
const fs = require('fs')
const app = express()
let card = []
let cardid = null
let id = 0;
const fileData = fs.readFileSync('dev-data/data.json','utf-8')
if(fileData != '')
{
     card = JSON.parse(fileData)
}

app.get('/',(req,res) =>{
    res.render('overview.ejs',{card})
})



app.get('/cardData/:cardid',(req,res) => {
    cardid = req.params.cardid
   

    const editRecord = card[cardid]
    console.log("editRecord ==> ", editRecord);
    

    res.render('product.ejs',{editRecord , cardid})
})

app.get('/backData/:backid',(req,res) =>{
    const id = req.params.backid;
    res.render("overview.ejs",{ card })
})


app.get('/create',(req,res) => {
    const data = req.query;
    if(card.length === 0){
        data.id = 1;
    }
    else{
       data.id = card.length
    }
    
    card.push(data)
    fs.writeFileSync('dev-data/data.json',JSON.stringify(card))
    res.redirect('/')

})


app.listen(3000)