import Blog from "../models/Blog.js";

export const isAuthor = async (req,res,next)=>{
    const userId = req.session.user.id;
    const blog = await Blog.findOne({slug:req.params.slug});
    if(!blog) return res.status(404).send("Blog not found");


    const authoerId = blog.author.toString();
    if(authoerId !== userId){
        req.flash("error","u can't edit this post")
        return res.redirect("/");
    }
    next();
}