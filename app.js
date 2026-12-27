import express from "express";
import dotenv from "dotenv";
import session from "express-session";
import flash from "connect-flash";
import MongoStore from "connect-mongo";
import mongoose from "mongoose";
import methodOverride from "method-override";


import {connectDB} from "./config/db.js";

// Middlewares
import { checkAuth } from "./middlewares/authMiddleware.js";

// Routes
import authRoutes from "./routes/authRoutes.js";
import blogRoutes from "./routes/bothRoutes.js";

dotenv.config();

// DB connection
connectDB();

const app = express();
const PORT = process.env.PORT

// Middlewares
app.set("view engine","ejs"); // for ejs
app.use(express.static("public")); // for css and js file
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"))
app.use(session({
    secret:process.env.SESSION_SECRET,
    resave:false,
    saveUninitialized:false,
    cookie:{
        maxAge:1000 * 60 * 60 * 24
    },
    store:MongoStore.create({
        client:mongoose.connection.getClient()

    })
}));

app.use(flash());

app.use((req,res,next)=>{
    res.locals.user = req.session.user;
    res.locals.success = req.session.flash? req.flash("success") : [];
    res.locals.error = req.session.flash? req.flash("error") : []      ;
    next();
})

// Routes
app.get("/",checkAuth,(req,res)=>{
    res.render("index")
});
app.use("/",authRoutes);
app.use("/blogs",blogRoutes);

app.listen(PORT,()=>{
    console.log(`Server is running on http://localhsot:${PORT}`)
})
