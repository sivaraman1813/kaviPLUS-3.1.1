
var app = require('express');
var mongoose = require('mongoose');
var bcrypt = require('bcryptjs');

mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost/KaviPLUS");

var db = mongoose.connection;

// User Schema
var UserSchema = mongoose.Schema({
	username: {
		type: String,
		index: true
	},
	password: {
		type: String
	},
	studentname: {
		type: String
	},
	name: {
		type: String
	},
	age: {
		type: Number
	},
	school: {
		type: String
	},
	classname: {
		type: String
	},
	ilike: {
		type: String
	},
	idislike: {
		type: String
	},
	backgroundcolor: {
		type: String
	},
	scancolor: {
		type: String
	},
	textcolor: {
		type: String
	},
	textsize: {
		type: String
	},
	operationalmode: {
		type: Number
	},
	teachername_fk: {
		type: String
	},
        createdAt: { type: Date, required: true, default: Date.now }
});


var User = module.exports = mongoose.model('User', UserSchema);


module.exports.getUserById = function(id, callback){
	User.findById(id, callback);
}


module.exports.getUserByUsername = function(username, callback){
	var query = {username: username};
	User.findOne(query, callback);
}

module.exports.comparePassword = function(candidatePassword, hash, callback){
	bcrypt.compare(candidatePassword, hash, function(err, isMatch) {
    	callback(null, isMatch);
	});
}

module.exports.createUser = function(newUser, callback){
	bcrypt.genSalt(10, function(err, salt) {
    	bcrypt.hash(newUser.password, salt, function(err, hash) {
   			newUser.password = hash;
   			newUser.save(callback);
    	});
	});
}


//var Test = mongoose.model('users', UserSchema);
//var Tests = mongoose.model('pagedetails', PagedetailSchema);
//var Testlesson = mongoose.model('lessonmasters', LessonmasterSchema);
