const mongoose = require('mongoose');

async function  connectDb() {
   
    try
    {

         await mongoose.connect("mongodb+srv://learn-node:krUnyky5X0R3rzjd@learn-node-backend.snvae5o.mongodb.net/hally");

        console.log("Connected to Database Successfully");
    } 
    catch(e) 
    {
        console.log("Error connecting to Database", e);
    }
    
}

module.exports = connectDb;