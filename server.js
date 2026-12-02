const mongoose = require('mongoose')
const dotenv = require('dotenv')
const cors =require('cors')
const express =require('express')
const app = express()
dotenv.config()
const port = process.env.PORT || 4001
app.use(cors())

mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("DB connected")
}).catch(err=>console.log(err))

app.use(express.json())
app.use(express.static('./client/build'));
app.get("*", (req, res) => {
   res.sendFile(path.resolve(__dirname, "client", "build",
   "index.html"));
});
app.use('/api/v1/movies',require('./routes/movieRoutes'))

app.listen(port,(err)=>{
    err? console.log("Error occur while trying to connect to port :",port,"error :",err)
    :
    console.log("Server is running in port :",port)
})

