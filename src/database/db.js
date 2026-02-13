const mongoose = require('mongoose');
require("dotenv").config();

async function  connectDb() {
   
    try
    {

         await mongoose.connect(process.env.MONGODB_URI);

        console.log("Connected to Database Successfully");
    } 
    
    catch(e) 
    {
        console.log("Error connecting to Database", e);
    }
    
}

module.exports = connectDb;