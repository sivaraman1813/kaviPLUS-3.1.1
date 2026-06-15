
var app = require('express');
var mongoose = require('mongoose');
var bcrypt = require('bcryptjs');

var db = mongoose.connection;

var ExercisedetailSchema = new mongoose.Schema({
	exercisename_fk: {
		type: String,
		index: true
	},
	lessonname_fk: {
		type: String
	},
	exercisetype: {
		type: Number
	},
	questiontext: {
		type: String
	},
	questionimage: {
		type: String
	},
	option1text: {
		type: String
	},
	option1image: {
		type: String
	},
	option2text: {
		type: String
	},
	option2image: {
		type: String
	},
	option3text: {
		type: String
	},
	option3image: {
		type: String
	},
	option4text: {
		type: String
	},
	option4image: {
		type: String
	},
	questionnumber: {
		type: Number
	},
	answeroption: {

	},
	teachername_fk: {
		type: String,
	},
        createdAt: { type: Date, required: true, default: Date.now }
});

var Exercisedetail = module.exports = mongoose.model('Exercisedetails', ExercisedetailSchema);

module.exports.createExercisedetail = function(newExercisedetail, callback){
	//newPagedetail.lessonmaster.push(lessonmaster._id);
	newExercisedetail.save(callback);
}

var Testexercise = mongoose.model('exercisedetails', ExercisedetailSchema);
