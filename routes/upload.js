var csv = require('fast-csv');
var mongoose = require('mongoose');
var User = require('../models/user');

exports.post = function (req, res) {
    if (!req.files)
        return res.status(400).send('No files were uploaded.');

    var authorFile = req.files.file;
    var authors = [];

    csv
        .parseString(authorFile.data.toString(), {
            headers: true,
            ignoreEmpty: true
        })
        .on("data", function (data) {
            data['_id'] = new mongoose.Types.ObjectId();

            authors.push(data);
        })
        .on("end", function () {
            User.create(authors, function (err, documents) {
                if (err) throw err;
            });
            var count = authors.length;
            res.render('registration_completion', { count: count });
            //res.send(authors.length + ' students have been successfully uploaded.');
        });
};