// Requiring the necessary packages

const express=require('express');
const app=express();
const mongoose = require('mongoose');
const path=require('path');
const chat=require('./models/chat.js');
const methodOverride = require('method-override');

main()
    .then(()=>{
        console.log("connection to db successful")
    })
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/txtmsgr');

  
}
// ejs
app.set("views", path.join(__dirname, "views"))
app.set('view engine','ejs')
app.use(express.static(path.join(__dirname,"public")))
app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'))

// Index route

app.get('/chats',async (req,res)=>{
    let chat_1= await chat.find();
    console.log(chat_1);
    res.render('index.ejs',{chat_1})
})

app.get('/chats/new',(req,res)=>{
    
    res.render('form.ejs')
})

app.get('/chats/:id/edit',async(req,res)=>{
    let {id}=req.params;
    let chat1=await chat.findById(id);
    
    res.render('editform.ejs',{chat1})
})
// Create route
app.post('/chats',(req,res)=>{
    let {Sender,Reciver,Message}=req.body;
    let newChat=new chat({
        Sender:Sender,
        Reciver:Reciver,
        Message:Message,
        Creation:new Date()
    })
    newChat.save()
        .then((res)=>{
            console.log(res);
        })
    res.redirect('/chats');
})


// Update
app.put('/chats/:id',async(req,res)=>{
     let {id}=req.params;
     let {Message:Message}=req.body;
     
     let updatedChat=await chat.findByIdAndUpdate(id,{Message:Message},{runValidators:true ,new:true})
    res.redirect('/chats')

})

// Destroy 
app.delete('/chats/:id',async (req,res)=>{
    let {id}=req.params;
    await chat.findByIdAndDelete(id)
    res.redirect('/chats');
})
// Express routing
app.get('/',(req,res)=>{
    res.send('root working')

})

// Express intialisation
const port =8080;
app.listen(port,()=>{
    console.log(`Listening on ${port}`);
})