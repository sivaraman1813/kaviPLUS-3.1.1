
var app = require('express');
var mongoose = require('mongoose');
var bcrypt = require('bcryptjs');
mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost/KaviPLUS");
var db = mongoose.connection;


var TeacherloginSchema = mongoose.Schema({
	name:{
		type: String,
     	index: true
	},
	username: {
		type: String,
	},
	password: {
		type: String
	},
	school: {
		type: String
	},
	resetPasswordToken: {
		 type: String
	},
    resetPasswordExpires: {
    	 type: Date
    },
    isVerified: { type: Boolean, default: false },
    createdAt: { type: Date, required: true, default: Date.now }
});


var Teacherlogin = module.exports = mongoose.model('Teacherlogin', TeacherloginSchema);


module.exports.getTeacherloginById = function(id, callback){
	Teacherlogin.findById(id, callback);
}

module.exports.getTeacherloginByUsername = function(username, callback){
	var query = {username: username};
	Teacherlogin.findOne(query, callback);
}

module.exports.comparePassword = function(candidatePassword, hash, callback){
	bcrypt.compare(candidatePassword, hash, function(err, isMatch) {
    	callback(null, isMatch);
	});
}

module.exports.createTeacherlogin = function(newTeacherlogin, callback){
	bcrypt.genSalt(10, function(err, salt) {
    	bcrypt.hash(newTeacherlogin.password, salt, function(err, hash) {
   			newTeacherlogin.password = hash;
   			newTeacherlogin.save(callback);
    	});
	});
}
