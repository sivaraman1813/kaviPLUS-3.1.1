
var app = require('express');
var mongoose = require('mongoose');
var bcrypt = require('bcryptjs');
mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost/KaviPLUS");
var db = mongoose.connection;


var SessionmanagementSchema = new mongoose.Schema({
	username: {
		type: String,
		index: true
	},
	lessonname: {
		type: String
	},
	pagenumber: {
		type: Number
	}
});


var Sessionmanagement = module.exports = mongoose.model('Sessionmanagement', SessionmanagementSchema);


module.exports.createSessionmanagement = function(newSessionmanagement, callback){
	newSessionmanagement.save(callback);
}

var Testsession = mongoose.model('sessionmanagements', SessionmanagementSchema);