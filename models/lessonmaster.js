
var app = require('express');
var mongoose = require('mongoose');
var bcrypt = require('bcryptjs');

var db = mongoose.connection;


var LessonmasterSchema = new mongoose.Schema({
	lessonname: {
		type: String,
		index: true
	},
	teachername_fk: {
		type: String
	},
	lesssonsharing: {
		type: Number
	},
	voiceover: {
		type: String
	},
        createdAt: { type: Date, required: true, default: Date.now }
});


var Lessonmaster = module.exports = mongoose.model('Lessonmaster', LessonmasterSchema);

module.exports.createLessonmaster = function(newLessonmaster, callback){
	newLessonmaster.save(callback);
}

var Testlesson = mongoose.model('lessonmasters', LessonmasterSchema);
