require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require('cookie-parser')

//initializing app
const app = express();

//global middlewares
app.use(cors({
  origin: ["http://localhost:5173",`${process.env.client_url}`],
  methods:["GET","POST","PUT","DELETE"],
  credentials:true
}))
app.use(express.json());
app.use(cookieParser());
app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

//routes
const auth=require('./routes/auth');
const devauth=require('./routes/devauth')
const snb=require('./routes/snbroutes')
const user=require('./routes/users')
const inventory=require('./routes/inventoryroutes')
app.use('/api/',auth);
app.use('/api/dev/',devauth)
app.use('/api/snb',snb)
app.use('/api/users',user)
app.use('/api/inventory',inventory)

const mongooseOptions = {
  maxPoolSize: 10, // Maintain up to 10 socket connections
  serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
  socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
  family: 4, // Use IPv4, skip trying IPv6
  retryWrites: true,
  w: 'majority',
  retryReads: true
};

const connectdb = async () => {    
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}inventory_management`, mongooseOptions);
        const dbname=mongoose.connection.db.databaseName;
        console.log(`Connected to ${dbname} database`)
        app.listen(process.env.PORT,()=>{
            console.log(`server running on http://localhost:${process.env.PORT}`)
        })
    } catch (error) {
        console.log("Error connecting to MongoDB: ", error);
        process.exit(1);
    }
}

connectdb();