var express = require('express');
var router = express.Router();

var template = require('./template.js');
var upload = require('./upload.js');


var url = process.env.MONGODB_URI || "mongodb://localhost:27017/";
/* GET home page. */
router.get('/', function (req, res, next) {
  res.render('index');
});


router.use('/post',require('./Kaviedu.js'))

router.get('/groupA', function (req, res, next) {
  res.render('studentlogin');
});

router.get('/groupB', function (req, res, next) {
  res.render('studentlogingroupB');
});

router.get('/groupC', function (req, res, next) {
  res.render('studentlogingroupC');
});

router.get('/groupD', function (req, res, next) {
  res.render('studentlogingroupD');
});


router.get('/prelims', function (req, res, next) {
  res.render('prelimsstudentlogin');
});

router.get('/registration', function (req, res) {
  res.render('registration');
});
router.get('/template', template.get);
router.post('/registration_completion', upload.post);

module.exports = router;
