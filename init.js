const mongoose = require('mongoose');

const chat=require('./models/chat.js');

main()
    .then(()=>{
        console.log("connection to db successful")
    })
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/txtmsgr');

  
}
// Inserting a document into mongodb
chat.insertMany([
    {
    Sender: "Sam",
    Reciver:"San",
    Message:"Send food",
    Creation:new Date()
},
{
    Sender: "Sap",
    Reciver:"Sal",
    Message:"Send money",
    Creation:new Date()
},
{
    Sender: "Saa",
    Reciver:"Sag",
    Message:"Send keys",
    Creation:new Date()
},
{
    Sender: "Sak",
    Reciver:"Sav",
    Message:"Send brush",
    Creation:new Date()
}

])
