import mongoose  from "mongoose";
import express from 'express'
// import {post,story,suggession,follower} from './mongoosedb.js'
import cors from 'cors'

const app = express()
app.use(cors());
app.use(express.json());
const PORT = 3000
let post =  [
    {
      "id": "1",
      "post_id": "101",
      "image_url": "src/assets/post1.webp",
      "caption": "Lost in the beauty of nature! 🌿✨ #NatureLover",
      "liked": false,
      "likes_count": 2307,
      "user": {
        "user_id": "001",
        "username": "nature_lover",
        "profile_picture": "src/assets/profile1.webp"
      }
    },
    {
      "id": "2",
      "post_id": "102",
      "image_url": "src/assets/post2.webp",
      "caption": "Delicious meal of the day! 🍕😍 #Foodie",
      "liked": false,
      "likes_count": 1800,
      "user": {
        "user_id": "002",
        "username": "foodie_john",
        "profile_picture": "src/assets/profile2.webp"
      }
    },
    {
      "id": "3",
      "post_id": "103",
      "image_url": "src/assets/post3.webp",
      "caption": "Wanderlust mode: ON! ✈️🏔️ #TravelMore",
      "liked": false,
      "likes_count": 2750,
      "user": {
        "user_id": "003",
        "username": "travel_diaries",
        "profile_picture": "src/assets/profile3.webp"
      }
    },
    {
      "id": "4",
      "post_id": "104",
      "image_url": "src/assets/post4.webp",
      "caption": "No pain, no gain! 💪🔥 #FitnessLife",
      "liked": true,
      "likes_count": 3200,
      "user": {
        "user_id": "004",
        "username": "fitness_freak",
        "profile_picture": "src/assets/profile4.webp"
      }
    },
    {
      "id": "5",
      "post_id": "105",
      "image_url": "src/assets/post5.webp",
      "caption": "Creativity never goes out of style! 🎨✨ #Artist",
      "liked": true,
      "likes_count": 1950,
      "user": {
        "user_id": "005",
        "username": "artsy_minds",
        "profile_picture": "src/assets/profile5.webp"
      }
    },
    {
      "id": "6",
      "post_id": "106",
      "image_url": "src/assets/post6.webp",
      "caption": "Coding my way to success! 💻🚀 #TechLife",
      "liked": false,
      "likes_count": 2500,
      "user": {
        "user_id": "006",
        "username": "tech_genius",
        "profile_picture": "src/assets/profile6.webp"
      }
    },
    {
      "id": "7",
      "post_id": "107",
      "image_url": "src/assets/post7.webp",
      "caption": "Who let the dogs out? 🐶🐾 #PetLover",
      "liked": true,
      "likes_count": 3100,
      "user": {
        "user_id": "007",
        "username": "pet_world",
        "profile_picture": "src/assets/profile7.webp"
      }
    },
    {
      "id": "8",
      "post_id": "108",
      "image_url": "src/assets/post8.webp",
      "caption": "Dream ride of the day! 🏎️🔥 #CarLover",
      "liked": false,
      "likes_count": 2800,
      "user": {
        "user_id": "008",
        "username": "car_addict",
        "profile_picture": "src/assets/profile8.webp"
      }
    },
    {
      "id": "9",
      "post_id": "109",
      "image_url": "src/assets/post9.webp",
      "caption": "Feeling the beats! 🎧🎵 #MusicLife",
      "liked": true,
      "likes_count": 2700,
      "user": {
        "user_id": "009",
        "username": "music_vibes",
        "profile_picture": "src/assets/profile9.webp"
      }
    },
    {
      "id": "10",
      "post_id": "110",
      "image_url": "src/assets/post10.webp",
      "caption": "Style speaks louder than words! 👗✨ #Fashionista",
      "liked": false,
      "likes_count": 3300,
      "user": {
        "user_id": "010",
        "username": "fashionista",
        "profile_picture": "src/assets/profile10.webp"
      }
    }
]
let story =  [
    {
      "id": "0",
      "username": "itz_me_sithes",
      "profile_picture": "/src/assets/mee.webp",
      "image": "/src/assets/story0.webp"
    },
    {
      "id": "1",
      "username": "nature_lover",
      "profile_picture": "/src/assets/profile1.webp",
      "image": "/src/assets/story1.webp"
    },
    {
      "id": "2",
      "username": "foodie_john",
      "profile_picture": "/src/assets/profile2.webp",
      "image": "/src/assets/story2.webp"
    },
    {
      "id": "3",
      "username": "travel_diaries",
      "profile_picture": "/src/assets/profile3.webp",
      "image": "/src/assets/story3.webp"
    },
    {
      "id": "4",
      "username": "fitness_freak",
      "profile_picture": "/src/assets/profile4.webp",
      "image": "/src/assets/story4.webp"
    },
    {
      "id": "5",
      "username": "artsy_minds",
      "profile_picture": "/src/assets/profile5.webp",
      "image": "/src/assets/story5.webp"
    },
    {
      "id": "6",
      "username": "tech_genius",
      "profile_picture": "/src/assets/profile6.webp",
      "image": "/src/assets/story6.webp"
    },
    {
      "id": "7",
      "username": "pet_world",
      "profile_picture": "/src/assets/profile7.webp",
      "image": "/src/assets/story7.webp"
    },
    {
      "id": "8",
      "username": "car_addict",
      "profile_picture": "/src/assets/profile8.webp",
      "image": "/src/assets/story8.webp"
    },
    {
      "id": "9",
      "username": "music_vibes",
      "profile_picture": "/src/assets/profile9.webp",
      "image": "/src/assets/story9.webp"
    },
    {
      "id": "10",
      "username": "fashionista",
      "profile_picture": "/src/assets/profile10.webp",
      "image": "/src/assets/story10.webp"
    }
]
let suggession =  [
    {
      "id":"1",
        "username": "nature_lover",
        "profile_picture": "src/assets/profile1.webp"
    },
    {
      "id": "2",
        "username": "foodie_john",
        "profile_picture": "src/assets/profile2.webp"
    },
    {
      "id": "3",
        "username": "travel_diaries",
        "profile_picture": "src/assets/profile3.webp"
    },
    {
      "id":"4",
        "username": "fitness_freak",
        "profile_picture": "src/assets/profile4.webp"
    },
    {
      "id": "5",
        "username": "artsy_minds",
        "profile_picture": "src/assets/profile5.webp"
    },
    {
      "id":"6",
        "username": "tech_genius",
        "profile_picture": "src/assets/profile6.webp"
    },
    {
      "id": "7",
        "username": "pet_world",
        "profile_picture": "src/assets/profile7.webp"
    },
    {
      "id":"8",
        "username": "car_addict",
        "profile_picture": "src/assets/profile8.webp"
    },
    {
      "id": "9",
        "username": "music_vibes",
        "profile_picture": "src/assets/profile9.webp"
    },
    {
      "id": "10",
        "username": "fashionista",
        "profile_picture": "src/assets/profile10.webp"
    }
]
let follower = [

]

