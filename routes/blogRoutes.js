import express from "express";
import {getBlog,postBlog,showBlog,getEditBlog,editBlog,deleteBlog} from "../controllers/blogController.js";
import { checkAuth } from "../middlewares/authMiddleware.js";
import { isAuthor } from "../middlewares/isAuthorMiddleware.js";

const Router = express.Router();

Router.use(checkAuth);

Router.get("/",getBlog);
Router.post("/",postBlog);

Router.get("/:slug",showBlog);

// Need Middleware
Router.get("/edit/:slug",isAuthor,getEditBlog);
Router.put("/edit/:slug",isAuthor,editBlog);

Router.delete("/delete/:slug",isAuthor,deleteBlog);

export default Router;