import express from "express";
import {getBlog,postBlog,showBlog,getEditBlog,editBlog,deleteBlog} from "../controllers/blogController.js";

const Router = express.Router();

Router.get("/",getBlog);
Router.post("/",postBlog);

Router.get("/:slug",showBlog);


// Need Middleware
Router.get("/:id",getEditBlog);
Router.put("/:id",editBlog);

Router.delete("/:id",deleteBlog);

export default Router;