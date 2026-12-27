import express from "express";

import {getRegister,postRegister,getLogin,postLogin,Logout} from "../controllers/authController.js";

const Router = express.Router();

Router.get("/register",getRegister);
Router.post("/register",postRegister);

Router.get("/login",getLogin);
Router.post("/login",postLogin);

Router.delete("/logout",Logout);

export default Router;