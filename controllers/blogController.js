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
        res.redirect("/blogs");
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

export const getEditBlog = (req,res)=>{

};
export const editBlog = (req,res)=>{};

export const deleteBlog = (req,res)=>{}