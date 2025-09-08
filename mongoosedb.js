import mongoose from 'mongoose'
// const user = mongoose.Schema({
//         user_id: String,
//         username: String,
//         profile_picture: String
// })
const posts = mongoose.Schema({
    id: String,
    post_id: String,
    image_url: String,
    caption: String,
    liked: Boolean,
    likes_count: Number,
    user:{
        user_id: String,
        username: String,
        profile_picture: String
    }
})
const storys = mongoose.Schema({
    id: String,
    username: String,
    profile_picture: String,
    image: String
})
const suggessions = mongoose.Schema({
    id: String,
    username: String,
    profile_picture: String
})
const followers = mongoose.Schema({
    id:String,
    username:String,
    profile_picture: String
})
// const users = mongoose.model("user",user)
const post = mongoose.model("posts",posts)
const story = mongoose.model("storys",storys)
const suggession = mongoose.model("suggessions",suggessions)
const follower = mongoose.model("followers",followers)
export {post,story,suggession,follower}