// main().catch((e)=>console.log(e.message))

// async function main(){
//     await mongoose.connect("mongodb://localhost/instagram").
//     then(()=>console.log("connected"))
    // const user = await  users.find()       
    
    // app.get('/user',(req,res)=>{
        //     res.send(user)
        // })
        app.get('/posts',async (req,res)=>{
            const temp = await post.find()
            res.send(temp)
        })
        app.get('/posts/:id',async(req,res)=>{
            const temp = await post.find({"id":req.params.id})
            res.send(temp)
        })
        app.patch('/posts/:id', async(req,res)=>{
            const id =  req.params.id
            const liked = req.body.liked  
            const likes = req.body.likes_count
            await post.updateOne({"id":id},{$set:{"liked": liked , "likes_count":likes}})
        })
        app.get('/storys',async(req,res)=>{
            const storys = await  story.find()    
            res.send(storys)
        })
        app.get('/storys/:id', async (req,res)=>{
            const temp = await story.find({"id":req.params.id})
            res.send(temp)
        })
        app.get('/suggessions',async(req,res)=>{
            const suggessions = await  suggession.find()    
            res.send(suggessions)
        })
        app.get('/suggessions/:id',async (req , res)=>{
            const temp = await suggession.find({"id":req.params.id})
            res.send(temp)
        })
        app.delete('/suggessions/:id',async(req,res)=>{
            await suggession.deleteOne({"id":req.params.id})
            console.log("deleted")
        })
        app.post('/suggessions',async (req , res)=>{
            console.log(req.body)
            await suggession.insertOne({"id":req.body.id,"username":req.body.username , "profile_picture":req.body.profile_picture})
            console.log("insertedinsuggession")
            res.send("insertedinsuggession")
        })
        app.get('/followers',async(req,res)=>{
            const followers = await  follower.find()  
            res.send(followers)
        })
        app.get('/followers/:id',async (req , res)=>{
            const temp = await follower.find({"id":req.params.id})
            res.send(temp)
        })
        app.post('/followers',async (req , res)=>{
            console.log(req.body.profile_picture)
            await follower.insertOne({"id":req.body.id,"username":req.body.username ,"profile_picture":req.body.profile_picture})
            console.log("insertedinfollow")
            res.send("inserted")
        })
        app.delete('/followers/:id',async(req,res)=>{
            await follower.deleteOne({"id":req.params.id})
            console.log("deletedinfollow")
        })
        
    // console.log(`users ${user}`)  
    // console.log(`posts ${posts}`)  
    // console.log(`storys ${storys}`)  
    // console.log(`suggessions ${suggessions}`)  
    // console.log(`followers ${followers}`)  
    app.listen(PORT,()=>console.log(`server running in port ${PORT}`))

// }