const mongoose = require('mongoose');

// Defining the schema
const schema= new mongoose.Schema({
    Sender:{
        type:String,
        required:true
    },
    Reciver:{
        type:String,
        required:true
    },
    Message:{
        type:String,
        maxLength:50,
        required:true
    },
    Creation:{
        type:Date,
        required:true
    }
})


const chat=new mongoose.model('chat',schema);

module.exports=chat;