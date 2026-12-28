import Blog from "../models/Blog.js";
import Follow from "../models/Follow.js";

export const getFeed = async(req,res)=>{
    const followingIds = await Follow
        .find({follower:req.session.user.id})
        .distinct("following");

    const isExplore = followingIds.length === 0;
    const filter = isExplore ? {} : {author:{$in: followingIds}};

    const blogs = await Blog
        .find(filter)
        .sort({createdAt:-1})
        .limit(20)
        .populate("author","username");

    res.render("index",{blogs});
}

export const getBlog = (req,res)=>{
    res.render("blogs/createBlog");
};
export const postBlog = async (req,res)=>{
    const {title,description} = req.body;
    
    if(!title || !description){
        req.flash("error","All field are required");
        return res.redirect("/blogs");
    }

    const author = req.session.user.id;

    const blog = await Blog.create({
        title,
        description,
        author
    });

    res.redirect(`/blogs/${encodeURIComponent(blog.slug)}`);
};

export const showBlog = async (req,res)=>{
    const blog = await Blog.findOne({slug:req.params.slug}).populate("author","username");
    if(!blog) return res.status(404).send("Blog not found");
    res.render("blogs/showBlog",{ blog })
};

export const getEditBlog = async (req,res)=>{
    const blog = await Blog.findOne({slug:req.params.slug,author:req.session.user.id});
    res.render("blogs/editBlog",{blog});
};

export const editBlog = async (req,res)=>{
    const title = req.body.title.trim();
    const description = req.body.description.trim();
    let blog = await Blog.findOne({slug:req.params.slug,author:req.session.user.id});
    if(!blog){
        return res.status(404).send("Blog not found");
    }

    blog.title = title;
    blog.description = description;

    await blog.save();
    blog = await blog.populate("author","username");

    res.render("blogs/showBlog",{blog});
};

export const deleteBlog = async(req,res)=>{
    const deleteBlog = await Blog.findOneAndDelete({slug:req.params.slug});
    if(!deleteBlog){
        return res.status(404).send("Blog not found");
    }

    res.redirect("/");
}