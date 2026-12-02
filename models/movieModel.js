const mongoose = require('mongoose')


const movieSchema = mongoose.Schema({
    title:{type:String,required:true},
    description:{type:String,required:true},
    rating:Number,
    img_URL:String
})

const MOVIE = mongoose.model("movies",movieSchema)

module.exports =MOVIE