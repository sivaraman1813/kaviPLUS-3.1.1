
var app = require('express');
var mongoose = require('mongoose');
var bcrypt = require('bcryptjs');

var db = mongoose.connection;


var ExercisemasterSchema = new mongoose.Schema({
	exercisename: {
		type: String
	},
	lessonname_fk: {
		type: String,
		index: true
	},
	teachername_fk: {
		type: String
	},
        createdAt: { type: Date, required: true, default: Date.now }
});


var Exercisemaster = module.exports = mongoose.model('Exercisemaster', ExercisemasterSchema);

module.exports.createExercisemaster = function(newExercisemaster, callback){
	newExercisemaster.save(callback);
}

var Testexercise = mongoose.model('exercisemasters', ExercisemasterSchema);
