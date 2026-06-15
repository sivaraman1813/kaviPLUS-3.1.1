
var app = require('express');
var mongoose = require('mongoose');
var bcrypt = require('bcryptjs');

var db = mongoose.connection;

var PagedetailSchema = new mongoose.Schema({
	pagetitle: {
		type: String,
		index: true
	},
	toptext: {
		type: String
	},
	middletext: {
		type: String
	},
	bottomtext: {
		type: String
	},
	imagepath: {
		type: String
	},
	lessonname_fk: {
		type: String
	},
	pagenumber: {
		type: Number
	},
	layoutNo: {
		type: Number
	},
	teachername_fk: {
		type: String
	},
        createdAt: { type: Date, required: true, default: Date.now }
});

var Pagedetail = module.exports = mongoose.model('Pagedetails', PagedetailSchema);

module.exports.createPagedetail = function(newPagedetail, callback){
	//newPagedetail.lessonmaster.push(lessonmaster._id);
	newPagedetail.save(callback);
}

var Tests = mongoose.model('pagedetails', PagedetailSchema);
