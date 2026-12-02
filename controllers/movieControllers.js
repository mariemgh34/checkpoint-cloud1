const MOVIE = require("../models/movieModel")


const findAllMovies = async(req,res)=>{
   try {
        const movies =await MOVIE.find()
        res.status(200).json({"msg":"Get All Movies",movies})
   } catch (error) {
    res.status(500).json({"msg":"Something went wrong !"})
   }
}

const createMovie = async(req,res)=>{
   try {
        const {title,rating,description,img_URL} =req.body
        const movie =await MOVIE.create({title,rating,description,img_URL})
        res.status(201).json({"msg":"New Movie Create",movie})
   } catch (error) {
    res.status(500).json({"msg":"Something went wrong !"})
   }
}

const deleteMovieById = async(req,res)=>{
   try {
    const {id} =req.params
    const x =await MOVIE.findByIdAndDelete(id)
    res.status(200).json({"msg":"Movie Deleted",x})
   } catch (error) {
    res.status(500).json({"msg":"Something went wrong !","error":error})
   }
}

const updateMovieById = async(req,res)=>{
   try {
    const {id} =req.params
    const movie =await MOVIE.findByIdAndUpdate(id,req.body,{new:true})
    res.status(200).json({"msg":"Movie Updtaed",movie})
   } catch (error) {
    res.status(500).json({"msg":"Something went wrong !","error":error})
   }
}


module.exports = {findAllMovies,createMovie,deleteMovieById,updateMovieById}