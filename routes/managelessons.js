var express = require('express');
var router = express.Router();
var multer = require('multer');
const path = require('path');
//const LanguageDetect = require('languagedetect');
//const lngDetector = new LanguageDetect();
//var guessLanguage = require('guessLanguage');
var unicode;
var lesspgnum = 0;
var mysort = { pagenumber: 1 };
var matchret = "";
const PDFDocument = require('pdfkit');
const fs = require('fs');
var exercise_arr;
var storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/')
  },
  filename: function (req, file, cb) {
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    var teachermailid = teacherUN.split('@');
    var d = new Date();
    var n = d.getHours();
    var nn = d.getMinutes();
    var month = d.getMonth() + 1;
    console.log("inside storage");
    console.log(file.originalname);
    cb(null, teachermailid[0] + "-" + d.getDate() + "-" + month + "-" + d.getFullYear() + "_" + file.originalname)
  }
})

var videoStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    console.log(file.originalname);
    cb(null, 'uploads/')
  }, // Destination to store video 
  filename: function (req, file, cb) {
    cb(null, file.originalname)
  }
});

var videoUpload = multer({ storage: videoStorage })

var d = new Date();
var upload = multer({ storage: storage });

//var upload = multer({dest: './uploads'});
var passport = require('passport');
var passport1 = require('passport');
var LocalStrategy = require('passport-local').Strategy;
var LocalStrategy1 = require('passport-http').Strategy;
var MongoClient = require('mongodb').MongoClient;
var cookie = require('cookie');
var session = require('express-session');
var url = process.env.MONGODB_URI || "mongodb://localhost:27017/";
var mongo = require('mongodb');
var ObjectId = require('mongodb').ObjectID;
var bcrypt = require('bcryptjs');
var async = require('async');
var crypto = require('crypto');
var nodemailer = require('nodemailer');
var xoauth2 = require('xoauth2');
var User = require('../models/user');
var Teachersessiondata = require('../models/teachersessiondata');
var del_stuid;
var edit_stuid;
var app = express();
var sessionid;
var teachersessiondata;
var teachersessionuniqID;
var teacherUN;
var query;
var myquery;
var myquery2;
var imgsplit;
var imgtemp;
var textsplit;
var texttemp;
var assignsplit;
var assignstudentlist;
var selpageid;
var selquesid;
let selpagenumber;
var temp_objid;
var Pagedetail = require('../models/pagedetail');
var Lessonmaster = require('../models/lessonmaster');
var Assignedlesson = require('../models/assignedlesson');
var Teachersessiondata = require('../models/teachersessiondata');
var pagenumber = 0;
var category_name;
var app = express();
var teachersessiondata;
var teachersessionuniqID;
var temp_teachername;
var teacherUN;
var totalQN;
var query;
var myquery;
var myquery2;
var assignedflag;
var deleteidarr;
let deletepgnumarr;
let lesson_existflag;
let categories = [["actions", 10], ["activities", 15], ["animals", 16], ["basic_needs", 17], ["bathroom_items", 11], ["body_parts", 27], ["common_objects", 29], ["descriptors", 11], ["drinks", 13], ["electrical_Items", 3], ["fast_food", 4], ["feelings", 11], ["food_breakfast", 14], ["food_items", 10], ["food_snacks", 4], ["fruits", 13], ["garment_dresses", 13], ["grammar", 30], ["home_appliances", 8], ["household_items", 18], ["insects_birds", 5], ["kitchen_items", 10], ["learning_aids", 21], ["occupation", 11], ["people", 20], ["places", 23], ["places_more", 29], ["play_things", 10], ["stationery", 7], ["transport", 13], ["term1_std2_Eng_L1_Part1", 30], ["term1_std2_Eng_L1_Part2", 22], ["term1_std5_EVS_L5", 9], ["time", 15], ["things", 15], ["vegetables", 20], ["questions", 17], ["quicktalk", 11]];

