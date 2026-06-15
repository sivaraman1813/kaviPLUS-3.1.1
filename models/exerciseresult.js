
var app = require('express');
var mongoose = require('mongoose');
var bcrypt = require('bcryptjs');

var db = mongoose.connection;

var ExerciseresultSchema = new mongoose.Schema({
	studentname_fk: {
		type: String,
		index: true
	},
	exercisename_fk: {
		type: String
	},
	lessonname_fk: {
		type: String
	},
	questionnumber: {
		type: Number
	},
	studentoption: {

	},
	answerstatus: {
		type: Number
	},
    teachername_fk: {
        type: String
    },
    attempts_cnt: {
    	type: Number
    },
    createdAt: { type: Date, required: true, default: Date.now }
});

var Exerciseresult = module.exports = mongoose.model('Exerciseresults', ExerciseresultSchema);

module.exports.createExerciseresult = function(newExerciseresult, callback){
	//newPagedetail.lessonmaster.push(lessonmaster._id);
	newExerciseresult.save(callback);
}

var Testexercise = mongoose.model('exerciseresults', ExerciseresultSchema);
