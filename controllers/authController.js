import User from "../models/User.js";
import bcrypt from "bcryptjs";

export const getRegister = (req,res)=>{
    res.render("auth/register");
}
export const postRegister = async (req,res)=>{
    const name = req.body.name?.trim();
    const username = req.body.username?.trim().toLowerCase();
    const email = req.body.email?.trim().toLowerCase();
    const password = req.body.password;

    if(!name || !username || !email || !password){
        req.flash("error","All fields are required");
        return res.redirect("/register");
    }

    try{
        const checkUser = await User.findOne({
            $or:[{email},{username}]
        });
        if(checkUser){
            req.flash("error","Email or username already exists");
            return res.redirect("/register");
        }

        const hash = await bcrypt.hash(password,10);
        await User.create({
            name,
            username,
            email,
            password:hash
        });

        req.flash("success","User created successfully. Please login");
        res.redirect("/login");
    }catch(error){
        console.error("Registration failed:",error);
        req.flash("error","Registration failed. Please try again");
        res.redirect("/register");
    }
}

export const getLogin = (req,res)=>{
    res.render("auth/login");
}
export const postLogin = async(req,res)=>{
    const username = req.body.username?.trim().toLowerCase();
    const password = req.body.password;

    if(!username || !password){
        req.flash("error","All fields are required");
        return res.redirect("/login");
    }

    const user = await User.findOne({username});
    if(!user){
        req.flash("error","Invalid user name or password")
        return res.redirect("/login");
    }


    const checkPassword = await bcrypt.compare(password,user.password,);

    if(!checkPassword){
        req.flash("error","Password doesn't match");
        return res.redirect("/login");
    }

    // session 
    req.session.regenerate((err)=>{
        if(err) console.log(err);
        req.session.user = {
            id: user._id,
            name:user.name,
            email:user.email,
        }

        req.flash("success","Login Successfully");
        req.session.save((err)=>{
            if (err) return next(err);
            res.redirect("/");
        });
    });
}

export const Logout = (req,res)=>{
    req.session.destroy(()=>{
        res.clearCookie("connect.sid");
        return res.redirect("/login");
    });
}