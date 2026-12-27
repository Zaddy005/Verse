import mongoose, { mongo } from "mongoose";
import crypto from "node:crypto";

const blogSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true
    },
    slug:{
        type:String,
        required:true,
        unique:true
    },
    description:{
        type:String,
        required:true,
    },
    author:{
        type:mongoose.Schema.ObjectId,
        ref:"User",
        required:true
    }
},{
    timestamps:true
});

blogSchema.pre("validate",function(){
    if(this.slug || !this.title) return

    const base = this.title
        .toLowerCase()
        .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-") // spaces and symbols become -
        .replace(/^-+|-+$/g, "");              // trim - from both ends
        
    const suffix = crypto.randomBytes(3).toString("hex");
    this.slug = base ? `${base}-${suffix}` : suffix;
});

export default mongoose.model("Blog",blogSchema);