
var app = require('express');
var mongoose = require('mongoose');
var bcrypt = require('bcryptjs');

var db = mongoose.connection;


var AssignedlessonSchema = new mongoose.Schema({
	studentname: {
		type: String,
		index: true
	},
	lessonname_fk:{
		type: String
	},
	status:{
		type: String
	},
	teachername_fk:{
		type: String
	},
	language_fk: {
		type: String
	},
        createdAt: { type: Date, required: true, default: Date.now }
});


var Assignedlesson = module.exports = mongoose.model('Assignedlessons', AssignedlessonSchema);

module.exports.createAssignedlesson = function(newAssignedlesson, callback){
	newAssignedlesson.save(callback);
}

var Testassignedlesson = mongoose.model('assignedlessons', AssignedlessonSchema);
