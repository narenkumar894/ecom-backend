const UserRoute = require("./route/UserRoutes.js");
const express=require("express");
const app=express();
const dotenv=require("dotenv");
const connectdb=require("./config/db.js");
dotenv.config();
connectdb();
app.use(express.json());
app.use("/api", UserRoute);
const PORT=process.env.PORT;
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})