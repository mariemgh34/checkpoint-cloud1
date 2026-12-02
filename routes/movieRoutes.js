const express = require('express')
const router = express.Router()
const MOVIE =require('../models/movieModel')
const { findAllMovies, createMovie ,deleteMovieById,updateMovieById} = require('../controllers/movieControllers')

router.get('/',findAllMovies)
router.post('/newMovie',createMovie)
router.delete('/:id',deleteMovieById)
router.put("/:id",updateMovieById)

module.exports = router