/* GET users listing. */
/*ManageStudent is handled in this page*/
router.get('/', function (req, res, next) {
  if (req.session.teachersessiondata) {
    res.render('signin');
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.get('/layout1', function (req, res, next) {
  res.render('layout1', { categories: categories });
});
router.get('/layout1-page', function (req, res, next) {
  res.render('layout1', { categories: categories });
});

router.get('/managelessonshelp', function (req, res, next) {
  res.render('managelessonshelp');
});

router.get('/addlessonshelp', function (req, res, next) {
  res.render('addlessonshelp');
});

router.get('/existinglessonshelp', function (req, res, next) {
  res.render('existinglessonshelp');
});

router.get('/editlessonshelp', function (req, res, next) {
  res.render('editlessonshelp');
});

router.get('/viewlessonshelp', function (req, res, next) {
  res.render('viewlessonshelp');
});

router.get('/pagereorderhelp', function (req, res, next) {
  res.render('pagereorderhelp');
});

/*router.post('/layout1-page', videoUpload.single('video'), (req, res) => {
   res.send(req.file)
}, (error, req, res, next) => {
    res.status(400).send({ error: error.message })
})*/

router.post('/layout1-page', upload.single('photo'), function (req, res, next) {
  console.log(req.body.pagetitle);
  if (req.session.teachersessiondata) {
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var middletext = req.body.middletext;
    var bottomtext = req.body.bottomtext;
    var imagepath = req.body.filepath;
    var lessonname_fk = req.body.pagename;
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    pagenumber = teachersessiondata.getTeacherPN(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    pagenumber = pagenumber + 1;
    teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
    req.session.teachersessiondata = teachersessiondata;

    var myPromise_ly1 = () => {
      return new Promise((resolve, reject) => {

        var newPagedetail = new Pagedetail({
          pagetitle: pagetitle,
          toptext: toptext,
          middletext: middletext,
          bottomtext: bottomtext,
          imagepath: imagepath,
          lessonname_fk: lessonname_fk,
          pagenumber: pagenumber,
          layoutNo: "1",
          teachername_fk: teacherUN
        });

        Pagedetail.createPagedetail(newPagedetail, function (err, pagedetail) {
          err
            ? reject(err)
            : resolve("added");
          console.log(pagedetail);

        });
      });
    };

    var callMyPromise_ly1 = async () => {
      var result = await (myPromise_ly1());
      //anything here is executed after result is resolved
      req.flash('success', 'Successfully added page');
      res.render('layout1', { categories: categories });
      return result;
    };

    //Step 3: make the call
    callMyPromise_ly1().then(function (result) {

    });
  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }

});

router.post('/layoutV1-page', videoUpload.single('video'), function (req, res, next) {
  console.log(req.body.pagetitle);
  if (req.session.teachersessiondata) {
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var middletext = req.body.middletext;
    var bottomtext = req.body.bottomtext;
    var imagepath = req.body.filepath;
    var lessonname_fk = req.body.pagename;
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    pagenumber = teachersessiondata.getTeacherPN(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    pagenumber = pagenumber + 1;
    teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
    req.session.teachersessiondata = teachersessiondata;

    var myPromise_lyV1 = () => {
      return new Promise((resolve, reject) => {

        var newPagedetail = new Pagedetail({
          pagetitle: pagetitle,
          toptext: toptext,
          middletext: middletext,
          bottomtext: bottomtext,
          imagepath: imagepath,
          lessonname_fk: lessonname_fk,
          pagenumber: pagenumber,
          layoutNo: "7",
          teachername_fk: teacherUN
        });

        Pagedetail.createPagedetail(newPagedetail, function (err, pagedetail) {
          err
            ? reject(err)
            : resolve("added");
          console.log(pagedetail);

        });
      });
    };

    var callMyPromise_lyV1 = async () => {
      var result = await (myPromise_lyV1());
      //anything here is executed after result is resolved
      req.flash('success', 'Successfully added page');
      res.render('layoutV1', { categories: categories });
      return result;
    };

    //Step 3: make the call
    callMyPromise_lyV1().then(function (result) {

    });
  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }

});
router.post('/layout1-done', upload.single('photo'), function (req, res, next) {
  if (req.session.teachersessiondata) {
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var middletext = req.body.middletext;
    var bottomtext = req.body.bottomtext;
    var imagepath = req.body.filepath;
    var lessonname_fk = req.body.pagename;

    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    pagenumber = teachersessiondata.getTeacherPN(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    pagenumber = pagenumber + 1;
    teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
    req.session.teachersessiondata = teachersessiondata;

    var myPromise_done1 = () => {
      return new Promise((resolve, reject) => {
        var newPagedetail = new Pagedetail({
          pagetitle: pagetitle,
          toptext: toptext,
          middletext: middletext,
          bottomtext: bottomtext,
          imagepath: imagepath,
          lessonname_fk: lessonname_fk,
          pagenumber: pagenumber,
          layoutNo: "1",
          teachername_fk: teacherUN
        });

        Pagedetail.createPagedetail(newPagedetail, function (err, pagedetail) {
          err
            ? reject(err)
            : resolve("added");
          console.log(pagedetail);
        });
      });
    };

    var callMyPromise_done1 = async () => {
      var result = await (myPromise_done1());
      //anything here is executed after result is resolved
      res.render('signin');
      return result;
    };

    //Step 3: make the call
    callMyPromise_done1().then(function (result) {

    });
  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/layoutV1-done', videoUpload.single('video'), function (req, res, next) {
  if (req.session.teachersessiondata) {
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var middletext = req.body.middletext;
    var bottomtext = req.body.bottomtext;
    var imagepath = req.body.filepath;
    var lessonname_fk = req.body.pagename;

    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    pagenumber = teachersessiondata.getTeacherPN(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    pagenumber = pagenumber + 1;
    teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
    req.session.teachersessiondata = teachersessiondata;

    var myPromise_doneV1 = () => {
      return new Promise((resolve, reject) => {
        var newPagedetail = new Pagedetail({
          pagetitle: pagetitle,
          toptext: toptext,
          middletext: middletext,
          bottomtext: bottomtext,
          imagepath: imagepath,
          lessonname_fk: lessonname_fk,
          pagenumber: pagenumber,
          layoutNo: "7",
          teachername_fk: teacherUN
        });

        Pagedetail.createPagedetail(newPagedetail, function (err, pagedetail) {
          err
            ? reject(err)
            : resolve("added");
          console.log(pagedetail);
        });
      });
    };

    var callMyPromise_doneV1 = async () => {
      var result = await (myPromise_doneV1());
      //anything here is executed after result is resolved
      res.render('signin');
      return result;
    };

    //Step 3: make the call
    callMyPromise_doneV1().then(function (result) {

    });
  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/changelayoutV1', videoUpload.single('video'), function (req, res, next) {
  if (req.session.teachersessiondata) {
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    pagenumber = teachersessiondata.getTeacherPN(teachersessionuniqID);
    pagenumber = pagenumber + 1;
    teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    req.session.teachersessiondata = teachersessiondata;

    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var middletext = req.body.middletext;
    var bottomtext = req.body.bottomtext;
    var imagepath = req.body.filepath;
    var lessonname_fk = req.body.pagename;


    var myPromise_chV1 = () => {
      return new Promise((resolve, reject) => {
        var newPagedetail = new Pagedetail({
          pagetitle: pagetitle,
          toptext: toptext,
          middletext: middletext,
          bottomtext: bottomtext,
          imagepath: imagepath,
          lessonname_fk: lessonname_fk,
          pagenumber: pagenumber,
          layoutNo: "7",
          teachername_fk: teacherUN
        });

        Pagedetail.createPagedetail(newPagedetail, function (err, pagedetail) {
          err
            ? reject(err)
            : resolve("added");
          console.log(pagedetail);
        });
      });
    };

    var callMyPromise_chV1 = async () => {
      var result = await (myPromise_chV1());
      //anything here is executed after result is resolved
      req.flash('success', 'Successfully added page');
      res.render('managelessons');
      return result;
    };

    //Step 3: make the call
    callMyPromise_chV1().then(function (result) {

    });


  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});


router.post('/changelayout1', upload.single('photo'), function (req, res, next) {
  if (req.session.teachersessiondata) {
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    pagenumber = teachersessiondata.getTeacherPN(teachersessionuniqID);
    pagenumber = pagenumber + 1;
    teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    req.session.teachersessiondata = teachersessiondata;

    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var middletext = req.body.middletext;
    var bottomtext = req.body.bottomtext;
    var imagepath = req.body.filepath;
    var lessonname_fk = req.body.pagename;


    var myPromise_ch1 = () => {
      return new Promise((resolve, reject) => {
        var newPagedetail = new Pagedetail({
          pagetitle: pagetitle,
          toptext: toptext,
          middletext: middletext,
          bottomtext: bottomtext,
          imagepath: imagepath,
          lessonname_fk: lessonname_fk,
          pagenumber: pagenumber,
          layoutNo: "1",
          teachername_fk: teacherUN
        });

        Pagedetail.createPagedetail(newPagedetail, function (err, pagedetail) {
          err
            ? reject(err)
            : resolve("added");
          console.log(pagedetail);
        });
      });
    };

    var callMyPromise_ch1 = async () => {
      var result = await (myPromise_ch1());
      //anything here is executed after result is resolved
      req.flash('success', 'Successfully added page');
      res.render('managelessons');
      return result;
    };

    //Step 3: make the call
    callMyPromise_ch1().then(function (result) {

    });


  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/bck_layout1', function (req, res, next) {
  res.render('signin');
});

router.post('/clear_layout1', function (req, res, next) {
  res.render('layout1', { categories: categories });
});
router.get('/clear_layout1', function (req, res, next) {
  res.render('layout1', { categories: categories });
});
router.get('/clear_layout2', function (req, res, next) {
  res.render('layout2', { categories: categories });
});
router.get('/clear_layout3', function (req, res, next) {
  res.render('layout3', { categories: categories });
});
router.get('/clear_layout4', function (req, res, next) {
  res.render('layout4', { categories: categories });
});
router.get('/clear_layout5', function (req, res, next) {
  res.render('layout5', { categories: categories });
});
router.get('/clear_layout6', function (req, res, next) {
  res.render('layout6', { categories: categories });
});


router.get('/layout2', function (req, res, next) {
  res.render('layout2', { categories: categories });
});

router.post('/norecordsdisplay', function (req, res, next) {
  res.render('signin');
});

router.post('/delete_emptylesson', function (req, res, next) {
  var empty_lessonname = req.body.emptylessonname;
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);

  MongoClient.connect(url, function (err, db) {
    var dbo = db.db("KaviPLUS");
    query = { "teachername_fk": teacherUN, "lessonname": empty_lessonname };
    dbo.collection("lessonmasters").deleteOne(query, function (err, obj) {
      if (err) throw err;
      console.log("1 document deleted");
      res.render('signin');

    });
  });
});
router.get('/layout2-page', function (req, res, next) {
  res.render('layout2', { categories: categories });
});
router.post('/layout2-page', upload.array('photo[]'), function (req, res, next) {
  if (req.session.teachersessiondata) {
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    pagenumber = teachersessiondata.getTeacherPN(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    pagenumber = pagenumber + 1;
    teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
    req.session.teachersessiondata = teachersessiondata;
    console.log("inside layout2");

    var image1 = req.body.filepath;
    var image2 = req.body.filepath2;
    var imagepath = image1 + "|" + image2;
    var middletext1 = req.body.middletext1;
    var middletext2 = req.body.middletext2;
    var middletext = middletext1 + "|" + middletext2;
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var bottomtext = req.body.bottomtext;
    var lessonname_fk = req.body.pagename;


    var myPromise_ly2 = () => {
      return new Promise((resolve, reject) => {
        var newPagedetail = new Pagedetail({
          pagetitle: pagetitle,
          toptext: toptext,
          middletext: middletext,
          bottomtext: bottomtext,
          imagepath: imagepath,
          lessonname_fk: lessonname_fk,
          pagenumber: pagenumber,
          layoutNo: "2",
          teachername_fk: teacherUN
        });

        Pagedetail.createPagedetail(newPagedetail, function (err, pagedetail) {
          err
            ? reject(err)
            : resolve("added");
          console.log(Pagedetail);
        });
      });
    };

    var callMyPromise_ly2 = async () => {
      var result = await (myPromise_ly2());
      req.flash('success', 'Successfully added page');
      res.render('layout2', { categories: categories });
      //anything here is executed after result is resolved
      return result;
    };

    callMyPromise_ly2().then(function (result) {
      //  db.close();
    });

  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/layout2-done', upload.array('photo[]'), function (req, res, next) {
  if (req.session.teachersessiondata) {

    var middletext1 = req.body.middletext1;
    var middletext2 = req.body.middletext2;
    var middletext = middletext1 + "|" + middletext2;
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var bottomtext = req.body.bottomtext;
    var lessonname_fk = req.body.pagename;
    var image1 = req.body.filepath;
    var image2 = req.body.filepath2;
    var imagepath = image1 + "|" + image2;
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    pagenumber = teachersessiondata.getTeacherPN(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    console.log(pagenumber);
    pagenumber = pagenumber + 1;
    teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
    req.session.teachersessiondata = teachersessiondata;

    var myPromise_lydone2 = () => {
      return new Promise((resolve, reject) => {
        var newPagedetail = new Pagedetail({
          pagetitle: pagetitle,
          toptext: toptext,
          middletext: middletext,
          bottomtext: bottomtext,
          imagepath: imagepath,
          lessonname_fk: lessonname_fk,
          pagenumber: pagenumber,
          layoutNo: "2",
          teachername_fk: teacherUN
        });

        Pagedetail.createPagedetail(newPagedetail, function (err, pagedetail) {
          err
            ? reject(err)
            : resolve("added");
          //console.log(Pagedetail);
        });
      });
    };

    var callMyPromise_lydone2 = async () => {
      var result = await (myPromise_lydone2());
      res.render('signin');
      //anything here is executed after result is resolved
      return result;
    };

    callMyPromise_lydone2().then(function (result) {
      //  db.close();
    });

  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/changelayout2', upload.array('photo[]'), function (req, res, next) {
  if (req.session.teachersessiondata) {

    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    pagenumber = teachersessiondata.getTeacherPN(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    pagenumber = pagenumber + 1;
    teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
    req.session.teachersessiondata = teachersessiondata;

    var middletext1 = req.body.middletext1;
    var middletext2 = req.body.middletext2;
    var middletext = middletext1 + "|" + middletext2;
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var bottomtext = req.body.bottomtext;
    var lessonname_fk = req.body.pagename;
    var image1 = req.body.filepath;
    var image2 = req.body.filepath2;
    var imagepath = image1 + "|" + image2;

    var myPromise_ch2 = () => {
      return new Promise((resolve, reject) => {
        var newPagedetail = new Pagedetail({
          pagetitle: pagetitle,
          toptext: toptext,
          middletext: middletext,
          bottomtext: bottomtext,
          imagepath: imagepath,
          lessonname_fk: lessonname_fk,
          pagenumber: pagenumber,
          layoutNo: "2",
          teachername_fk: teacherUN
        });

        Pagedetail.createPagedetail(newPagedetail, function (err, pagedetail) {
          err
            ? reject(err)
            : resolve("added");
          console.log(pagedetail);
        });
      });
    };

    var callMyPromise_ch2 = async () => {
      var result = await (myPromise_ch2());
      req.flash('success', 'Successfully added page');
      res.render('managelessons');
      //anything here is executed after result is resolved
      return result;
    };

    callMyPromise_ch2().then(function (result) {
      //  db.close();
    });

  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/bck_layout2', function (req, res, next) {
  res.render('signin');
});

router.post('/clear_layout2', function (req, res, next) {
  res.render('layout2', { categories: categories });
});

router.get('/layout3', function (req, res, next) {
  res.render('layout3', { categories: categories });
});
router.get('/layout3-page', function (req, res, next) {
  res.render('layout3', { categories: categories });
});
router.post('/layout3-page', upload.array('photo[]'), function (req, res, next) {
  if (req.session.teachersessiondata) {

    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    pagenumber = teachersessiondata.getTeacherPN(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    pagenumber = pagenumber + 1;
    teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
    req.session.teachersessiondata = teachersessiondata;


    var image1 = req.body.filepath;
    var image2 = req.body.filepath2;
    var image3 = req.body.filepath3;
    var imagepath = image1 + "|" + image2 + "|" + image3;
    var middletext1 = req.body.middletext1;
    var middletext2 = req.body.middletext2;
    var middletext3 = req.body.middletext3;
    var middletext = middletext1 + "|" + middletext2 + "|" + middletext3;
    var lessonname_fk = req.body.pagename;
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var bottomtext = req.body.bottomtext;


    var myPromise_ly3 = () => {
      return new Promise((resolve, reject) => {
        var newPagedetail = new Pagedetail({
          pagetitle: pagetitle,
          toptext: toptext,
          middletext: middletext,
          bottomtext: bottomtext,
          imagepath: imagepath,
          lessonname_fk: lessonname_fk,
          pagenumber: pagenumber,
          layoutNo: "3",
          teachername_fk: teacherUN
        });

        Pagedetail.createPagedetail(newPagedetail, function (err, pagedetail) {
          err
            ? reject(err)
            : resolve("added");
        });
      });
    };

    var callMyPromise_ly3 = async () => {
      var result = await (myPromise_ly3());
      req.flash('success', 'Successfully added page');
      res.render('layout3', { categories: categories });
      //anything here is executed after result is resolved
      return result;
    };

    callMyPromise_ly3().then(function (result) {
      //  db.close();
    });

  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/layout3-done', upload.array('photo[]'), function (req, res, next) {
  if (req.session.teachersessiondata) {
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    pagenumber = teachersessiondata.getTeacherPN(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    pagenumber = pagenumber + 1;
    teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
    req.session.teachersessiondata = teachersessiondata;

    var image1 = req.body.filepath;
    var image2 = req.body.filepath2;
    var image3 = req.body.filepath3;
    var imagepath = image1 + "|" + image2 + "|" + image3;
    var middletext1 = req.body.middletext1;
    var middletext2 = req.body.middletext2;
    var middletext3 = req.body.middletext3;
    var middletext = middletext1 + "|" + middletext2 + "|" + middletext3;
    var lessonname_fk = req.body.pagename;
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var bottomtext = req.body.bottomtext;


    var myPromise_lydone3 = () => {
      return new Promise((resolve, reject) => {
        var newPagedetail = new Pagedetail({
          pagetitle: pagetitle,
          toptext: toptext,
          middletext: middletext,
          bottomtext: bottomtext,
          imagepath: imagepath,
          lessonname_fk: lessonname_fk,
          pagenumber: pagenumber,
          layoutNo: "3",
          teachername_fk: teacherUN
        });

        Pagedetail.createPagedetail(newPagedetail, function (err, pagedetail) {
          err
            ? reject(err)
            : resolve("added");
          //console.log(Pagedetail);
        });
      });
    };

    var callMyPromise_lydone3 = async () => {
      var result = await (myPromise_lydone3());
      res.render('signin');
      //anything here is executed after result is resolved
      return result;
    };

    callMyPromise_lydone3().then(function (result) {
      //  db.close();
    });


  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/changelayout3', upload.array('photo[]'), function (req, res, next) {
  if (req.session.teachersessiondata) {
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    pagenumber = teachersessiondata.getTeacherPN(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    pagenumber = pagenumber + 1;
    teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
    req.session.teachersessiondata = teachersessiondata;

    var image1 = req.body.filepath;
    var image2 = req.body.filepath2;
    var image3 = req.body.filepath3;
    var imagepath = image1 + "|" + image2 + "|" + image3;
    var middletext1 = req.body.middletext1;
    var middletext2 = req.body.middletext2;
    var middletext3 = req.body.middletext3;
    var middletext = middletext1 + "|" + middletext2 + "|" + middletext3;
    var lessonname_fk = req.body.pagename
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var bottomtext = req.body.bottomtext;

    var myPromise_ch3 = () => {
      return new Promise((resolve, reject) => {
        var newPagedetail = new Pagedetail({
          pagetitle: pagetitle,
          toptext: toptext,
          middletext: middletext,
          bottomtext: bottomtext,
          imagepath: imagepath,
          lessonname_fk: lessonname_fk,
          pagenumber: pagenumber,
          layoutNo: "3",
          teachername_fk: teacherUN
        });

        Pagedetail.createPagedetail(newPagedetail, function (err, pagedetail) {
          err
            ? reject(err)
            : resolve("added");
          console.log(pagedetail);
        });
      });
    };

    var callMyPromise_ch3 = async () => {
      var result = await (myPromise_ch3());
      req.flash('success', 'Successfully added page');
      res.render('managelessons');
      //anything here is executed after result is resolved
      return result;
    };

    callMyPromise_ch3().then(function (result) {
      //  db.close();
    });

  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/bck_layout3', function (req, res, next) {
  res.render('signin');
});

router.post('/clear_layout3', function (req, res, next) {
  res.render('layout3', { categories: categories });
});

router.get('/layout4', function (req, res, next) {
  res.render('layout4', { categories: categories });
});
router.get('/layout4-page', function (req, res, next) {
  res.render('layout4', { categories: categories });
});
router.post('/layout4-page', upload.array('photo[]'), function (req, res, next) {
  if (req.session.teachersessiondata) {
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    pagenumber = teachersessiondata.getTeacherPN(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    pagenumber = pagenumber + 1;
    teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
    req.session.teachersessiondata = teachersessiondata;


    var image1 = req.body.filepath;
    var image2 = req.body.filepath2;
    var image3 = req.body.filepath3;
    var image4 = req.body.filepath4;
    var imagepath = image1 + "|" + image2 + "|" + image3 + "|" + image4;
    var middletext1 = req.body.middletext1;
    var middletext2 = req.body.middletext2;
    var middletext3 = req.body.middletext3;
    var middletext4 = req.body.middletext4;
    var middletext = middletext1 + "|" + middletext2 + "|" + middletext3 + "|" + middletext4;
    var lessonname_fk = req.body.pagename;
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var bottomtext = req.body.bottomtext;



    var myPromise_ly4 = () => {
      return new Promise((resolve, reject) => {
        var newPagedetail = new Pagedetail({
          pagetitle: pagetitle,
          toptext: toptext,
          middletext: middletext,
          bottomtext: bottomtext,
          imagepath: imagepath,
          lessonname_fk: lessonname_fk,
          pagenumber: pagenumber,
          layoutNo: "4",
          teachername_fk: teacherUN
        });

        Pagedetail.createPagedetail(newPagedetail, function (err, pagedetail) {
          err
            ? reject(err)
            : resolve("added");
          //console.log(Pagedetail);
        });
      });
    };

    var callMyPromise_ly4 = async () => {
      var result = await (myPromise_ly4());
      req.flash('success', 'Successfully added page');
      res.render('layout4', { categories: categories });
      //anything here is executed after result is resolved
      return result;
    };

    callMyPromise_ly4().then(function (result) {
      //  db.close();
    });


  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/layout4-done', upload.array('photo[]'), function (req, res, next) {
  if (req.session.teachersessiondata) {
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    pagenumber = teachersessiondata.getTeacherPN(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    pagenumber = pagenumber + 1;
    teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
    req.session.teachersessiondata = teachersessiondata;

    var image1 = req.body.filepath;
    var image2 = req.body.filepath2;
    var image3 = req.body.filepath3;
    var image4 = req.body.filepath4;
    var imagepath = image1 + "|" + image2 + "|" + image3 + "|" + image4;
    var middletext1 = req.body.middletext1;
    var middletext2 = req.body.middletext2;
    var middletext3 = req.body.middletext3;
    var middletext4 = req.body.middletext4;
    var middletext = middletext1 + "|" + middletext2 + "|" + middletext3 + "|" + middletext4;
    var lessonname_fk = req.body.pagename;
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var bottomtext = req.body.bottomtext;

    var myPromise_lydone4 = () => {
      return new Promise((resolve, reject) => {
        var newPagedetail = new Pagedetail({
          pagetitle: pagetitle,
          toptext: toptext,
          middletext: middletext,
          bottomtext: bottomtext,
          imagepath: imagepath,
          lessonname_fk: lessonname_fk,
          pagenumber: pagenumber,
          layoutNo: "4",
          teachername_fk: teacherUN
        });

        Pagedetail.createPagedetail(newPagedetail, function (err, pagedetail) {
          err
            ? reject(err)
            : resolve("added");
          //console.log(Pagedetail);
        });
      });
    };

    var callMyPromise_lydone4 = async () => {
      var result = await (myPromise_lydone4());
      req.flash('success', 'Successfully added page');
      res.render('signin');
      //anything here is executed after result is resolved
      return result;
    };

    callMyPromise_lydone4().then(function (result) {
      //  db.close();
    });


  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/changelayout4', upload.array('photo[]'), function (req, res, next) {
  if (req.session.teachersessiondata) {
    console.log(req.body.filepath);
    console.log(req.body.filepath2);
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    pagenumber = teachersessiondata.getTeacherPN(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    pagenumber = pagenumber + 1;
    teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
    req.session.teachersessiondata = teachersessiondata;

    var image1 = req.body.filepath;
    var image2 = req.body.filepath2;
    var image3 = req.body.filepath3;
    var image4 = req.body.filepath4;
    var imagepath = image1 + "|" + image2 + "|" + image3 + "|" + image4;
    var middletext1 = req.body.middletext1;
    var middletext2 = req.body.middletext2;
    var middletext3 = req.body.middletext3;
    var middletext4 = req.body.middletext4;
    var middletext = middletext1 + "|" + middletext2 + "|" + middletext3 + "|" + middletext4;
    var lessonname_fk = req.body.pagename;
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var bottomtext = req.body.bottomtext;



    var myPromise_ch4 = () => {
      return new Promise((resolve, reject) => {
        var newPagedetail = new Pagedetail({
          pagetitle: pagetitle,
          toptext: toptext,
          middletext: middletext,
          bottomtext: bottomtext,
          imagepath: imagepath,
          lessonname_fk: lessonname_fk,
          pagenumber: pagenumber,
          layoutNo: "4",
          teachername_fk: teacherUN
        });

        Pagedetail.createPagedetail(newPagedetail, function (err, pagedetail) {
          err
            ? reject(err)
            : resolve("added");
          //console.log(Pagedetail);
        });
      });
    };

    var callMyPromise_ch4 = async () => {
      var result = await (myPromise_ch4());
      req.flash('success', 'Successfully added page');
      res.render('managelessons');
      //anything here is executed after result is resolved
      return result;
    };

    callMyPromise_ch4().then(function (result) {
      //  db.close();
    });

  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/bck_layout4', function (req, res, next) {
  res.render('signin');
});

router.post('/clear_layout4', function (req, res, next) {
  res.render('layout4', { categories: categories });
});

router.get('/layout5', function (req, res, next) {
  res.render('layout5', { categories: categories });
});
router.get('/layout5-page', function (req, res, next) {
  res.render('layout5', { categories: categories });
});
router.post('/layout5-page', upload.array('photo[]'), function (req, res, next) {
  if (req.session.teachersessiondata) {
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    pagenumber = teachersessiondata.getTeacherPN(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    pagenumber = pagenumber + 1;
    teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
    req.session.teachersessiondata = teachersessiondata;

    var image1 = req.body.filepath;
    var image2 = req.body.filepath2;
    var image3 = req.body.filepath3;
    var image4 = req.body.filepath4;
    var image5 = req.body.filepath5;
    var imagepath = image1 + "|" + image2 + "|" + image3 + "|" + image4 + "|" + image5;
    var middletext1 = req.body.middletext1;
    var middletext2 = req.body.middletext2;
    var middletext3 = req.body.middletext3;
    var middletext4 = req.body.middletext4;
    var middletext5 = req.body.middletext5;
    var middletext = middletext1 + "|" + middletext2 + "|" + middletext3 + "|" + middletext4 + "|" + middletext5;
    var lessonname_fk = req.body.pagename;
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var bottomtext = req.body.bottomtext;

    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    pagenumber = teachersessiondata.getTeacherPN(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    pagenumber = pagenumber + 1;
    teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
    req.session.teachersessiondata = teachersessiondata;

    var myPromise_ly5 = () => {
      return new Promise((resolve, reject) => {
        var newPagedetail = new Pagedetail({
          pagetitle: pagetitle,
          toptext: toptext,
          middletext: middletext,
          bottomtext: bottomtext,
          imagepath: imagepath,
          lessonname_fk: lessonname_fk,
          pagenumber: pagenumber,
          layoutNo: "5",
          teachername_fk: teacherUN
        });

        Pagedetail.createPagedetail(newPagedetail, function (err, pagedetail) {
          err
            ? reject(err)
            : resolve("added");
          //console.log(Pagedetail);
        });
      });
    };

    var callMyPromise_ly5 = async () => {
      var result = await (myPromise_ly5());
      req.flash('success', 'Successfully added page');
      res.render('layout5', { categories: categories });
      //anything here is executed after result is resolved
      return result;
    };

    callMyPromise_ly5().then(function (result) {
      //  db.close();
    });


  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/layout5-done', upload.array('photo[]'), function (req, res, next) {
  if (req.session.teachersessiondata) {
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    pagenumber = teachersessiondata.getTeacherPN(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    pagenumber = pagenumber + 1;
    teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
    req.session.teachersessiondata = teachersessiondata;

    var image1 = req.body.filepath;
    var image2 = req.body.filepath2;
    var image3 = req.body.filepath3;
    var image4 = req.body.filepath4;
    var image5 = req.body.filepath5;
    var imagepath = image1 + "|" + image2 + "|" + image3 + "|" + image4 + "|" + image5;
    var middletext1 = req.body.middletext1;
    var middletext2 = req.body.middletext2;
    var middletext3 = req.body.middletext3;
    var middletext4 = req.body.middletext4;
    var middletext5 = req.body.middletext5;
    var middletext = middletext1 + "|" + middletext2 + "|" + middletext3 + "|" + middletext4 + "|" + middletext5;
    var lessonname_fk = req.body.pagename;
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var bottomtext = req.body.bottomtext;

    req.checkBody('pagetitle', 'pagetitle field is required').notEmpty();
    req.checkBody('imagepath', 'Image is required').notEmpty();


    var myPromise_lydone5 = () => {
      return new Promise((resolve, reject) => {
        var newPagedetail = new Pagedetail({
          pagetitle: pagetitle,
          toptext: toptext,
          middletext: middletext,
          bottomtext: bottomtext,
          imagepath: imagepath,
          lessonname_fk: lessonname_fk,
          pagenumber: pagenumber,
          layoutNo: "5",
          teachername_fk: teacherUN
        });

        Pagedetail.createPagedetail(newPagedetail, function (err, pagedetail) {
          err
            ? reject(err)
            : resolve("added");
          //console.log(Pagedetail);
        });
      });
    };

    var callMyPromise_lydone5 = async () => {
      var result = await (myPromise_lydone5());
      res.render('signin');
      //anything here is executed after result is resolved
      return result;
    };

    callMyPromise_lydone5().then(function (result) {
      //  db.close();
    });

  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/changelayout5', upload.array('photo[]'), function (req, res, next) {
  if (req.session.teachersessiondata) {
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    pagenumber = teachersessiondata.getTeacherPN(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    pagenumber = pagenumber + 1;
    teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
    req.session.teachersessiondata = teachersessiondata;

    var image1 = req.body.filepath;
    var image2 = req.body.filepath2;
    var image3 = req.body.filepath3;
    var image4 = req.body.filepath4;
    var image5 = req.body.filepath5;
    var imagepath = image1 + "|" + image2 + "|" + image3 + "|" + image4 + "|" + image5;
    var middletext1 = req.body.middletext1;
    var middletext2 = req.body.middletext2;
    var middletext3 = req.body.middletext3;
    var middletext4 = req.body.middletext4;
    var middletext5 = req.body.middletext5;
    var middletext = middletext1 + "|" + middletext2 + "|" + middletext3 + "|" + middletext4 + "|" + middletext5;
    var lessonname_fk = req.body.pagename;
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var bottomtext = req.body.bottomtext;


    var myPromise_ch5 = () => {
      return new Promise((resolve, reject) => {
        var newPagedetail = new Pagedetail({
          pagetitle: pagetitle,
          toptext: toptext,
          middletext: middletext,
          bottomtext: bottomtext,
          imagepath: imagepath,
          lessonname_fk: lessonname_fk,
          pagenumber: pagenumber,
          layoutNo: "5",
          teachername_fk: teacherUN
        });

        Pagedetail.createPagedetail(newPagedetail, function (err, pagedetail) {
          err
            ? reject(err)
            : resolve("added");
          //console.log(Pagedetail);
        });
      });
    };

    var callMyPromise_ch5 = async () => {
      var result = await (myPromise_ch5());
      req.flash('success', 'Successfully added page');
      res.render('managelessons');
      //anything here is executed after result is resolved
      return result;
    };

    callMyPromise_ch5().then(function (result) {
      //  db.close();
    });

  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/bck_layout5', function (req, res, next) {
  res.render('signin');
});

router.post('/clear_layout5', function (req, res, next) {
  res.render('layout5', { categories: categories });
});

router.get('/layout6', function (req, res, next) {
  res.render('layout6', { categories: categories });
});

router.get('/layoutV1', function (req, res, next) {
  res.render('layoutV1');
});

router.get('/layout6-page', function (req, res, next) {
  res.render('layout6', { categories: categories });
});
router.post('/layout6-page', upload.array('photo[]'), function (req, res, next) {
  if (req.session.teachersessiondata) {

    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    pagenumber = teachersessiondata.getTeacherPN(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    pagenumber = pagenumber + 1;
    teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
    req.session.teachersessiondata = teachersessiondata;

    var image1 = req.body.filepath;
    var image2 = req.body.filepath2;
    var image3 = req.body.filepath3;
    var image4 = req.body.filepath4;
    var image5 = req.body.filepath5;
    var image6 = req.body.filepath6;
    var imagepath = image1 + "|" + image2 + "|" + image3 + "|" + image4 + "|" + image5 + "|" + image6;
    var middletext1 = req.body.middletext1;
    var middletext2 = req.body.middletext2;
    var middletext3 = req.body.middletext3;
    var middletext4 = req.body.middletext4;
    var middletext5 = req.body.middletext5;
    var middletext6 = req.body.middletext6;
    var middletext = middletext1 + "|" + middletext2 + "|" + middletext3 + "|" + middletext4 + "|" + middletext5 + "|" + middletext6;
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var lessonname_fk = req.body.pagename;
    var bottomtext = req.body.bottomtext;


    var myPromise_ly6 = () => {
      return new Promise((resolve, reject) => {
        var newPagedetail = new Pagedetail({
          pagetitle: pagetitle,
          toptext: toptext,
          middletext: middletext,
          bottomtext: bottomtext,
          imagepath: imagepath,
          lessonname_fk: lessonname_fk,
          pagenumber: pagenumber,
          layoutNo: "6",
          teachername_fk: teacherUN
        });

        Pagedetail.createPagedetail(newPagedetail, function (err, pagedetail) {
          err
            ? reject(err)
            : resolve("added");
          //console.log(Pagedetail);
        });
      });
    };

    var callMyPromise_ly6 = async () => {
      var result = await (myPromise_ly6());
      req.flash('success', 'Successfully added page');
      res.render('layout6', { categories: categories });
      //anything here is executed after result is resolved
      return result;
    };

    callMyPromise_ly6().then(function (result) {
      //  db.close();
    });

  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/layout6-done', upload.array('photo[]'), function (req, res, next) {
  if (req.session.teachersessiondata) {
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    pagenumber = teachersessiondata.getTeacherPN(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    pagenumber = pagenumber + 1;
    teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
    req.session.teachersessiondata = teachersessiondata;

    var image1 = req.body.filepath;
    var image2 = req.body.filepath2;
    var image3 = req.body.filepath3;
    var image4 = req.body.filepath4;
    var image5 = req.body.filepath5;
    var image6 = req.body.filepath6;
    var imagepath = image1 + "|" + image2 + "|" + image3 + "|" + image4 + "|" + image5 + "|" + image6;
    var middletext1 = req.body.middletext1;
    var middletext2 = req.body.middletext2;
    var middletext3 = req.body.middletext3;
    var middletext4 = req.body.middletext4;
    var middletext5 = req.body.middletext5;
    var middletext6 = req.body.middletext6;
    var middletext = middletext1 + "|" + middletext2 + "|" + middletext3 + "|" + middletext4 + "|" + middletext5 + "|" + middletext6;
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var lessonname_fk = req.body.pagename;
    var bottomtext = req.body.bottomtext;

    var myPromise_lydone6 = () => {
      return new Promise((resolve, reject) => {
        var newPagedetail = new Pagedetail({
          pagetitle: pagetitle,
          toptext: toptext,
          middletext: middletext,
          bottomtext: bottomtext,
          imagepath: imagepath,
          lessonname_fk: lessonname_fk,
          pagenumber: pagenumber,
          layoutNo: "6",
          teachername_fk: teacherUN
        });

        Pagedetail.createPagedetail(newPagedetail, function (err, pagedetail) {
          err
            ? reject(err)
            : resolve("added");
          //console.log(Pagedetail);
        });
      });
    };

    var callMyPromise_lydone6 = async () => {
      var result = await (myPromise_lydone6());
      res.render('signin');
      //anything here is executed after result is resolved
      return result;
    };

    callMyPromise_lydone6().then(function (result) {
      //  db.close();
    });

  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/changelayout6', upload.array('photo[]'), function (req, res, next) {
  if (req.session.teachersessiondata) {
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    pagenumber = teachersessiondata.getTeacherPN(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    pagenumber = pagenumber + 1;
    teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
    req.session.teachersessiondata = teachersessiondata;
    if (req.files) {
      //res.json(req.file);
      console.log("hi hi");

      var teachermailid = teacherUN.split('@');
      //var imagepath = "/" + teachermailid[0] + "-" + req.body.filepath;
      var image1 = "/" + teachermailid[0] + "-" + req.body.filepath;
      var image2 = "/" + teachermailid[0] + "-" + req.body.filepath2;
      var image3 = "/" + teachermailid[0] + "-" + req.body.filepath3;
      var image4 = "/" + teachermailid[0] + "-" + req.body.filepath4;
      var image5 = "/" + teachermailid[0] + "-" + req.body.filepath5;
      var image6 = "/" + teachermailid[0] + "-" + req.body.filepath6;
      var imagepath = image1 + "|" + image2 + "|" + image3 + "|" + image4 + "|" + image5 + "|" + image6;
      console.log(req.files);
    } else {

      console.log(imagepath);
    }
    var image1 = req.body.filepath;
    var image2 = req.body.filepath2;
    var image3 = req.body.filepath3;
    var image4 = req.body.filepath4;
    var image5 = req.body.filepath5;
    var image6 = req.body.filepath6;
    var imagepath = image1 + "|" + image2 + "|" + image3 + "|" + image4 + "|" + image5 + "|" + image6;
    var middletext1 = req.body.middletext1;
    var middletext2 = req.body.middletext2;
    var middletext3 = req.body.middletext3;
    var middletext4 = req.body.middletext4;
    var middletext5 = req.body.middletext5;
    var middletext6 = req.body.middletext6;
    var middletext = middletext1 + "|" + middletext2 + "|" + middletext3 + "|" + middletext4 + "|" + middletext5 + "|" + middletext6;
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var lessonname_fk = req.body.pagename;
    var bottomtext = req.body.bottomtext;

    var myPromise_ch6 = () => {
      return new Promise((resolve, reject) => {
        var newPagedetail = new Pagedetail({
          pagetitle: pagetitle,
          toptext: toptext,
          middletext: middletext,
          bottomtext: bottomtext,
          imagepath: imagepath,
          lessonname_fk: lessonname_fk,
          pagenumber: pagenumber,
          layoutNo: "6",
          teachername_fk: teacherUN
        });

        Pagedetail.createPagedetail(newPagedetail, function (err, pagedetail) {
          err
            ? reject(err)
            : resolve("added");
          //console.log(Pagedetail);
        });
      });
    };

    var callMyPromise_ch6 = async () => {
      var result = await (myPromise_ch6());
      req.flash('success', 'Successfully added page');
      res.render('managelessons');
      //anything here is executed after result is resolved
      return result;
    };

    callMyPromise_ch6().then(function (result) {
      //  db.close();
    });

  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/bck_layout6', function (req, res, next) {
  res.render('signin');
});

router.post('/clear_layout6', function (req, res, next) {
  res.render('layout6', { categories: categories });
});

router.post('/back_managelesson', function (req, res, next) {
  res.render('signin');
});

router.get('/editdeletelessons', function (req, res, next) {
  if (req.session.teachersessiondata) {
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      teachersessionuniqID = req.sessionID;
      teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
      teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
      req.session.teachersessiondata = teachersessiondata;
      myquery = { teachername_fk: teacherUN };
      function myPromise_lessonlist() {
        return new Promise((resolve, reject) => {
          dbo.collection("lessonmasters").find(myquery).toArray(function (err, result) {
            err
              ? reject(err)
              : resolve(result);
            db.close();
          });
        });
      };

      var callMyPromise_lessonlist = async () => {
        var result = await (myPromise_lessonlist());
        if (result.length > 0) {
          res.render('editdeletelessons', { data: result });
        } else {
          res.render('lessonalert5');
        }

        //anything here is executed after result is resolved
        return result;
      };

      callMyPromise_lessonlist().then(function (result) {
        //db.close();
      });
    });
  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.get('/pagereorder', function (req, res, next) {
  if (req.session.teachersessiondata) {
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      teachersessionuniqID = req.sessionID;
      teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
      teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
      req.session.teachersessiondata = teachersessiondata;
      myquery = { teachername_fk: teacherUN };
      function myPromise_lessonlist1() {
        return new Promise((resolve, reject) => {
          dbo.collection("lessonmasters").find(myquery).toArray(function (err, result) {
            err
              ? reject(err)
              : resolve(result);
            db.close();
          });
        });
      };

      var callMyPromise_lessonlist1 = async () => {
        var result = await (myPromise_lessonlist1());
        if (result.length > 0) {
          res.render('pagereorder', { data: result });
        } else {
          res.render('lessonalert3');
        }

        //anything here is executed after result is resolved
        return result;
      };

      callMyPromise_lessonlist1().then(function (result) {
        //db.close();
      });
    });
  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});


router.post('/pagestoreorder', function (req, res, next) {
  if (req.session.teachersessiondata) {
    category_name = req.body.lessonsel;
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    teachersessiondata.setTeacherCL(teachersessionuniqID, category_name);
    req.session.teachersessiondata = teachersessiondata;
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    var teachname = teacherUN.split('@');
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      query = { lessonname_fk: category_name, teachername_fk: teacherUN };
      var mysort = { pagenumber: 1 };
      function myPromise_displaylist1() {
        return new Promise((resolve, reject) => {
          dbo.collection("pagedetails").find(query).sort(mysort).toArray(function (err, result) {
            err
              ? reject(err)
              : resolve(result);

          });
        });
      };

      var callMyPromise_displaylist1 = async () => {
        var result = await (myPromise_displaylist1());
        if (result.length > 0) {
          res.render('pagereordertable', { data: result, teachname: teachname[0] });
          console.log(result);
          db.close();
        }
        else {
          res.render('lessonalert4')
        }
        //anything here is executed after result is resolved
        return result;
      };

      callMyPromise_displaylist1().then(function (result) {
        //db.close();
      });
    });
  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.get('/pagestoreorder', function (req, res, next) {
  if (req.session.teachersessiondata) {
    category_name = req.body.lessonsel;
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    category_name = teachersessiondata.getTeacherCL(teachersessionuniqID);
    var teachname = teacherUN.split('@');
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      query = { lessonname_fk: category_name, teachername_fk: teacherUN };
      var mysort = { pagenumber: 1 };
      function myPromise_displaylist1() {
        return new Promise((resolve, reject) => {
          dbo.collection("pagedetails").find(query).sort(mysort).toArray(function (err, result) {
            err
              ? reject(err)
              : resolve(result);

          });
        });
      };

      var callMyPromise_displaylist1 = async () => {
        var result = await (myPromise_displaylist1());
        if (result.length > 0) {
          res.render('pagereordertable', { data: result, teachname: teachname[0] });
          console.log(result);
          db.close();
        }
        else {
          res.render('lessonalert4')
        }
        //anything here is executed after result is resolved
        return result;
      };

      callMyPromise_displaylist1().then(function (result) {
        //db.close();
      });
    });
  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/lesson1_back', function (req, res, next) {
  res.render('signin')
});

router.post('/nopagesdisplay', function (req, res, next) {
  res.render('signin')
});

router.get('/lesson1_back', function (req, res, next) {
  res.render('signin')
});

router.post('/pagereordertable', function (req, res, next) {
  console.log(req.body.temp_storage)
  var idarr = req.body.temp_order;
  var orderlessonname = req.body.temp_order2;
  var finalidarr = idarr.split(',');
  console.log(finalidarr[0]);
  temp_pagenum = 0;
  MongoClient.connect(url, function (err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    const forLooppageorder = async _ => {
      for (k = 0; k < finalidarr.length; k++) {
        temp_pagenum = temp_pagenum + 1;
        myquery2 = { "_id": ObjectId(finalidarr[k]) };
        var newvalues = { $set: { "pagenumber": parseInt(temp_pagenum) } };
        const updatestatus = await myPromiseorder1();
        function myPromiseorder1() {
          return new Promise((resolve, reject) => {
            dbo.collection("pagedetails").updateOne(myquery2, newvalues, function (err, res) {
              err
                ? reject(err)
                : resolve("updated");
              console.log("1 document updated");
              console.log(res)
            });
          });
        };
      }
      return ("done");
    }

    var callMyPromise_displaylist2 = async () => {
      var result = await (forLooppageorder());
      query = { lessonname_fk: orderlessonname, teachername_fk: teacherUN };
      var teachname = teacherUN.split('@');
      var mysort = { pagenumber: 1 };
      dbo.collection("pagedetails").find(query).sort(mysort).toArray(function (err, result) {
        res.render('pagereordertable', { data: result, teachname: teachname[0] });

      });
      //anything here is executed after result is resolved
      return result;
    };

    callMyPromise_displaylist2().then(function (result) {
      //db.close();
    });

  });
  //    res.render('signin');
});
router.post('/editdeletelessons', function (req, res, next) {
  if (req.session.teachersessiondata) {
    category_name = req.body.categorysel;
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    teachersessiondata.setTeacherCL(teachersessionuniqID, category_name);
    req.session.teachersessiondata = teachersessiondata;
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    var teachname = teacherUN.split('@');
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      query = { lessonname_fk: category_name, teachername_fk: teacherUN };
      var mysort = { pagenumber: 1 };
      function myPromise_displaylist() {
        return new Promise((resolve, reject) => {
          dbo.collection("pagedetails").find(query).sort(mysort).toArray(function (err, result) {
            err
              ? reject(err)
              : resolve(result);

          });
        });
      };

      var callMyPromise_displaylist = async () => {
        var result = await (myPromise_displaylist());
        if (result.length > 0) {
          res.render('editdisplaylessonstable', { data: result, teachname: teachname[0] });
          console.log(result);
          db.close();
        }
        else {
          res.render('lessonalert1')
        }
        //anything here is executed after result is resolved
        return result;
      };

      callMyPromise_displaylist().then(function (result) {
        //db.close();
      });
    });
  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.get('/addpagesexistinglessons', function (req, res, next) {
  if (req.session.teachersessiondata) {
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      teachersessionuniqID = req.sessionID;
      teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
      teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
      req.session.teachersessiondata = teachersessiondata;
      var teachname = teacherUN.split('@');
      myquery = { teachername_fk: teacherUN };

      function myPromise_addpages() {
        return new Promise((resolve, reject) => {
          dbo.collection("lessonmasters").find(myquery).toArray(function (err, result) {
            err
              ? reject(err)
              : resolve(result);
            db.close();
          });
        });
      };

      var callMyPromise_addpages = async () => {
        var result = await (myPromise_addpages());
        if (result.length > 0) {
          res.render('addpagesexistinglessons', { data: result, teachname: teachname[0] });
          console.log(result);
          //db.close();
        }
        else {
          res.render('lessonalert2')
        }
        //anything here is executed after result is resolved
        return result;
      };

      callMyPromise_addpages().then(function (result) {
        //db.close();
      });
    });
  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/addpagesexistinglessons', function (req, res, next) {
  if (req.session.teachersessiondata) {
    category_name = req.body.categorysel;
    req.checkBody('lessonname', 'Lesson Name field is required').notEmpty();
    var errors = req.validationErrors();
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);

    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      myquery = { "lessonname_fk": category_name, "teachername_fk": teacherUN };
      function myPromise_setpagenum() {
        return new Promise((resolve, reject) => {
          dbo.collection("pagedetails").find(myquery).toArray(function (err, result) {
            pagenumber = result.length;
            teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
            teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
            req.session.teachersessiondata = teachersessiondata;
            err
              ? reject(err)
              : resolve("added");
          });
        });
      };

      var callMyPromise_setpagenum = async () => {
        var result = await (myPromise_setpagenum());
        res.render('managelessons');

        //anything here is executed after result is resolved
        return result;
      };

      callMyPromise_setpagenum().then(function (result) {
        //db.close();
      });
    });
  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.get('/downloadlessons', function (req, res, next) {

  if (req.session.teachersessiondata) {
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      teachersessionuniqID = req.sessionID;
      teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
      teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
      req.session.teachersessiondata = teachersessiondata;
      var teachname = teacherUN.split('@');
      myquery = { teachername_fk: teacherUN };

      function myPromise_addpages() {
        return new Promise((resolve, reject) => {
          dbo.collection("lessonmasters").find(myquery).toArray(function (err, result) {
            err
              ? reject(err)
              : resolve(result);
            db.close();
          });
        });
      };

      var callMyPromise_addpages = async () => {
        var result = await (myPromise_addpages());
        if (result.length > 0) {
          res.render('generatepdf', { data: result, teachname: teachname[0] });
          console.log(result);
          //db.close();
        }
        else {
          res.render('lessonalert2')
        }
        //anything here is executed after result is resolved
        return result;
      };

      callMyPromise_addpages().then(function (result) {
        //db.close();
      });
    });
  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }

});

router.post('/downloadlessons', function (req, res, next) {
  if (req.session.teachersessiondata) {
    lesspgnum = 0;
    stu_sellesson = req.body.categorysel;
    console.log(stu_sellesson);
    console.log(__dirname);
    req.checkBody('lessonname', 'Lesson Name field is required').notEmpty();
    var errors = req.validationErrors();
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    const doc = new PDFDocument();
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      function myPromise_setpagenum() {
        return new Promise((resolve, reject) => {
          myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teacherUN };

          dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function (err, result) {
            if (err) throw err;
            totalpagnum = result.length;
            teachersessiondata.setTeacherCL(teachersessionuniqID, stu_sellesson);
            teachersessiondata.setStudenttotalQN(teachersessionuniqID, totalpagnum);
            // teachersessiondata.setTeacherPN(teachersessionuniqID,pagnum);
            req.session.teachersessiondata = teachersessiondata;
            console.log(result)
            return resolve(result);
            // db.close();
          });

        });
      };

      var callMyPromise_setpagenum = async () => {
        var result = await (myPromise_setpagenum());
        // res.render('managelessons');

        console.log(unicode);
        const forLoop3 = async _ => {
          doc.fontSize(15);
          //doc.font('Times-Roman');
          var theString = stu_sellesson;
          var tamtext = "அம்மா";
          unicode = result[0].lessonname_fk.charCodeAt(0)
          if (unicode > 2945 && unicode < 3048) {
            doc.registerFont('Lohit', path.resolve('fonts/Lohit-Tamil.ttf'));
            doc.font('Lohit');
          } else if (unicode > 2305 && unicode < 2416) {
            doc.registerFont('Aparajita', path.resolve('fonts/Aparajita.ttf'));
            doc.font('Aparajita');
          } else if (unicode > 3202 && unicode < 3311) {
            doc.registerFont('akshar', path.resolve('fonts/Kedage_Bold.ttf'));
            doc.font('akshar');
          } else {
            //doc.registerFont('Lohit',  path.resolve('fonts\\Lohit-Tamil.ttf'));
            doc.font('Times-Roman');
          }
          /* doc.registerFont('Lohit',  path.resolve('fonts\\Lohit-Tamil.ttf'));
           doc.font('Lohit');*/
          console.log("am here")

          var pdffilename = result[0].lessonname_fk + '.pdf';
          console.log(pdffilename);
          doc.pipe(fs.createWriteStream(pdffilename));




          for (i = 0; i < result.length; i++) {
            lesspgnum = lesspgnum + 1;
            if (i > 0) {
              doc.addPage();
            }
            if (result[i].layoutNo == 1) {

              doc.image(path.resolve('src/img/enability_logo.png'), 500, 40, { width: 50, height: 50, align: 'right' })
              doc
                .text(result[i].pagetitle, { align: 'center' });
              doc.moveDown();
              doc
                .text(result[i].toptext, { width: 500, align: 'justify' });
              doc.moveDown();

              // Add an image, constrain it to a given size, and center it vertically and horizontally
              // Fit the image within the dimensions
              matchret = result[i].imagepath.match(/img/g);
              if (matchret != null) {
                doc.image('src' + result[i].imagepath, 200, 250, { width: 200, height: 200, align: 'left' })
                  .text(result[i].middletext, 280, 500);
              } else {
                doc.image('uploads' + result[i].imagepath, 200, 250, { width: 200, height: 200, align: 'left' })
                  .text(result[i].middletext, 280, 500);
              }

              doc.moveDown();
              doc
                .text(result[i].bottomtext, 50, 550, { width: 500, align: 'justify' });
              doc.text(lesspgnum, 300, doc.page.height - 50, {
                align: 'center',
                lineBreak: false
              });

            } else if (result[i].layoutNo == 2) {
              imgsplit = result[i].imagepath.split("|");
              wordsplit = result[i].middletext.split("|");
              doc.image(path.resolve('src/img/enability_logo.png'), 500, 40, { width: 50, height: 50, align: 'right' })
              doc
                .text(result[i].pagetitle, { align: 'center' });

              doc.moveDown();

              doc
                .text(result[i].toptext, { width: 500, align: 'justify' });
              doc.moveDown();

              // Add an image, constrain it to a given size, and center it vertically and horizontally
              // Fit the image within the dimensions
              matchret = imgsplit[0].match(/img/g);
              if (matchret != null) {
                doc.image('src' + imgsplit[0], 100, 250, { width: 150, height: 150, align: 'left' })
                  .text(wordsplit[0], 180, 450);

              } else {
                doc.image('uploads' + imgsplit[0], 100, 250, { width: 150, height: 150, align: 'left' })
                  .text(wordsplit[0], 180, 450);

              }
              matchret = imgsplit[1].match(/img/g);
              if (matchret != null) {
                doc.image('src' + imgsplit[1], 350, 250, { width: 150, height: 150, align: 'right' })
                  .text(wordsplit[1], 380, 450);
              } else {
                doc.image('uploads' + imgsplit[1], 350, 250, { width: 150, height: 150, align: 'right' })
                  .text(wordsplit[1], 380, 450);
              }
              doc.moveDown();
              doc
                .text(result[i].bottomtext, 50, 600, { width: 500, align: 'justify' });
              doc.text(lesspgnum, 300, doc.page.height - 50, {
                align: 'center',
                lineBreak: false
              });

            } else if (result[i].layoutNo == 3) {
              imgsplit = result[i].imagepath.split("|");
              wordsplit = result[i].middletext.split("|");
              doc.image(path.resolve('src/img/enability_logo.png'), 500, 40, { width: 50, height: 50, align: 'right' })
              doc
                .text(result[i].pagetitle, { align: 'center' });
              doc.moveDown();

              doc
                .text(result[i].toptext, { width: 500, align: 'justify' });
              doc.moveDown();

              // Add an image, constrain it to a given size, and center it vertically and horizontally
              // Fit the image within the dimensions
              //matchret = result[i].imagepath.match(/img/g);
              matchret = imgsplit[0].match(/img/g);
              if (matchret != null) {
                doc.image('src' + imgsplit[0], 50, 250, { width: 150, height: 150, align: 'left' })
                  .text(wordsplit[0], 100, 450);

              } else {
                doc.image('uploads' + imgsplit[0], 50, 250, { width: 150, height: 150, align: 'left' })
                  .text(wordsplit[0], 100, 450);
              }
              matchret = imgsplit[1].match(/img/g);
              if (matchret != null) {

                doc.image('src' + imgsplit[1], 230, 250, { width: 150, height: 150, align: 'right' })
                  .text(wordsplit[1], 280, 450);

              } else {

                doc.image('uploads' + imgsplit[1], 230, 250, { width: 150, height: 150, align: 'right' })
                  .text(wordsplit[1], 280, 450);

              }
              matchret = imgsplit[2].match(/img/g);
              if (matchret != null) {
                doc.image('src' + imgsplit[2], 400, 250, { width: 150, height: 150, align: 'right' })
                  .text(wordsplit[2], 450, 450);
              } else {
                doc.image('uploads' + imgsplit[2], 400, 250, { width: 150, height: 150, align: 'right' })
                  .text(wordsplit[2], 450, 450);
              }
              doc.moveDown();
              doc
                .text(result[i].bottomtext, 50, 500, { width: 500, align: 'justify' });
              doc.text(lesspgnum, 300, doc.page.height - 50, {
                align: 'center',
                lineBreak: false
              });

            } else if (result[i].layoutNo == 4) {
              imgsplit = result[i].imagepath.split("|");
              wordsplit = result[i].middletext.split("|");
              doc.image(path.resolve('src/img/enability_logo.png'), 450, 50, { width: 50, height: 50, align: 'right' })
              doc
                .text(result[i].pagetitle, { align: 'center' });
              doc.moveDown();

              doc
                .text(result[i].toptext, { width: 500, align: 'justify' });
              doc.moveDown();

              // Add an image, constrain it to a given size, and center it vertically and horizontally
              // Fit the image within the dimensions
              matchret = imgsplit[0].match(/img/g);
              if (matchret != null) {
                doc.image('src' + imgsplit[0], 100, 200, { width: 150, height: 150, align: 'left' })
                  .text(wordsplit[0], 150, 370);

              } else {
                doc.image('uploads' + imgsplit[0], 100, 200, { width: 150, height: 150, align: 'left' })
                  .text(wordsplit[0], 150, 370);

              }
              matchret = imgsplit[1].match(/img/g);
              if (matchret != null) {
                doc.image('src' + imgsplit[1], 300, 200, { width: 150, height: 150, align: 'right' })
                  .text(wordsplit[1], 350, 370);
                doc.moveDown();

              } else {
                doc.image('uploads' + imgsplit[1], 300, 200, { width: 150, height: 150, align: 'right' })
                  .text(wordsplit[1], 350, 370);
                doc.moveDown();

              }
              matchret = imgsplit[2].match(/img/g);
              if (matchret != null) {

                // Add an image, constrain it to a given size, and center it vertically and horizontally
                // Fit the image within the dimensions
                doc.image('src' + imgsplit[2], 100, 400, { width: 150, height: 150, align: 'left' })
                  .text(wordsplit[2], 150, 570);
              } else {
                // Add an image, constrain it to a given size, and center it vertically and horizontally
                // Fit the image within the dimensions
                doc.image('uploads' + imgsplit[2], 100, 400, { width: 150, height: 150, align: 'left' })
                  .text(wordsplit[2], 150, 570);
              }
              matchret = imgsplit[3].match(/img/g);
              if (matchret != null) {

                doc.image('src' + imgsplit[3], 300, 400, { width: 150, height: 150, align: 'right' })
                  .text(wordsplit[3], 350, 570);
              } else {

                doc.image('uploads' + imgsplit[3], 300, 400, { width: 150, height: 150, align: 'right' })
                  .text(wordsplit[3], 350, 570);

              }
              doc.moveDown();
              doc
                .text(result[i].bottomtext, 50, 600, { width: 500, align: 'justify' });
              doc.text(lesspgnum, 300, doc.page.height - 50, {
                align: 'center',
                lineBreak: false
              });

            } else if (result[i].layoutNo == 5) {
              imgsplit = result[i].imagepath.split("|");
              wordsplit = result[i].middletext.split("|");
              doc.image(path.resolve('src/img/enability_logo.png'), 450, 50, { width: 50, height: 50, align: 'right' })
              doc
                .text(result[i].pagetitle, { align: 'center' });
              doc.moveDown();
              doc
                .text(result[i].toptext, { width: 500, align: 'justify' });
              doc.moveDown();

              // Add an image, constrain it to a given size, and center it vertically and horizontally
              // Fit the image within the dimensions
              matchret = imgsplit[0].match(/img/g);
              if (matchret != null) {
                doc.image('src' + imgsplit[0], 50, 250, { width: 120, height: 120, align: 'left' })
                  .text(wordsplit[0], 90, 390);
              } else {
                doc.image('uploads' + imgsplit[0], 50, 250, { width: 120, height: 120, align: 'left' })
                  .text(wordsplit[0], 90, 390);
              }
              matchret = imgsplit[1].match(/img/g);
              if (matchret != null) {
                doc.image('src' + imgsplit[1], 250, 250, { width: 120, height: 120, align: 'right' })
                  .text(wordsplit[1], 290, 390);
              } else {
                doc.image('uploads' + imgsplit[1], 250, 250, { width: 120, height: 120, align: 'right' })
                  .text(wordsplit[1], 290, 390);
              }
              matchret = imgsplit[2].match(/img/g);
              if (matchret != null) {
                doc.image('src' + imgsplit[2], 450, 250, { width: 120, height: 120, align: 'right' })
                  .text(wordsplit[2], 490, 390);
                doc.moveDown();
              } else {

                doc.image('uploads' + imgsplit[2], 450, 250, { width: 120, height: 120, align: 'right' })
                  .text(wordsplit[2], 490, 390);
                doc.moveDown();


              }
              matchret = imgsplit[3].match(/img/g);
              if (matchret != null) {

                // Add an image, constrain it to a given size, and center it vertically and horizontally
                // Fit the image within the dimensions
                doc.image('src' + imgsplit[3], 100, 430, { width: 120, height: 120, align: 'left' })
                  .text(wordsplit[3], 140, 560);

              } else {

                // Add an image, constrain it to a given size, and center it vertically and horizontally
                // Fit the image within the dimensions
                doc.image('uploads' + imgsplit[3], 100, 430, { width: 120, height: 120, align: 'left' })
                  .text(wordsplit[3], 140, 560);

              }
              matchret = imgsplit[4].match(/img/g);
              if (matchret != null) {

                doc.image('src' + imgsplit[4], 300, 430, { width: 120, height: 120, align: 'right' })
                  .text(wordsplit[4], 340, 560);
              } else {

                doc.image('uploads' + imgsplit[4], 300, 430, { width: 120, height: 120, align: 'right' })
                  .text(wordsplit[4], 340, 560);
              }
              doc.moveDown();
              doc
                .text(result[i].bottomtext, 50, 600, { width: 500, align: 'justify' });
              doc.text(lesspgnum, 300, doc.page.height - 50, {
                align: 'center',
                lineBreak: false
              });

            } else if (result[i].layoutNo == 6) {
              imgsplit = result[i].imagepath.split("|");
              wordsplit = result[i].middletext.split("|");
              doc.image(path.resolve('src/img/enability_logo.png'), 450, 50, { width: 50, height: 50, align: 'right' })

              doc
                .text(result[i].pagetitle, { align: 'center' });

              doc.moveDown();

              doc
                .text(result[i].toptext, { width: 500, align: 'justify' });
              doc.moveDown();

              // Add an image, constrain it to a given size, and center it vertically and horizontally
              // Fit the image within the dimensions
              matchret = imgsplit[0].match(/img/g);
              if (matchret != null) {
                doc.image('src' + imgsplit[0], 50, 250, { width: 120, height: 120, align: 'left' })
                  .text(wordsplit[0], 90, 390);
              } else {
                doc.image('src' + imgsplit[0], 50, 250, { width: 120, height: 120, align: 'left' })
                  .text(wordsplit[0], 90, 390);
              }
              matchret = imgsplit[1].match(/img/g);
              if (matchret != null) {
                doc.image('src' + imgsplit[1], 250, 250, { width: 120, height: 120, align: 'right' })
                  .text(wordsplit[1], 290, 390);
              } else {
                doc.image('src' + imgsplit[1], 250, 250, { width: 120, height: 120, align: 'right' })
                  .text(wordsplit[1], 290, 390);
              }
              matchret = imgsplit[2].match(/img/g);
              if (matchret != null) {
                doc.image('src' + imgsplit[2], 450, 250, { width: 120, height: 120, align: 'right' })
                  .text(wordsplit[2], 490, 390);
                doc.moveDown();
              } else {
                doc.image('src' + imgsplit[2], 450, 250, { width: 120, height: 120, align: 'right' })
                  .text(wordsplit[2], 490, 390);
                doc.moveDown();
              }
              matchret = imgsplit[3].match(/img/g);
              if (matchret != null) {
                // Add an image, constrain it to a given size, and center it vertically and horizontally
                // Fit the image within the dimensions
                doc.image('src' + imgsplit[3], 50, 430, { width: 120, height: 120, align: 'left' })
                  .text(wordsplit[3], 90, 560);
              } else {
                // Add an image, constrain it to a given size, and center it vertically and horizontally
                // Fit the image within the dimensions
                doc.image('src' + imgsplit[3], 50, 430, { width: 120, height: 120, align: 'left' })
                  .text(wordsplit[3], 90, 560);
              }
              matchret = imgsplit[4].match(/img/g);
              if (matchret != null) {
                doc.image('src' + imgsplit[4], 250, 430, { width: 120, height: 120, align: 'right' })
                  .text(wordsplit[4], 290, 560);
              } else {
                doc.image('src' + imgsplit[4], 250, 430, { width: 120, height: 120, align: 'right' })
                  .text(wordsplit[4], 290, 560);
              }
              matchret = imgsplit[5].match(/img/g);
              if (matchret != null) {
                doc.image('src' + imgsplit[5], 450, 430, { width: 120, height: 120, align: 'right' })
                  .text(wordsplit[5], 490, 560);
              } else {
                doc.image('src' + imgsplit[5], 450, 430, { width: 120, height: 120, align: 'right' })
                  .text(wordsplit[5], 490, 560);
              }
              doc.moveDown();
              doc
                .text(result[i].bottomtext, 50, 600, { width: 500, align: 'justify' });
              doc.text(lesspgnum, 300, doc.page.height - 50, {
                align: 'center',
                lineBreak: false
              });
              //doc.addPage();
            } else if (result[i].layoutNo == 7) {
              doc.image(path.resolve('src/img/enability_logo.png'), 500, 40, { width: 50, height: 50, align: 'right' })
              doc
                .text(result[i].pagetitle, { align: 'center' });
              doc.moveDown();

              // Add an image, constrain it to a given size, and center it vertically and horizontally
              // Fit the image within the dimensions
              doc.text(result[i].imagepath, { width: 200, height: 200, align: 'left' })

              doc.moveDown();
              doc
                .text(result[i].bottomtext, { width: 500, align: 'justify' });
              doc.text(lesspgnum, 300, doc.page.height - 50, {
                align: 'center',
                lineBreak: false
              });
            }
          }

          console.log(result)
          return result;

        }
        var result2 = await (forLoop3())
        //forLoop3();
        // var doc = new jsPDF();

      };

      callMyPromise_setpagenum().then(function (result) {

        myquery2 = { "lessonname_fk": stu_sellesson, "teachername_fk": teacherUN };
        dbo.collection("exercisemasters").find(myquery2).toArray(function (err, results) {
          if (err) throw err;
          console.log(results);
          if (results.length > 0) {
            lesspgnum = lesspgnum + 1;
            doc.addPage();
            doc.image(path.resolve('src/img/enability_logo.png'), 450, 50, { width: 50, height: 50, align: 'right' })
            doc
              .text("List of Exercises", { align: 'center' });
            doc.moveDown();
            exercise_arr = results;
            const forLoop4 = async _ => {
              for (i = 0; i < results.length; i++) {
                console.log("am inside loop 4");
                console.log(results[i].exercisename);
                doc.text(results[i].exercisename, { align: 'justify' });
              }
              doc.text(lesspgnum, 300, doc.page.height - 50, {
                align: 'center',
                lineBreak: false
              });
              return ("done");
            }
            forLoop4()
            doc.end();


          } else {
            doc.end();
          }


        });

        doc.pipe(res)
        console.log("ended");

      });
    });
  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});
router.post('/display-selected-lesson', function (req, res, next) {
  if (req.session.teachersessiondata) {
    selpageid = req.body.temp_storage;
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    teachersessiondata.setpageID(teachersessionuniqID, selpageid);
    req.session.teachersessiondata = teachersessiondata;

    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      myquery = { "_id": ObjectId(selpageid) }
      function myPromise_displaylesson() {
        return new Promise((resolve, reject) => {
          dbo.collection("pagedetails").find(myquery).toArray(function (err, results) {
            err
              ? reject(err)
              : resolve(results);
            //if(results.length>0){
          });
        });
      };

      var callMyPromise_displaylesson = async () => {
        var results = await (myPromise_displaylesson());
        var layoutnumber = results[0].layoutNo;
        if (layoutnumber == 1) {
          res.render('displaylesson', { data: results, categories: categories });
        } else if (layoutnumber == 2) {
          imgtemp = results[0].imagepath;
          texttemp = results[0].middletext;
          imgsplit = imgtemp.split("|");
          textsplit = texttemp.split("|");
          res.render('displaylesson2', { data: results, categories: categories, imgsplit: imgsplit[0], imgsplit2: imgsplit[1], textsplit: textsplit[0], textsplit2: textsplit[1] });
        } else if (layoutnumber == 3) {
          imgtemp = results[0].imagepath;
          texttemp = results[0].middletext;
          imgsplit = imgtemp.split("|");
          textsplit = texttemp.split("|");
          res.render('displaylesson3', { data: results, categories: categories, imgsplit: imgsplit[0], imgsplit2: imgsplit[1], imgsplit3: imgsplit[2], textsplit: textsplit[0], textsplit2: textsplit[1], textsplit3: textsplit[2] });
        } else if (layoutnumber == 4) {
          // console.log(imgpathe);
          imgtemp = results[0].imagepath;
          texttemp = results[0].middletext;
          imgsplit = imgtemp.split("|");
          textsplit = texttemp.split("|");
          res.render('displaylesson4', { data: results, categories: categories, imgsplit: imgsplit[0], imgsplit2: imgsplit[1], imgsplit3: imgsplit[2], imgsplit4: imgsplit[3], textsplit: textsplit[0], textsplit2: textsplit[1], textsplit3: textsplit[2], textsplit4: textsplit[3] });
        } else if (layoutnumber == 5) {
          imgtemp = results[0].imagepath;
          texttemp = results[0].middletext;
          imgsplit = imgtemp.split("|");
          textsplit = texttemp.split("|");
          res.render('displaylesson5', { data: results, categories: categories, imgsplit: imgsplit[0], imgsplit2: imgsplit[1], imgsplit3: imgsplit[2], imgsplit4: imgsplit[3], imgsplit5: imgsplit[4], textsplit: textsplit[0], textsplit2: textsplit[1], textsplit3: textsplit[2], textsplit4: textsplit[3], textsplit5: textsplit[4] });
        } else if (layoutnumber == 6) {
          imgtemp = results[0].imagepath;
          texttemp = results[0].middletext;
          imgsplit = imgtemp.split("|");
          textsplit = texttemp.split("|");
          res.render('displaylesson6', { data: results, categories: categories, imgsplit: imgsplit[0], imgsplit2: imgsplit[1], imgsplit3: imgsplit[2], imgsplit4: imgsplit[3], imgsplit5: imgsplit[4], imgsplit6: imgsplit[5], textsplit: textsplit[0], textsplit2: textsplit[1], textsplit3: textsplit[2], textsplit4: textsplit[3], textsplit5: textsplit[4], textsplit6: textsplit[5] });
        } else if (layoutnumber == 7) {
          res.render('displaylessonV1', { data: results });
        }
        else {
          res.render('displaynorecords')
        }
        //anything here is executed after result is resolved
        return results;
      };

      callMyPromise_displaylesson().then(function (results) {
        //db.close();
      });
    });
  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.get('/display-selected-lesson', function (req, res, next) {
  if (req.session.teachersessiondata) {
    selpageid = req.body.temp_storage;
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    selpageid = teachersessiondata.getpageID(teachersessionuniqID);

    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      myquery = { "_id": ObjectId(selpageid) }
      function myPromise_displaylesson() {
        return new Promise((resolve, reject) => {
          dbo.collection("pagedetails").find(myquery).toArray(function (err, results) {
            err
              ? reject(err)
              : resolve(results);
            //if(results.length>0){
          });
        });
      };

      var callMyPromise_displaylesson = async () => {
        var results = await (myPromise_displaylesson());
        var layoutnumber = results[0].layoutNo;
        if (layoutnumber == 1) {
          res.render('displaylesson', { data: results, categories: categories });
        } else if (layoutnumber == 2) {
          imgtemp = results[0].imagepath;
          texttemp = results[0].middletext;
          imgsplit = imgtemp.split("|");
          textsplit = texttemp.split("|");
          console.log(imgsplit[0]);
          res.render('displaylesson2', { data: results, categories: categories, imgsplit: imgsplit[0], imgsplit2: imgsplit[1], textsplit: textsplit[0], textsplit2: textsplit[1] });
        } else if (layoutnumber == 3) {
          imgtemp = results[0].imagepath;
          texttemp = results[0].middletext;
          imgsplit = imgtemp.split("|");
          textsplit = texttemp.split("|");
          res.render('displaylesson3', { data: results, categories: categories, imgsplit: imgsplit[0], imgsplit2: imgsplit[1], imgsplit3: imgsplit[2], textsplit: textsplit[0], textsplit2: textsplit[1], textsplit3: textsplit[2] });
        } else if (layoutnumber == 4) {
          // console.log(imgpathe);
          imgtemp = results[0].imagepath;
          texttemp = results[0].middletext;
          imgsplit = imgtemp.split("|");
          textsplit = texttemp.split("|");
          imgsplit = imgtemp.split("|");
          textsplit = texttemp.split("|");
          res.render('displaylesson4', { data: results, categories: categories, imgsplit: imgsplit[0], imgsplit2: imgsplit[1], imgsplit3: imgsplit[2], imgsplit4: imgsplit[3], textsplit: textsplit[0], textsplit2: textsplit[1], textsplit3: textsplit[2], textsplit4: textsplit[3] });
        } else if (layoutnumber == 5) {
          imgtemp = results[0].imagepath;
          texttemp = results[0].middletext;
          imgsplit = imgtemp.split("|");
          textsplit = texttemp.split("|");
          res.render('displaylesson5', { data: results, categories: categories, imgsplit: imgsplit[0], imgsplit2: imgsplit[1], imgsplit3: imgsplit[2], imgsplit4: imgsplit[3], imgsplit5: imgsplit[4], textsplit: textsplit[0], textsplit2: textsplit[1], textsplit3: textsplit[2], textsplit4: textsplit[3], textsplit5: textsplit[4] });
        } else if (layoutnumber == 6) {
          imgtemp = results[0].imagepath;
          texttemp = results[0].middletext;
          res.render('displaylesson6', { data: results, categories: categories, imgsplit: imgsplit[0], imgsplit2: imgsplit[1], imgsplit3: imgsplit[2], imgsplit4: imgsplit[3], imgsplit5: imgsplit[4], imgsplit6: imgsplit[5], textsplit: textsplit[0], textsplit2: textsplit[1], textsplit3: textsplit[2], textsplit4: textsplit[3], textsplit5: textsplit[4], textsplit6: textsplit[5] });
        } else if (layoutnumber == 7) {
          res.render('displaylessonV1', { data: results });
        }
        else {
          res.render('displaynorecords')
        }
        //anything here is executed after result is resolved
        return results;
      };

      callMyPromise_displaylesson().then(function (results) {
        //db.close();
      });
    });
  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/Done_layoutV1', videoUpload.single('video'), function (req, res, next) {
  if (req.session.teachersessiondata) {
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    selpageid = teachersessiondata.getpageID(teachersessionuniqID);
    lessonname_fk = teachersessiondata.getTeacherCL(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    var teachname = teacherUN.split('@');
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var bottomtext = req.body.bottomtext;
    var imagepath = req.body.filepath;


    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      myquery = { "_id": ObjectId(selpageid) };
      function myPromise_editdonely1() {
        return new Promise((resolve, reject) => {
          var newvalues = { $set: { pagetitle: pagetitle, toptext: toptext, bottomtext: bottomtext, imagepath: imagepath } };
          dbo.collection("pagedetails").updateOne(myquery, newvalues, function (err, res) {
            err
              ? reject(err)
              : resolve("added");
            console.log("1 document updated");
          });
        });
      };
      var callMyPromise_editdonely1 = async () => {
        var result = await (myPromise_editdonely1());
        query = { "lessonname_fk": lessonname_fk, "teachername_fk": teacherUN };
        dbo.collection("pagedetails").find(query).toArray(function (err, result) {
          if (err) throw err;
          if (result.length > 0) {
            res.render('editdisplaylessonstable', { data: result, teachname: teachname[0] });
            console.log(result);
            db.close();
          }
          else {
            res.render('displaynorecords')
          }
        });
        return result;
      };

      callMyPromise_editdonely1().then(function (result) {
        //db.close();
      });


    });
  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/Done_layout1', upload.single('photo'), function (req, res, next) {
  if (req.session.teachersessiondata) {
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    selpageid = teachersessiondata.getpageID(teachersessionuniqID);
    lessonname_fk = teachersessiondata.getTeacherCL(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    var teachname = teacherUN.split('@');
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var middletext = req.body.middletext;
    var bottomtext = req.body.bottomtext;
    var imagepath = req.body.filepath;


    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      myquery = { "_id": ObjectId(selpageid) };
      function myPromise_donely1() {
        return new Promise((resolve, reject) => {
          var newvalues = { $set: { pagetitle: pagetitle, toptext: toptext, middletext: middletext, bottomtext: bottomtext, imagepath: imagepath } };
          dbo.collection("pagedetails").updateOne(myquery, newvalues, function (err, res) {
            err
              ? reject(err)
              : resolve("added");
            console.log("1 document updated");
          });
        });
      };
      var callMyPromise_donely1 = async () => {
        var result = await (myPromise_donely1());
        query = { "lessonname_fk": lessonname_fk, "teachername_fk": teacherUN };
        dbo.collection("pagedetails").find(query).toArray(function (err, result) {
          if (err) throw err;
          if (result.length > 0) {
            res.render('editdisplaylessonstable', { data: result, teachname: teachname[0] });
            console.log(result);
            db.close();
          }
          else {
            res.render('displaynorecords')
          }
        });
        return result;
      };

      callMyPromise_donely1().then(function (result) {
        //db.close();
      });


    });
  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/Done_layout2', upload.array('photo[]'), function (req, res, next) {
  if (req.session.teachersessiondata) {
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    selpageid = teachersessiondata.getpageID(teachersessionuniqID);
    lessonname_fk = teachersessiondata.getTeacherCL(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    var teachname = teacherUN.split('@');
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var middletext1 = req.body.middletext1;
    var middletext2 = req.body.middletext2;
    var middletext = middletext1 + "|" + middletext2;
    var bottomtext = req.body.bottomtext;
    var image1 = req.body.filepath;
    var image2 = req.body.filepath2;
    var imagepath = image1 + "|" + image2;
    console.log(imagepath);


    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      myquery = { "_id": ObjectId(selpageid) };

      function myPromise_donely2() {
        return new Promise((resolve, reject) => {
          var newvalues = { $set: { pagetitle: pagetitle, toptext: toptext, middletext: middletext, bottomtext: bottomtext, imagepath: imagepath } };
          console.log(imagepath);
          dbo.collection("pagedetails").updateOne(myquery, newvalues, function (err, res) {
            err
              ? reject(err)
              : resolve("added");
            console.log("1 document updated");
            // db.close();
          });
        });
      };

      var callMyPromise_donely2 = async () => {
        var result = await (myPromise_donely2());
        query = { "lessonname_fk": lessonname_fk, "teachername_fk": teacherUN };
        dbo.collection("pagedetails").find(query).toArray(function (err, result) {
          if (err) throw err;
          if (result.length > 0) {
            res.render('editdisplaylessonstable', { data: result, teachname: teachname[0] });
            console.log(result);
            db.close();
          }
          else {
            res.render('displaynorecords')
          }
        });
        return result;
      };

      callMyPromise_donely2().then(function (result) {
        //db.close();
      });
    });
  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/Done_layout3', upload.array('photo[]'), function (req, res, next) {
  if (req.session.teachersessiondata) {
    teachersessionuniqID = req.sessionID;

    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    selpageid = teachersessiondata.getpageID(teachersessionuniqID);
    lessonname_fk = teachersessiondata.getTeacherCL(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    var teachname = teacherUN.split('@');
    var image1 = req.body.filepath;
    var image2 = req.body.filepath2;
    var image3 = req.body.filepath3;
    var imagepath = image1 + "|" + image2 + "|" + image3;
    var middletext1 = req.body.middletext1;
    var middletext2 = req.body.middletext2;
    var middletext3 = req.body.middletext3;
    var middletext = middletext1 + "|" + middletext2 + "|" + middletext3;
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var bottomtext = req.body.bottomtext;


    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      myquery = { "_id": ObjectId(selpageid) };

      function myPromise_donely3() {
        return new Promise((resolve, reject) => {
          var newvalues = { $set: { pagetitle: pagetitle, toptext: toptext, middletext: middletext, bottomtext: bottomtext, imagepath: imagepath } };
          dbo.collection("pagedetails").updateOne(myquery, newvalues, function (err, res) {
            err
              ? reject(err)
              : resolve("added");
            console.log("1 document updated");
            // db.close();
          });
        });
      };

      var callMyPromise_donely3 = async () => {
        var result = await (myPromise_donely3());
        query = { "lessonname_fk": lessonname_fk, "teachername_fk": teacherUN };
        dbo.collection("pagedetails").find(query).toArray(function (err, result) {
          if (err) throw err;
          if (result.length > 0) {
            res.render('editdisplaylessonstable', { data: result, teachname: teachname[0] });
            console.log(result);
            db.close();
          }
          else {
            res.render('displaynorecords')
          }
        });
        return result;
      };

      callMyPromise_donely3().then(function (result) {
        //db.close();
      });
    });
  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/Done_layout4', upload.array('photo[]'), function (req, res, next) {
  if (req.session.teachersessiondata) {
    teachersessionuniqID = req.sessionID;

    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    selpageid = teachersessiondata.getpageID(teachersessionuniqID);
    lessonname_fk = teachersessiondata.getTeacherCL(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    var teachname = teacherUN.split('@');
    var image1 = req.body.filepath;
    var image2 = req.body.filepath2;
    var image3 = req.body.filepath3;
    var image4 = req.body.filepath4;
    var imagepath = image1 + "|" + image2 + "|" + image3 + "|" + image4;
    var middletext1 = req.body.middletext1;
    var middletext2 = req.body.middletext2;
    var middletext3 = req.body.middletext3;
    var middletext4 = req.body.middletext4;
    var middletext = middletext1 + "|" + middletext2 + "|" + middletext3 + "|" + middletext4;
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var bottomtext = req.body.bottomtext;


    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      myquery = { "_id": ObjectId(selpageid) };

      function myPromise_donely4() {
        return new Promise((resolve, reject) => {
          var newvalues = { $set: { pagetitle: pagetitle, toptext: toptext, middletext: middletext, bottomtext: bottomtext, imagepath: imagepath } };
          dbo.collection("pagedetails").updateOne(myquery, newvalues, function (err, res) {
            err
              ? reject(err)
              : resolve("added");
            console.log("1 document updated");
            // db.close();
          });
        });
      };

      var callMyPromise_donely4 = async () => {
        var result = await (myPromise_donely4());
        query = { "lessonname_fk": lessonname_fk, "teachername_fk": teacherUN };
        dbo.collection("pagedetails").find(query).toArray(function (err, result) {
          if (err) throw err;
          if (result.length > 0) {
            res.render('editdisplaylessonstable', { data: result, teachname: teachname[0] });
            console.log(result);
            db.close();
          }
          else {
            res.render('displaynorecords')
          }
        });
        return result;
      };

      callMyPromise_donely4().then(function (result) {
        //db.close();
      });
    });
  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/Done_layout5', upload.array('photo[]'), function (req, res, next) {
  if (req.session.teachersessiondata) {
    teachersessionuniqID = req.sessionID;

    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    selpageid = teachersessiondata.getpageID(teachersessionuniqID);
    lessonname_fk = teachersessiondata.getTeacherCL(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    var teachname = teacherUN.split('@');
    var image1 = req.body.filepath;
    var image2 = req.body.filepath2;
    var image3 = req.body.filepath3;
    var image4 = req.body.filepath4;
    var image5 = req.body.filepath5;
    var imagepath = image1 + "|" + image2 + "|" + image3 + "|" + image4 + "|" + image5;
    var middletext1 = req.body.middletext1;
    var middletext2 = req.body.middletext2;
    var middletext3 = req.body.middletext3;
    var middletext4 = req.body.middletext4;
    var middletext5 = req.body.middletext5;
    var middletext = middletext1 + "|" + middletext2 + "|" + middletext3 + "|" + middletext4 + "|" + middletext5;
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var bottomtext = req.body.bottomtext;


    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      myquery = { "_id": ObjectId(selpageid) };

      function myPromise_donely5() {
        return new Promise((resolve, reject) => {
          var newvalues = { $set: { pagetitle: pagetitle, toptext: toptext, middletext: middletext, bottomtext: bottomtext, imagepath: imagepath } };
          dbo.collection("pagedetails").updateOne(myquery, newvalues, function (err, res) {
            err
              ? reject(err)
              : resolve("added");
            console.log("1 document updated");
            //db.close();
          });
        });
      };

      var callMyPromise_donely5 = async () => {
        var result = await (myPromise_donely5());
        query = { "lessonname_fk": lessonname_fk, "teachername_fk": teacherUN };
        dbo.collection("pagedetails").find(query).toArray(function (err, result) {
          if (err) throw err;
          if (result.length > 0) {
            res.render('editdisplaylessonstable', { data: result, teachname: teachname[0] });
            console.log(result);
            db.close();
          }
          else {
            res.render('displaynorecords')
          }
        });
        return result;
      };

      callMyPromise_donely5().then(function (result) {
        //db.close();
      });
    });
  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/Done_layout6', upload.array('photo[]'), function (req, res, next) {
  if (req.session.teachersessiondata) {
    teachersessionuniqID = req.sessionID;

    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    selpageid = teachersessiondata.getpageID(teachersessionuniqID);
    lessonname_fk = teachersessiondata.getTeacherCL(teachersessionuniqID);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    var teachname = teacherUN.split('@');
    var image1 = req.body.filepath;
    var image2 = req.body.filepath2;
    var image3 = req.body.filepath3;
    var image4 = req.body.filepath4;
    var image5 = req.body.filepath5;
    var image6 = req.body.filepath6;
    var imagepath = image1 + "|" + image2 + "|" + image3 + "|" + image4 + "|" + image5 + "|" + image6;
    var middletext1 = req.body.middletext1;
    var middletext2 = req.body.middletext2;
    var middletext3 = req.body.middletext3;
    var middletext4 = req.body.middletext4;
    var middletext5 = req.body.middletext5;
    var middletext6 = req.body.middletext6;
    var middletext = middletext1 + "|" + middletext2 + "|" + middletext3 + "|" + middletext4 + "|" + middletext5 + "|" + middletext6;
    var pagetitle = req.body.pagetitle;
    var toptext = req.body.toptext;
    var bottomtext = req.body.bottomtext;



    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      myquery = { "_id": ObjectId(selpageid) };

      function myPromise_donely6() {
        return new Promise((resolve, reject) => {
          var newvalues = { $set: { pagetitle: pagetitle, toptext: toptext, middletext: middletext, bottomtext: bottomtext, imagepath: imagepath } };
          dbo.collection("pagedetails").updateOne(myquery, newvalues, function (err, res) {
            err
              ? reject(err)
              : resolve("added");
            console.log("1 document updated");
            // db.close();
          });
        });
      };

      var callMyPromise_donely6 = async () => {
        var result = await (myPromise_donely6());
        query = { "lessonname_fk": lessonname_fk, "teachername_fk": teacherUN };
        dbo.collection("pagedetails").find(query).toArray(function (err, result) {
          if (err) throw err;
          if (result.length > 0) {
            res.render('editdisplaylessonstable', { data: result, teachname: teachname[0] });
            console.log(result);
            db.close();
          }
          else {
            res.render('displaynorecords')
          }
        });
        return result;
      };

      callMyPromise_donely6().then(function (result) {
        //db.close();
      });
    });
  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});



router.get('/enterlesson', function (req, res, next) {
  lesson_existflag = 0;
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  var teachname = teacherUN.split('@');
  res.render('enterlesson', { lesson_existflag: lesson_existflag, teachname: teachname[0] });
});

router.get('/managelessons', function (req, res, next) {
  res.render('managelessons');
});

router.post('/enterlesson', function (req, res, next) {
  if (req.session.teachersessiondata) {
    var lessonname = req.body.lessonname;
    var voiceover = req.body.selvoiceover;
    var teachname = teacherUN.split('@');
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    req.checkBody('lessonname', 'Lesson Name field is required').notEmpty();
    var errors = req.validationErrors();

    if (errors) {
      res.render('enterlesson', {
        errors: errors
      });
    } else {

      MongoClient.connect(url, function (err, db) {
        if (err) throw err;
        var dbo = db.db("KaviPLUS");
        myquery = { "lessonname": lessonname, "teachername_fk": teacherUN };
        myquery2 = { "lessonname_fk": lessonname, "teachername_fk": teacherUN };

        dbo.collection("lessonmasters").find(myquery).toArray(function (err, result) {
          if (result != "") {
            console.log("Already Exists");
            lesson_existflag = 1;
            //req.flash("Lesson name exists. Do you want to add more pages to the lesson?");
            function myPromise_lessonexist() {
              return new Promise((resolve, reject) => {
                dbo.collection("pagedetails").find(myquery2).toArray(function (err, result) {
                  pagenumber = result.length;
                  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
                  teachersessiondata.setTeacherPN(teachersessionuniqID, pagenumber);
                  req.session.teachersessiondata = teachersessiondata;
                  err
                    ? reject(err)
                    : resolve("added");
                });
              });
            };
            var callMyPromise_lessonexist = async () => {
              var result = await (myPromise_lessonexist());
              res.render('enterlesson', { lesson_existflag: lesson_existflag, teachname: teachname[0] });
              return result;
            };

            callMyPromise_lessonexist().then(function (result) {
              //db.close();
            });

          } else {
            function myPromise_noexist() {
              return new Promise((resolve, reject) => {
                teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
                teachersessiondata.setTeacherPN(teachersessionuniqID, 0);
                req.session.teachersessiondata = teachersessiondata;

                var newLessonmaster = new Lessonmaster({
                  lessonname: lessonname,
                  teachername_fk: teacherUN,
                  lesssonsharing: "0",
                  voiceover: voiceover
                });

                Lessonmaster.createLessonmaster(newLessonmaster, function (err, pagedetail) {
                  err
                    ? reject(err)
                    : resolve("added");
                  //console.log(newLessonmaster);
                });
              });
            };

            var callMyPromise_noexist = async () => {
              var result = await (myPromise_noexist());
              res.render('managelessons');
              return result;
            };

            callMyPromise_noexist().then(function (result) {
              //db.close();
            });

          }
        });

      });
    }
  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/lesson_back', function (req, res, next) {
  res.render('signin');
});

router.post('/addpagesnolessons', function (req, res, next) {
  res.render('signin');
});

router.post('/lessonorder_back', function (req, res, next) {
  res.render('signin');
});

router.post('/nolessonstoreorder', function (req, res, next) {
  res.render('signin');
});

router.post('/delete_lessonpage', function (req, res) { // Prabha to check
  if (req.session.teachersessiondata) {
    var selpageid = req.body.temp_storage;
    deleteidarr = selpageid.split(',');
    selpagenumber = req.body.temp2_storage;
    deletepgnumarr = selpagenumber.split(',');
    var finalpagenumber = Math.max.apply(null, deletepgnumarr);
    var rows_count = req.body.rows_count;

    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      teachersessionuniqID = req.sessionID;
      teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
      teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
      lessonname_fk = teachersessiondata.getTeacherCL(teachersessionuniqID);
      var teachname = teacherUN.split('@');
      if (rows_count == 2) {
        query = { "lessonname_fk": lessonname_fk, teachername_fk: teacherUN };
        dbo.collection("assignedlessons").find(query).toArray(function (err, results) {
          if (err) throw err;
          if (results.length > 0) {
            assignedflag = 1;
          } else {
            assignedflag = 0;
            query = { "_id": ObjectId(selpageid) };
            myquery = { "lessonname": lessonname_fk, teachername_fk: teacherUN };

            dbo.collection("pagedetails").deleteOne(query, function (err, obj) {
              if (err) throw err;
              console.log("1 document deleted");
            });

            dbo.collection("lessonmasters").deleteOne(myquery, function (err, obj) {
              if (err) throw err;
              console.log("1 document deleted");
            });
          }
        });
        myquery = { teachername_fk: teacherUN };
        dbo.collection("lessonmasters").find(myquery).toArray(function (err, result) {
          if (err) throw err;
          res.render('editdeletelessons', { data: result, assignedflag: assignedflag });
          //console.log(result);
          db.close();
        });
      } else {
        assignedflag = 0;
        const forLoop = async _ => {
          console.log('Start');
          for (let index = 0; index < deleteidarr.length; index++) {
            const fruit = deleteidarr[index];
            console.log(deleteidarr[index]);
            teachersessionuniqID = req.sessionID;
            teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
            teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
            query = { "_id": ObjectId(deleteidarr[index]) };
            const deletestatus = await myPromise();

            function myPromise() {
              return new Promise((resolve, reject) => {
                dbo.collection("pagedetails").deleteOne(query, function (err, obj) {
                  err
                    ? reject(err)
                    : resolve("deleted");
                  console.log("1 document deleted");
                });
              });
            };
            console.log(deletestatus)
          }
          console.log('End')
          return ("done");
        }

        var callMyPromise = async () => {
          var result = await (forLoop());
          var temp_pagenum = 0;
          myquery = { "lessonname_fk": lessonname_fk, "teachername_fk": teacherUN };
          dbo.collection("pagedetails").find(myquery).toArray(function (err, result) {
            if (err) throw err;
            const forLoop1 = async _ => {
              console.log('Starts');
              for (k = 0; k < result.length; k++) {
                temp_pagenum = temp_pagenum + 1;
                temp_objid = result[k]._id;
                myquery2 = { "_id": ObjectId(temp_objid) };
                var newvalues = { $set: { "pagenumber": parseInt(temp_pagenum) } };
                console.log(myquery2);
                console.log(newvalues);
                const updatestatus = await myPromise1();
                function myPromise1() {
                  return new Promise((resolve, reject) => {
                    dbo.collection("pagedetails").updateOne(myquery2, newvalues, function (err, res) {
                      err
                        ? reject(err)
                        : resolve("updated");
                      console.log("1 document updated");
                    });
                  });
                };
              }
              console.log('Ends')
              myPromise2();
              return ("End");
            };
            forLoop1();

          });
          function myPromise2() {
            return new Promise((resolve, reject) => {
              query = { lessonname_fk: lessonname_fk, teachername_fk: teacherUN };
              dbo.collection("pagedetails").find(query).toArray(function (err, result) {
                if (err) throw err;
                if (result.length > 0) {
                  req.flash('success', 'successfully deleted student data');
                  res.render('editdisplaylessonstable', { data: result, teachname: teachname[0] });
                  console.log(result);
                  db.close();
                }
              });
            });
          };
        };

        callMyPromise().then(function (result) {
          //var result = await (forLoop1());
        });


      }
    });

  } else {
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/editlayout1', function (req, res, next) {
  res.render('gallery');
});

router.post('/galleysettings', function (req, res, next) {
  res.render('gallery');
});

router.post('/galley_layout2a', function (req, res, next) {
  res.render('gallery');
});

router.post('/galley_layout2b', function (req, res, next) {
  res.render('gallery2');
});

router.post('/galley_editlayout2a', function (req, res, next) {
  res.render('gallery');
});

router.post('/galley_editlayout2b', function (req, res, next) {
  res.render('gallery2');
});

router.post('/galley_layout3a', function (req, res, next) {
  res.render('gallery');
});

router.post('/galley_layout3b', function (req, res, next) {
  res.render('gallery2');
});

router.post('/galley_layout3c', function (req, res, next) {
  res.render('gallery3');
});

router.post('/galley_editlayout3a', function (req, res, next) {
  res.render('gallery');
});

router.post('/galley_editlayout3b', function (req, res, next) {
  res.render('gallery2');
});

router.post('/galley_editlayout3c', function (req, res, next) {
  res.render('gallery3');
});

router.post('/galley_layout4a', function (req, res, next) {
  res.render('gallery');
});

router.post('/galley_layout4b', function (req, res, next) {
  res.render('gallery2');
});

router.post('/galley_layout4c', function (req, res, next) {
  res.render('gallery3');
});

router.post('/galley_layout4d', function (req, res, next) {
  res.render('gallery4');
});

router.post('/galley_editlayout4a', function (req, res, next) {
  res.render('gallery');
});

router.post('/galley_editlayout4b', function (req, res, next) {
  res.render('gallery2');
});

router.post('/galley_editlayout4c', function (req, res, next) {
  res.render('gallery3');
});

router.post('/galley_editlayout4d', function (req, res, next) {
  res.render('gallery4');
});

router.post('/galley_layout5a', function (req, res, next) {
  res.render('gallery');
});

router.post('/galley_layout5b', function (req, res, next) {
  res.render('gallery2');
});

router.post('/galley_layout5c', function (req, res, next) {
  res.render('gallery3');
});

router.post('/galley_layout5d', function (req, res, next) {
  res.render('gallery4');
});

router.post('/galley_layout5e', function (req, res, next) {
  res.render('gallery5');
});

router.post('/galley_editlayout5a', function (req, res, next) {
  res.render('gallery');
});

router.post('/galley_editlayout5b', function (req, res, next) {
  res.render('gallery2');
});

router.post('/galley_editlayout5c', function (req, res, next) {
  res.render('gallery3');
});

router.post('/galley_editlayout5d', function (req, res, next) {
  res.render('gallery4');
});

router.post('/galley_editlayout5e', function (req, res, next) {
  res.render('gallery5');
});

router.post('/galley_layout6a', function (req, res, next) {
  res.render('gallery');
});

router.post('/galley_layout6b', function (req, res, next) {
  res.render('gallery2');
});

router.post('/galley_layout6c', function (req, res, next) {
  res.render('gallery3');
});

router.post('/galley_layout6d', function (req, res, next) {
  res.render('gallery4');
});

router.post('/galley_layout6e', function (req, res, next) {
  res.render('gallery5');
});

router.post('/galley_layout6f', function (req, res, next) {
  res.render('gallery6');
});

router.post('/galley_editlayout6a', function (req, res, next) {
  res.render('gallery');
});

router.post('/galley_editlayout6b', function (req, res, next) {
  res.render('gallery2');
});

router.post('/galley_editlayout6c', function (req, res, next) {
  res.render('gallery3');
});

router.post('/galley_editlayout6d', function (req, res, next) {
  res.render('gallery4');
});

router.post('/galley_editlayout6e', function (req, res, next) {
  res.render('gallery5');
});

router.post('/galley_editlayout6f', function (req, res, next) {
  res.render('gallery6');
});


module.exports = router;
