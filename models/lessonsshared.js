
var app = require('express');
var mongoose = require('mongoose');
var bcrypt = require('bcryptjs');

var db = mongoose.connection;


var LessonssharedSchema = new mongoose.Schema({
	teachername_fk: {
		type: String,
		index: true
	},
	lessonname_fk: {
		type: String
	},
	teachernames_shared:{
		type: String
	},
	schoolname: {
		type: String
	}
});


var Lessonsshared = module.exports = mongoose.model('Lessonsshared', LessonssharedSchema);

module.exports.createLessonsshared = function(newLessonsshared, callback){
	newLessonsshared.save(callback);
}

var Testlesson = mongoose.model('lessonsshareds', LessonssharedSchema);