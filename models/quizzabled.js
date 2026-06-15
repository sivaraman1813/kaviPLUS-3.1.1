
var app = require('express');
var mongoose = require('mongoose');
var bcrypt = require('bcryptjs');

var db = mongoose.connection;


var QuizzabledSchema = new mongoose.Schema({
	studentregno: {
		type: String,
		index: true
	},
	name: {
		type: String
	},
	group: {
		type: String
	},
	schoolname: {
		type: String
	},
	totalQuestions: {
		type: Number
	},
	correctAns: {
		type: Number
	},
	wrongAns: {
		type: Number
	},
	testcompletionstatus: {
		type: String
	},
	teachername_fk: {
		type: String
	},
	time: {
		type: String
	},
	createdAt: { type: Date, required: true, default: Date.now }
});


var Quizzabled = module.exports = mongoose.model('Quizzabled', QuizzabledSchema);

module.exports.createQuizzabled = function (newQuizzabled, callback) {
	newQuizzabled.save(callback);
}

var Testlesson = mongoose.model('quizzableds', QuizzabledSchema);
