// Added by arockiajeyson
// storing exercise name and email id

const mongoose =require('mongoose')

const exercise = new mongoose.Schema({
    exerciseName:{type:String},
    email:{type:String}
})

const exerciseModel =mongoose.model('SB Exercise Master',exercise)
module.exports=exerciseModel 