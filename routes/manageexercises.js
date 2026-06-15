var express = require('express');
var router = express.Router();
var multer = require('multer');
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
  var month =  d.getMonth() + 1;

    cb(null, teachermailid[0] + "-" + d.getDate() + "-" + month + "-" + d.getFullYear() + "_" + file.originalname)
  }
})
var upload = multer({ storage: storage });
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
var imgpathe = "/img/vegetables/1.jpg";
var imgpathe2 = "/img/vegetables/1.jpg";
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
var tempexer_objid;
var User = require('../models/user');
var Pagedetail = require('../models/pagedetail');
var Lessonmaster = require('../models/lessonmaster');
var Assignedlesson = require('../models/assignedlesson');
var Exercisemaster = require('../models/exercisemaster');
var Exercisedetail = require('../models/exercisedetail');
var Exerciseresult = require('../models/exerciseresult');
var Teacherlogin = require('../models/teacherlogin')
var Sessionmanagement = require('../models/sessionmanagement');
var Teachersessiondata = require('../models/teachersessiondata');
var Lessonsshared = require('../models/lessonsshared');
var lessonid = 0;
var temp;
var questionnumber = 0;
var flag = 0;
var selexercisename;
var sellessonname;
var temp_stuname;
var totalquesnum;
var totalexerquesnum;
var exernextflag;
var exerpagnum;
var answercountflag;
var totalquestions;
var totalrightans;
var totalwrong;
var totalwrongans;
var app = express();
var sessionid;
var teachersessiondata;
var teachersessionuniqID;
var temp_teachername;
var teacherUN;
var teacher_sellesson;
var res_studentoption;
var res_teacheroption;
var optionflag;
var lastpageflag;
var exercise_attendflag = 0;
var query;
var myquery;
var myquery2;
var resprevflag;
var deleteexeridarr;
let deletequesnumarr;
var filteredlessonArray;
var filteredexerciseArray;
var filteredstudentArray;
var lessonarray = [];
var exercisearray = [];
var studentarray = [];
var maxattempt = [];
var finalattempt;
let attemptscnt;
let categories = [["actions",10], ["activities",15], ["animals", 16], ["basic_needs", 17], ["bathroom_items", 11], ["body_parts", 27], ["common_objects", 29], ["descriptors", 11], ["drinks", 13], ["electrical_Items", 3], ["fast_food", 4], ["feelings", 11], ["food_breakfast", 14], ["food_items", 10], ["food_snacks", 4], ["fruits", 13], ["garment_dresses", 13], ["grammar", 30], ["home_appliances", 8], ["household_items", 18], ["insects_birds", 5], ["kitchen_items", 10], ["learning_aids", 21], ["occupation", 11], ["people", 20], ["places", 23], ["places_more", 29], ["play_things", 10], ["stationery", 7], ["transport", 13], ["term1_std2_Eng_L1_Part1", 30], ["term1_std2_Eng_L1_Part2", 22], ["term1_std5_EVS_L5", 9], ["time", 15], ["things", 15], ["vegetables", 20], ["questions", 17], ["quicktalk", 11]];
/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
  res.send(JSON.stringify(req.cookies))
});

router.get('/manageexerciseshelp', function(req, res, next) {
  res.render('manageexerciseshelp');
});

router.get('/addexerciseshelp', function(req, res, next) {
  res.render('addexerciseshelp');
});

router.get('/existingexerciseshelp', function(req, res, next) {
  res.render('existingexerciseshelp');
});

router.get('/editexerciseshelp', function(req, res, next) {
  res.render('editexerciseshelp');
});

router.get('/viewresultshelp', function(req, res, next) {
  res.render('viewresultshelp');
});

router.get('/addexercisename', function(req, res, next) {
 if(req.session.teachersessiondata){ 
   MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    myquery = { teachername_fk: teacherUN };
    var teachname = teacherUN.split('@');
    function myPromise_addexername() {
        return new Promise((resolve, reject) => {
        
          dbo.collection("lessonmasters").find(myquery).toArray(function(err, result) {
            err
              ? reject(err) 
              : resolve(result); 
            db.close();
          });
       });
      };
      var callMyPromise_addexername = async () => {                    
        var result = await (myPromise_addexername());
        if(result.length > 0){
          res.render('addexercisename', {data: result, teachname: teachname[0]});        
        }else{
          res.render('noexercisesalert'); 
        }
        //anything here is executed after result is resolved
        return result;
      };
 
      callMyPromise_addexername().then(function(result) {
          //db.close();
       });
    });
  }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  } 
});
router.get('/addexercisepage', function(req, res, next){
if(req.session.teachersessiondata){ 
   res.render('addexercisepage', {categories: categories});
  }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.get('/exercisetype', function(req, res, next){
if(req.session.teachersessiondata){ 
    console.log(req.body.exertype);
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    var exercisetype = teachersessiondata.getExertype(teachersessionuniqID);
   // var exercisetype = 4;
    if (exercisetype == 0) {
    res.render('addexercisepage', {categories: categories});
    }else  if (exercisetype == 1) {
    res.render('fillups');   
    }else  if (exercisetype == 2) {
    res.render('matchwithtext');   
    }else  if (exercisetype == 3) {
    res.render('matchonesideimage', {categories: categories});   
    }else  if (exercisetype == 4) {
    res.render('matchingimages', {categories: categories});   
    }else{

    }
   res.render('addexercisepage', {categories: categories});
  }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/exercisetype', function(req, res, next){
if(req.session.teachersessiondata){ 
    console.log(req.body.exertype);
    var exercisetype = req.body.exertype;
      teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
      teachersessiondata.setExertype(teachersessionuniqID,exercisetype);
      req.session.teachersessiondata = teachersessiondata;
    if (exercisetype == 0) {
    res.render('addexercisepage', {categories: categories});
    }else  if (exercisetype == 1) {
    res.render('fillups');   
    }else  if (exercisetype == 2) {
    res.render('matchwithtext');   
    }else  if (exercisetype == 3) {
    res.render('matchonesideimage', {categories: categories});   
    }else  if (exercisetype == 4) {
    res.render('matchingimages', {categories: categories});   
    }else{

    }
   res.render('addexercisepage', {categories: categories});
  }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/addexercisepage', function(req, res, next){
if(req.session.teachersessiondata){ 
  var lessonname_fk = req.body.lessonsel;
  var exercisename = req.body.exercisename;

  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  teachersessiondata.setTeacherCL(teachersessionuniqID,lessonname_fk);
  teachersessiondata.setTeacherCE(teachersessionuniqID,exercisename);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  req.session.teachersessiondata = teachersessiondata;
  req.checkBody('lessonname','Lesson Name field is required').notEmpty();
  
  var errors = req.validationErrors();

     MongoClient.connect(url, function(err, db) {
       if (err) throw err;
       var dbo = db.db("KaviPLUS");
    
       myquery = { "exercisename": exercisename, "lessonname_fk": lessonname_fk, "teachername_fk": teacherUN };
       query = { "exercisename_fk": exercisename, "lessonname_fk": lessonname_fk, "teachername_fk": teacherUN };
       console.log(exercisename);
       dbo.collection("exercisemasters").find(myquery).toArray(function(err, results) {
          if(results != ""){
           console.log("Already Exists");           
            dbo.collection("exercisedetails").find(query).toArray(function(err, result) {
            if (err) throw err;
              questionnumber = result.length;
              console.log(result.length);
              teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
              teachersessiondata.setTeacherQN(teachersessionuniqID,questionnumber);
              req.session.teachersessiondata = teachersessiondata;
              res.render('exercisetype');
            });
          }else{
             teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
             teachersessiondata.setTeacherQN(teachersessionuniqID,0);
             req.session.teachersessiondata = teachersessiondata;
             var newExercisemaster = new Exercisemaster({
               exercisename: exercisename,
               lessonname_fk: lessonname_fk,
               teachername_fk: teacherUN
             });

             Exercisemaster.createExercisemaster(newExercisemaster, function(err, user){
              if(err) throw err;
             });
             res.render('exercisetype');
          }
       
        });
    }); 
  }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.get('/editdeleteexercise', function(req, res, next) {
 if(req.session.teachersessiondata){ 
   MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    req.session.teachersessiondata = teachersessiondata;
    var teachname = teacherUN.split('@');
    myquery = { teachername_fk: teacherUN };
    function myPromise_editexer() {
        return new Promise((resolve, reject) => {
         dbo.collection("lessonmasters").find(myquery).toArray(function(err, result) {
            err
              ? reject(err) 
              : resolve(result);          
          console.log(result);
          db.close();
          });
       });
      };
      var callMyPromise_editexer = async () => {                    
        var result = await (myPromise_editexer());
        if(result.length > 0){
          res.render('editdeleteexercise', {data: result, teachname: teachname[0]});  
        }else{
          res.render('displaynoexercises'); 
        }
              
        //anything here is executed after result is resolved
        return result;
      };
 
      callMyPromise_editexer().then(function(result) {
          //db.close();
       });
    });
  }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/editdeleteexercise', function(req, res, next) {
 if(req.session.teachersessiondata){ 
  var lessonexename = req.body.lessonsel;
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);

   MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    function myPromise_selectexer() {
      return new Promise((resolve, reject) => {
      myquery = { "lessonname_fk" : lessonexename, "teachername_fk": teacherUN };
        dbo.collection("exercisemasters").find(myquery).toArray(function(err, result) {
            err
              ? reject(err) 
              : resolve(result);  
        db.close();
        });
      });
     };

     var callMyPromise_selectexer = async () => {                    
        var result = await (myPromise_selectexer());
        if(result.length > 0){
            res.render('selectexercisename', {data: result});
        }else{
            res.render('displaynoexercises');
        }
        
        //anything here is executed after result is resolved
        return result;
      };
 
      callMyPromise_selectexer().then(function(result) {
          //db.close();
       });
    });
  }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  } 
});

router.get('/addpagesexistingexercises', function(req, res, next) {
 if(req.session.teachersessiondata){ 
   MongoClient.connect(url, function(err, db) {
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
          dbo.collection("lessonmasters").find(myquery).toArray(function(err, result) {
            err
              ? reject(err) 
              : resolve(result);
          console.log(result);
          db.close();
          });
        });
      };

      var callMyPromise_addpages = async () => {                    
        var result = await (myPromise_addpages());
        if(result.length > 0){
          res.render('addpagesexistingexercises', {data: result, teachname: teachname[0]});
        }else{
           res.render('noexercisesalert', {data: result});
        }  
        
        //anything here is executed after result is resolved
        return result;
      };
 
      callMyPromise_addpages().then(function(result) {
          //db.close();
       });
    });
  }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  } 
});

router.post('/addpagesexistingexercises', function(req, res, next) {
 if(req.session.teachersessiondata){ 
  var lessonexename = req.body.lessonsel

  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  teachersessiondata.setTeacherCL(teachersessionuniqID,lessonexename);
  req.session.teachersessiondata = teachersessiondata;

   MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    myquery = { "lessonname_fk" : lessonexename, "teachername_fk": teacherUN };
      dbo.collection("exercisemasters").find(myquery).toArray(function(err, result) {
        if (err) throw err;
        if(result.length > 0){
         res.render('selectexername', {data: result});
         console.log(result);
        db.close();
        }else{
           res.render('noexercisesalert', {data: result});
        }      
      });
    });
 }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 } 
});

router.post('/selectexercisename', function(req, res, next) {
if(req.session.teachersessiondata){ 
  sellessonname = req.body.lesson_name;
  selexercisename = req.body.exercisesel;
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  teachersessiondata.setTeacherCL(teachersessionuniqID,sellessonname);
  teachersessiondata.setTeacherCE(teachersessionuniqID,selexercisename);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  req.session.teachersessiondata = teachersessiondata;


  MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    query = { "lessonname_fk": sellessonname, "exercisename_fk" : selexercisename, "teachername_fk": teacherUN };
    dbo.collection("exercisedetails").find(query).toArray(function(err, result) {
      if (err) throw err;
      if(result.length>0){
      res.render('displayexercisetable', {data: result});
      console.log(result);
       db.close();
      }
      else{
        res.render('displaynoexercises')
      }
      });
  });
 }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }  

});

router.post('/selectexername', function(req, res, next) {
if(req.session.teachersessiondata){ 
  selexercisename = req.body.exercisesel;
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  sellessonname = teachersessiondata.getTeacherCL(teachersessionuniqID);
  teachersessiondata.setTeacherCE(teachersessionuniqID,selexercisename);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  req.session.teachersessiondata = teachersessiondata;

  MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    query = { "lessonname_fk": sellessonname, "exercisename_fk" : selexercisename, "teachername_fk": teacherUN };
    dbo.collection("exercisedetails").find(query).toArray(function(err, result) {
      if (err) throw err;
      if(result.length>0){
      questionnumber = result.length;
      teachersessionuniqID = req.sessionID;
      teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
      teachersessiondata.setTeacherQN(teachersessionuniqID, questionnumber);
      req.session.teachersessiondata = teachersessiondata;
      res.render('exercisetype');
      db.close();
      }
      else{
        questionnumber = 0;
        teachersessionuniqID = req.sessionID;
        teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
        teachersessiondata.setTeacherQN(teachersessionuniqID, questionnumber);
        req.session.teachersessiondata = teachersessiondata;
        res.render('exercisetype');
        db.close();
      }
    });
  });
}else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
}  
});

router.get('/selectexername', function(req, res, next) {
if(req.session.teachersessiondata){ 
  res.render('addexistingexerpg', {categories: categories});
}else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
}  
});


router.post('/display-selected-exercise', function(req, res, next) {
if(req.session.teachersessiondata){  
   selquesid = req.body.temp_storage;
   teachersessionuniqID = req.sessionID;
   teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
   teachersessiondata.setquesID(teachersessionuniqID,selquesid);
   req.session.teachersessiondata = teachersessiondata;

  MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    query = { "_id": ObjectId(selquesid)  };
    dbo.collection("exercisedetails").find(query).toArray(function(err, result) {
      if (err) throw err;
      console.log(result[0].exercisetype);
      if(result[0].exercisetype == 0){
      res.render('edit_displayexercisepage', {data: result, categories: categories});
      console.log(result);
      //db.close();
      }else if(result[0].exercisetype == 1){
       res.render('edit_fillupsexercisepage', {data: result});
      }else if(result[0].exercisetype == 2){
        var imgtemp = result[0].questiontext;
       var textsplit = imgtemp.split("|");
       var answers = result[0].answeroption;
       var ansplit = answers.split("-");
       res.render('edit_matchtext', {data: result, textsplit:textsplit[0], textsplit2:textsplit[1], textsplit3:textsplit[2], textsplit4:textsplit[3], ansopt:ansplit[0], ansopt1:ansplit[1], ansopt2:ansplit[2], ansopt3:ansplit[3] });
      }else if(result[0].exercisetype == 3){
       var imgtemp = result[0].questionimage;
       var imgsplit = imgtemp.split("|");
       var answers = result[0].answeroption;
       var ansplit = answers.split("-");
       res.render('edit_matchonesideimage.jade', {data: result, categories: categories, imgsplit:imgsplit[0], imgsplit2:imgsplit[1], imgsplit3:imgsplit[2], imgsplit4:imgsplit[3], ansopt:ansplit[0], ansopt1:ansplit[1], ansopt2:ansplit[2], ansopt3:ansplit[3] });
      }else if(result[0].exercisetype == 4){
       var imgtemp = result[0].questionimage;
       var imgsplit = imgtemp.split("|");
       var answers = result[0].answeroption;
       var ansplit = answers.split("-");
       res.render('edit_matchingimages.jade', {data: result, categories: categories, imgsplit:imgsplit[0], imgsplit2:imgsplit[1], imgsplit3:imgsplit[2], imgsplit4:imgsplit[3], ansopt:ansplit[0], ansopt1:ansplit[1], ansopt2:ansplit[2], ansopt3:ansplit[3] });
      }
      else{
        res.render('displaynoexercises')
      }
    });
  });
}else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
}  
});

router.get('/display-selected-exercise', function(req, res, next) {
if(req.session.teachersessiondata){  
   //selquesid = req.body.temp_storage;
   teachersessionuniqID = req.sessionID;
   teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  selquesid = teachersessiondata.getquesID(teachersessionuniqID);
	MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    query = { "_id": ObjectId(selquesid)  };
    dbo.collection("exercisedetails").find(query).toArray(function(err, result) {
      if (err) throw err;
      console.log(result[0].exercisetype);
      if(result[0].exercisetype == 0){
      res.render('edit_displayexercisepage', {data: result, categories: categories});
      console.log(result);
      //db.close();
      }else if(result[0].exercisetype == 1){
       res.render('edit_fillupsexercisepage', {data: result});
      }else if(result[0].exercisetype == 2){
        var imgtemp = result[0].questiontext;
       var textsplit = imgtemp.split("|");
       var answers = result[0].answeroption;
       var ansplit = answers.split("-");
       res.render('edit_matchtext', {data: result, textsplit:textsplit[0], textsplit2:textsplit[1], textsplit3:textsplit[2], textsplit4:textsplit[3], ansopt:ansplit[0], ansopt1:ansplit[1], ansopt2:ansplit[2], ansopt3:ansplit[3] });
      }else if(result[0].exercisetype == 3){
       var imgtemp = result[0].questionimage;
       var imgsplit = imgtemp.split("|");
       var answers = result[0].answeroption;
       var ansplit = answers.split("-");
       res.render('edit_matchonesideimage.jade', {data: result, categories: categories, imgsplit:imgsplit[0], imgsplit2:imgsplit[1], imgsplit3:imgsplit[2], imgsplit4:imgsplit[3], ansopt:ansplit[0], ansopt1:ansplit[1], ansopt2:ansplit[2], ansopt3:ansplit[3] });
      }else if(result[0].exercisetype == 4){
       var imgtemp = result[0].questionimage;
       var imgsplit = imgtemp.split("|");
       var answers = result[0].answeroption;
       var ansplit = answers.split("-");
       res.render('edit_matchingimages.jade', {data: result, categories: categories, imgsplit:imgsplit[0], imgsplit2:imgsplit[1], imgsplit3:imgsplit[2], imgsplit4:imgsplit[3], ansopt:ansplit[0], ansopt1:ansplit[1], ansopt2:ansplit[2], ansopt3:ansplit[3] });
      }
      else{
        res.render('displaynoexercises')
      }
    });
  });
/*  MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    query = { "_id": ObjectId(selquesid)  };
    dbo.collection("exercisedetails").find(query).toArray(function(err, result) {
      if (err) throw err;
      if(result.length>0){
      res.render('edit_displayexercisepage', {data: result, categories: categories});
      console.log(result);
      db.close();
      }
      else{
        res.render('displaynoexercises')
      }
    });
  });*/
}else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
}  
});

router.post('/done_editexercise', upload.array('photo[]'), function(req, res, next){
 if(req.session.teachersessiondata){    
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  selquesid = teachersessiondata.getquesID(teachersessionuniqID);
  sellessonname = teachersessiondata.getTeacherCL(teachersessionuniqID);
  selexercisename= teachersessiondata.getTeacherCE(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);

  var questiontext = req.body.filepath;
  var questionimage = req.body.imgpath;
  var option1text = req.body.filepath1;
  var option1image = req.body.imgpath1;
  var option2text = req.body.filepath2;
  var option2image = req.body.imgpath2;
  var option3text = req.body.filepath3;
  var option3image = req.body.imgpath3;
  var option4text = req.body.filepath4;
  var option4image = req.body.imgpath4;
  var answeroption = req.body.answeropt;
  console.log(option4image);
  MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  var dbo = db.db("KaviPLUS");
  myquery = { "_id": ObjectId(selquesid) };
  function myPromise_doneedit() {
        return new Promise((resolve, reject) => {  
        var newvalues = { $set: { questiontext: questiontext, questionimage: questionimage, option1text: option1text, option1image: option1image, option2text: option2text, option2image: option2image, option3text: option3text, option3image: option3image, option4text: option4text, option4image: option4image, answeroption: answeroption } };
        dbo.collection("exercisedetails").updateOne(myquery, newvalues, function(err, res) {
          err
           ? reject(err) 
           : resolve("added");
          console.log("1 document updated");
        });
      });
      };

       var callMyPromise_doneedit = async () => {                    
        var result = await (myPromise_doneedit());
          query = { "lessonname_fk": sellessonname, "exercisename_fk" : selexercisename, "teachername_fk": teacherUN };
          dbo.collection("exercisedetails").find(query).toArray(function(err, result) {
            if (err) throw err;
            if(result.length>0){
            res.render('displayexercisetable', {data: result});
            console.log(result);
            db.close();
            }
            else{
              res.render('displaynoexercises')
            }
          });
          return result;
      };
 
      callMyPromise_doneedit().then(function(result) {
          //db.close();
       });
  });
 }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 } 
});

router.post('/bck_editmatchingimages', upload.array('photo[]'), function(req, res, next){
  if(req.session.teachersessiondata){    
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  sellessonname = teachersessiondata.getTeacherCL(teachersessionuniqID);
  selexercisename= teachersessiondata.getTeacherCE(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    MongoClient.connect(url, function(err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
          query = { "lessonname_fk": sellessonname, "exercisename_fk" : selexercisename, "teachername_fk": teacherUN };
          dbo.collection("exercisedetails").find(query).toArray(function(err, result) {
            if (err) throw err;
            if(result.length>0){
            res.render('displayexercisetable', {data: result});
            console.log(result);
            db.close();
            }
          });
        });
  }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/bck_editonesideimg', upload.array('photo[]'), function(req, res, next){
  if(req.session.teachersessiondata){    
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  sellessonname = teachersessiondata.getTeacherCL(teachersessionuniqID);
  selexercisename= teachersessiondata.getTeacherCE(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    MongoClient.connect(url, function(err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
          query = { "lessonname_fk": sellessonname, "exercisename_fk" : selexercisename, "teachername_fk": teacherUN };
          dbo.collection("exercisedetails").find(query).toArray(function(err, result) {
            if (err) throw err;
            if(result.length>0){
            res.render('displayexercisetable', {data: result});
            console.log(result);
            db.close();
            }
          });
        });
  }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/bck_editmatchtext', upload.array('photo[]'), function(req, res, next){
  if(req.session.teachersessiondata){    
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  sellessonname = teachersessiondata.getTeacherCL(teachersessionuniqID);
  selexercisename= teachersessiondata.getTeacherCE(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    MongoClient.connect(url, function(err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
          query = { "lessonname_fk": sellessonname, "exercisename_fk" : selexercisename, "teachername_fk": teacherUN };
          dbo.collection("exercisedetails").find(query).toArray(function(err, result) {
            if (err) throw err;
            if(result.length>0){
            res.render('displayexercisetable', {data: result});
            console.log(result);
            db.close();
            }
          });
        });
  }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/bck_editfillups', upload.array('photo[]'), function(req, res, next){
  if(req.session.teachersessiondata){    
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  sellessonname = teachersessiondata.getTeacherCL(teachersessionuniqID);
  selexercisename= teachersessiondata.getTeacherCE(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    MongoClient.connect(url, function(err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
          query = { "lessonname_fk": sellessonname, "exercisename_fk" : selexercisename, "teachername_fk": teacherUN };
          dbo.collection("exercisedetails").find(query).toArray(function(err, result) {
            if (err) throw err;
            if(result.length>0){
            res.render('displayexercisetable', {data: result});
            console.log(result);
            db.close();
            }
          });
        });
  }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/done_editfillups', upload.array('photo[]'), function(req, res, next){
 if(req.session.teachersessiondata){    
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  selquesid = teachersessiondata.getquesID(teachersessionuniqID);
  sellessonname = teachersessiondata.getTeacherCL(teachersessionuniqID);
  selexercisename= teachersessiondata.getTeacherCE(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);

  var questiontext = req.body.questext;
  var questionimage = req.body.imgpath;
  var option1text = req.body.opt1text;
  var option1image = req.body.imgpath1;
  var option2text = req.body.opt2text;
  var option2image = req.body.imgpath2;
  var option3text = req.body.opt3text;
  var option3image = req.body.imgpath3;
  var option4text = req.body.opt4text;
  var option4image = req.body.imgpath4;
  var answeroption = req.body.fillupsansweropt;
  console.log(option4image);
  MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  var dbo = db.db("KaviPLUS");
  myquery = { "_id": ObjectId(selquesid) };
  function myPromise_doneeditfillups() {
        return new Promise((resolve, reject) => {  
        var newvalues = { $set: { questiontext: questiontext, option1text: option1text, option2text: option2text, option3text: option3text, option4text: option4text, answeroption: answeroption } };
        dbo.collection("exercisedetails").updateOne(myquery, newvalues, function(err, res) {
          err
           ? reject(err) 
           : resolve("added");
          console.log("1 document updated");
        });
      });
      };

       var callMyPromise_doneeditfillups = async () => {                    
        var result = await (myPromise_doneeditfillups());
          query = { "lessonname_fk": sellessonname, "exercisename_fk" : selexercisename, "teachername_fk": teacherUN };
          dbo.collection("exercisedetails").find(query).toArray(function(err, result) {
            if (err) throw err;
            if(result.length>0){
            res.render('displayexercisetable', {data: result});
            console.log(result);
            db.close();
            }
            else{
              res.render('displaynoexercises')
            }
          });
          return result;
      };
 
      callMyPromise_doneeditfillups().then(function(result) {
          //db.close();
       });
  });
 }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 } 
});

router.post('/done_matchingimages', upload.array('photo[]'), function(req, res, next){
 if(req.session.teachersessiondata){    
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  selquesid = teachersessiondata.getquesID(teachersessionuniqID);
  sellessonname = teachersessiondata.getTeacherCL(teachersessionuniqID);
  selexercisename= teachersessiondata.getTeacherCE(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);

  var questiontext = '';
  var questionimage = req.body.imgpath + "|" + req.body.imgpath1 + "|" + req.body.imgpath2 + "|" + req.body.imgpath3;
  var option1text = '';
  var option1image = req.body.imgpath4;
  var option2text = '';
  var option2image = req.body.imgpath5;
  var option3text = '';
  var option3image = req.body.imgpath6;
  var option4text = '';
  var option4image = req.body.imgpath7;
  var answeroption = req.body.bothsideimageansweropt;
  var answercombined = req.body.bothsideimageansweropt;


  console.log(option4image);
  MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  var dbo = db.db("KaviPLUS");
  myquery = { "_id": ObjectId(selquesid) };
  function myPromise_doneeditimgs() {
        return new Promise((resolve, reject) => {  
        var newvalues = { $set: { questionimage: questionimage, option1image: option1image, option2image: option2image, option3image: option3image, option4image: option4image, answeroption: answeroption } };
        dbo.collection("exercisedetails").updateOne(myquery, newvalues, function(err, res) {
          err
           ? reject(err) 
           : resolve("added");
          console.log("1 document updated");
        });
      });
      };

       var callMyPromise_doneeditimgs = async () => {                    
        var result = await (myPromise_doneeditimgs());
          query = { "lessonname_fk": sellessonname, "exercisename_fk" : selexercisename, "teachername_fk": teacherUN };
          dbo.collection("exercisedetails").find(query).toArray(function(err, result) {
            if (err) throw err;
            if(result.length>0){
            res.render('displayexercisetable', {data: result});
            console.log(result);
            db.close();
            }
            else{
              res.render('displaynoexercises')
            }
          });
          return result;
      };
 
      callMyPromise_doneeditimgs().then(function(result) {
          //db.close();
       });
  });
 }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 } 
});

router.post('/done_editsideimage', upload.array('photo[]'), function(req, res, next){
 if(req.session.teachersessiondata){    
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  selquesid = teachersessiondata.getquesID(teachersessionuniqID);
  sellessonname = teachersessiondata.getTeacherCL(teachersessionuniqID);
  selexercisename= teachersessiondata.getTeacherCE(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);

  var questiontext = '';
  var questionimage = req.body.imgpath + "|" + req.body.imgpath1 + "|" + req.body.imgpath2 + "|" + req.body.imgpath3;
  var option1text = req.body.opt1text;
  var option1image = '';
  var option2text = req.body.opt2text;
  var option2image = '';
  var option3text = req.body.opt3text;
  var option3image = '';
  var option4text = req.body.opt4text;
  var option4image = '';
  var answeroption = req.body.onesideimageansweropt;
  var answercombined = req.body.onesideimageansweropt;


  console.log(option4image);
  MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  var dbo = db.db("KaviPLUS");
  myquery = { "_id": ObjectId(selquesid) };
  function myPromise_doneedit() {
        return new Promise((resolve, reject) => {  
        var newvalues = { $set: { questionimage: questionimage, option1text: option1text, option2text: option2text, option3text: option3text, option4text: option4text, answeroption: answeroption } };
        dbo.collection("exercisedetails").updateOne(myquery, newvalues, function(err, res) {
          err
           ? reject(err) 
           : resolve("added");
          console.log("1 document updated");
        });
      });
      };

       var callMyPromise_doneedit = async () => {                    
        var result = await (myPromise_doneedit());
          query = { "lessonname_fk": sellessonname, "exercisename_fk" : selexercisename, "teachername_fk": teacherUN };
          dbo.collection("exercisedetails").find(query).toArray(function(err, result) {
            if (err) throw err;
            if(result.length>0){
            res.render('displayexercisetable', {data: result});
            console.log(result);
            db.close();
            }
            else{
              res.render('displaynoexercises')
            }
          });
          return result;
      };
 
      callMyPromise_doneedit().then(function(result) {
          //db.close();
       });
  });
 }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 } 
});


router.post('/delete_exercisepage', function(req, res){ // Prabha to check
if(req.session.teachersessiondata){  
    selquesid=req.body.temp_storage;
    selquesnumber=req.body.temp2_storage;
    var rows_exercount = req.body.rows_exercount;
    deleteexeridarr = selquesid.split(',');
    deletequesnumarr = selquesnumber.split(',');
    var finalpagenumber = Math.max.apply(null, deletequesnumarr);
     console.log(deleteexeridarr);
    MongoClient.connect(url, function(err, db) {
        if (err) throw err;
        var dbo = db.db("KaviPLUS");       
        teachersessionuniqID = req.sessionID;
        teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
        teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
        lessonname_fk = teachersessiondata.getTeacherCL(teachersessionuniqID);
        exercisename_fk = teachersessiondata.getTeacherCE(teachersessionuniqID);
       console.log(lessonname_fk);
        myquery2 = {"lessonname_fk": lessonname_fk, "exercisename_fk": exercisename_fk, "teachername_fk": teacherUN}
          if(rows_exercount==2){
          dbo.collection("exerciseresults").find(myquery2).toArray(function(err, result) {
          if (err) throw err;
            if(result.length>0){
              exercise_attendflag = 1;
              query = {"teachername_fk": teacherUN };
               dbo.collection("lessonmasters").find(query).toArray(function(err, result) {
                if (err) throw err;
                 res.render('editdeleteexercise', {data: result, exercise_attendflag: exercise_attendflag});
                 console.log(result);
                db.close();  
              });
            }else{              
               exercise_attendflag = 0;
               myquery = { "lessonname_fk": lessonname_fk, "exercisename": exercisename_fk, "teachername_fk": teacherUN };
               query = { "_id": ObjectId(selquesid) };
                dbo.collection("exercisedetails").deleteOne(query, function(err, obj) {
                if (err) throw err;
                 console.log("1 document deleted");
                });
                dbo.collection("exercisemasters").deleteOne(myquery, function(err, obj) {
                if (err) throw err;
                 console.log("1 document deleted");
                });
                myquery2 = { "lessonname" : lessonname_fk, "teachername_fk": teacherUN };
                dbo.collection("lessonmasters").find(myquery2).toArray(function(err, result) {
                  if (err) throw err;
                   res.render('editdeleteexercise', {data: result, exercise_attendflag: exercise_attendflag});
                   console.log(result);
                  db.close();    
                }); 
            }
            });   
          }else{
              exercise_attendflag = 0;
              const forLoop = async _ => {
              console.log('Start');
              for (let index = 0; index < deleteexeridarr.length; index++) {
                const fruit = deleteexeridarr[index];
                console.log(deleteexeridarr[index]);
                  query = { "_id": ObjectId(deleteexeridarr[index]) };
                  const deletestatus = await myPromise();

                function myPromise() {
                   return new Promise((resolve, reject) => {                      
                      dbo.collection("exercisedetails").deleteOne(query, function(err, obj) {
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
              return("done");
            }

            var callMyPromise = async () => {          
              var result = await (forLoop());
              var temp_quesnum = 0;
              myquery = {"lessonname_fk": lessonname_fk, "exercisename_fk": exercisename_fk, "teachername_fk": teacherUN };
                  dbo.collection("exercisedetails").find(myquery).toArray(function(err, result) {
                    if (err) throw err;
                    const forLoop1 = async _ => {
                      console.log('Starts');
                      for(k=0;k<result.length;k++){
                          temp_quesnum = temp_quesnum + 1;
                          temp_objid = result[k]._id;
                          myquery2 = { "_id": ObjectId(temp_objid) };
                          var newvalues =  {$set: { "questionnumber": parseInt(temp_quesnum)}};
                          const updatestatus = await myPromise1();
                          function myPromise1() {
                            return new Promise((resolve, reject) => { 
                            dbo.collection("exercisedetails").updateOne(myquery2, newvalues, function(err, res) {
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
                    query = { lessonname_fk: lessonname_fk, exercisename_fk: exercisename_fk, teachername_fk: teacherUN };
                      dbo.collection("exercisedetails").find(query).toArray(function(err, result) {
                        if (err) throw err;
                        if(result.length>0){
                        req.flash('success', 'successfully deleted exercise page');
                        res.render('displayexercisetable', {data: result});
                        console.log(result);
                        db.close();
                        }
                      });
                  });
                };            
            };

            callMyPromise().then(function(result) {
             //var result = await (forLoop1());
            });
           }
        });
     
 

}else{
  req.flash('error', 'Session Expired, Please Login again');
  res.redirect('/');
}
});

router.post('/bck_exercise', function(req, res, next) {
res.render('signin');
});

router.get('/bck_exercise', function(req, res, next) {
res.render('signin');
});

router.post('/exername_back', function(req, res, next) {
  res.render('signin');
});

router.get('/exername_back', function(req, res, next) {
  res.render('signin');
});

router.post('/selexernames_back', function(req, res, next) {
  res.render('signin');
});

router.get('/selexernames_back', function(req, res, next) {
  res.render('signin');
});

router.get('/savenxt_exercise', upload.array('photo[]'), function(req, res, next){
    res.render('addexercisepage_a', {categories: categories});

});

router.post('/fillups-page', upload.array('photo[]'), function(req, res, next){
if(req.session.teachersessiondata){ 
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  questionnumber = teachersessiondata.getTeacherQN(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  questionnumber = questionnumber + 1;
  teachersessiondata.setTeacherQN(teachersessionuniqID, questionnumber);
  req.session.teachersessiondata = teachersessiondata;

  var lessonname_fk = req.body.pagename;
  var exercisename_fk = req.body.exercisename;
  var exercisetype = 1;
  var questiontext = req.body.questext;
  var questionimage = '';
  var option1text = req.body.opt1text;
  var option1image = '';
  var option2text = req.body.opt2text;
  var option2image = '';
  var option3text = req.body.opt3text;
  var option3image = '';
  var option4text = req.body.opt4text;
  var option4image = '';
  var answeroption = req.body.fillupsansweropt;
 
  function myPromise_fillupsavenxt() {
    return new Promise((resolve, reject) => {   
      var newExercisedetail = new Exercisedetail({
        exercisename_fk: exercisename_fk,
        lessonname_fk: lessonname_fk,
        exercisetype: exercisetype,
        questiontext: questiontext,
        questionimage: questionimage,
        option1text: option1text,
        option1image: option1image,
        option2text: option2text,
        option2image: option2image,
        option3text: option3text,
        option3image: option3image,
        option4text: option4text,
        option4image: option4image,
        questionnumber: questionnumber,
        answeroption: answeroption,
        teachername_fk: teacherUN
      });

      Exercisedetail.createExercisedetail(newExercisedetail, function(err, user){
          err
           ? reject(err) 
           : resolve("added");
        console.log(user);
      });
    });
  };

    var callMyPromise_fillupsavenxt = async () => {                    
        var result = await (myPromise_fillupsavenxt());
        req.flash('success', 'Successfully added the question');
        res.render('fillups');

        return result;
    };

    callMyPromise_fillupsavenxt().then(function(result) {
          //db.close();
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 } 
});

router.post('/done_editmatchtext', upload.array('photo[]'), function(req, res, next){
if(req.session.teachersessiondata){ 
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  selquesid = teachersessiondata.getquesID(teachersessionuniqID);
  sellessonname = teachersessiondata.getTeacherCL(teachersessionuniqID);
  selexercisename= teachersessiondata.getTeacherCE(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  req.session.teachersessiondata = teachersessiondata;

  var questiontext = req.body.ques1text + "|" + req.body.ques2text + "|" + req.body.ques3text + "|" + req.body.ques4text;
  var questionimage = '';
  var option1text = req.body.opt1text;
  var option1image = '';
  var option2text = req.body.opt2text;
  var option2image = '';
  var option3text = req.body.opt3text;
  var option3image = '';
  var option4text = req.body.opt4text;
  var option4image = '';
  var answeroption = req.body.matchansweropt;
  var answercombined = req.body.matchansweropt;


  console.log(option4image);
  MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  var dbo = db.db("KaviPLUS");
  myquery = { "_id": ObjectId(selquesid) };
  function myPromise_doneeditmatch() {
        return new Promise((resolve, reject) => {  
        var newvalues = { $set: { questiontext: questiontext, option1text: option1text, option2text: option2text, option3text: option3text, option4text: option4text, answeroption: answercombined } };
        dbo.collection("exercisedetails").updateOne(myquery, newvalues, function(err, res) {
          err
           ? reject(err) 
           : resolve("added");
          console.log("1 document updated");
        });
      });
      };

       var callMyPromise_doneeditmatch = async () => {                    
        var result = await (myPromise_doneeditmatch());
          query = { "lessonname_fk": sellessonname, "exercisename_fk" : selexercisename, "teachername_fk": teacherUN };
          dbo.collection("exercisedetails").find(query).toArray(function(err, result) {
            if (err) throw err;
            if(result.length>0){
            res.render('displayexercisetable', {data: result});
            console.log(result);
            db.close();
            }
            else{
              res.render('displaynoexercises')
            }
          });
          return result;
      };
 
      callMyPromise_doneeditmatch().then(function(result) {
          //db.close();
       });
  });
 }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 } 
});

router.post('/matchtext-page', upload.array('photo[]'), function(req, res, next){
if(req.session.teachersessiondata){ 
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  questionnumber = teachersessiondata.getTeacherQN(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  questionnumber = questionnumber + 1;
  teachersessiondata.setTeacherQN(teachersessionuniqID, questionnumber);
  req.session.teachersessiondata = teachersessiondata;

  var lessonname_fk = req.body.pagename;
  var exercisename_fk = req.body.exercisename;
  var exercisetype = 2;
  var questiontext = req.body.ques1text + "|" +  req.body.ques2text + "|" + req.body.ques3text + "|" + req.body.ques4text;
  var questionimage = '';
  var option1text = req.body.opt1text;
  var option1image = '';
  var option2text = req.body.opt2text;
  var option2image = '';
  var option3text = req.body.opt3text;
  var option3image = '';
  var option4text = req.body.opt4text;
  var option4image = '';
  var answeroption = req.body.matchansweropt;
 
  function myPromise_matchsavenxt() {
    return new Promise((resolve, reject) => {   
      var newExercisedetail = new Exercisedetail({
        exercisename_fk: exercisename_fk,
        lessonname_fk: lessonname_fk,
        exercisetype: exercisetype,
        questiontext: questiontext,
        questionimage: questionimage,
        option1text: option1text,
        option1image: option1image,
        option2text: option2text,
        option2image: option2image,
        option3text: option3text,
        option3image: option3image,
        option4text: option4text,
        option4image: option4image,
        questionnumber: questionnumber,
        answeroption: answeroption,
        teachername_fk: teacherUN
      });

      Exercisedetail.createExercisedetail(newExercisedetail, function(err, user){
          err
           ? reject(err) 
           : resolve("added");
        console.log(user);
      });
    });
  };

    var callMyPromise_matchsavenxt = async () => {                    
        var result = await (myPromise_matchsavenxt());
        req.flash('success', 'Successfully added the question');
        res.render('matchwithtext');

        return result;
    };

    callMyPromise_matchsavenxt().then(function(result) {
          //db.close();
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 } 
});

router.post('/matchtextchange', upload.array('photo[]'), function(req, res, next){
if(req.session.teachersessiondata){ 
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  questionnumber = teachersessiondata.getTeacherQN(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  questionnumber = questionnumber + 1;
  teachersessiondata.setTeacherQN(teachersessionuniqID, questionnumber);
  req.session.teachersessiondata = teachersessiondata;
console.log(req.body.ques1text);
  var lessonname_fk = req.body.pagename;
  var exercisename_fk = req.body.exercisename;
  var exercisetype = 2;
  var questiontext = req.body.ques1text + "|" +  req.body.ques2text + "|" + req.body.ques3text + "|" + req.body.ques4text;
  var questionimage = '';
  var option1text = req.body.opt1text;
  var option1image = '';
  var option2text = req.body.opt2text;
  var option2image = '';
  var option3text = req.body.opt3text;
  var option3image = '';
  var option4text = req.body.opt4text;
  var option4image = '';
  var answeroption = req.body.matchansweropt;
  //var answercombined = req.body.matchansweropt;
 
  function myPromise_matchchange() {
    return new Promise((resolve, reject) => {   
      var newExercisedetail = new Exercisedetail({
        exercisename_fk: exercisename_fk,
        lessonname_fk: lessonname_fk,
        exercisetype: exercisetype,
        questiontext: questiontext,
        questionimage: questionimage,
        option1text: option1text,
        option1image: option1image,
        option2text: option2text,
        option2image: option2image,
        option3text: option3text,
        option3image: option3image,
        option4text: option4text,
        option4image: option4image,
        questionnumber: questionnumber,
        answeroption: answeroption,
        teachername_fk: teacherUN
      });

      Exercisedetail.createExercisedetail(newExercisedetail, function(err, user){
          err
           ? reject(err) 
           : resolve("added");
        console.log(user);
      });
    });
  };

    var callMyPromise_matchchange = async () => {                    
        var result = await (myPromise_matchchange());
       //req.flash('success', 'Successfully added the question');
        res.render('exercisetype');

        return result;
    };

    callMyPromise_matchchange().then(function(result) {
          //db.close();
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 } 
});

router.post('/matchtext-done', upload.array('photo[]'), function(req, res, next){
if(req.session.teachersessiondata){ 
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  questionnumber = teachersessiondata.getTeacherQN(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  questionnumber = questionnumber + 1;
  teachersessiondata.setTeacherQN(teachersessionuniqID, questionnumber);
  req.session.teachersessiondata = teachersessiondata;
  console.log(req.body.ques1text);
  var lessonname_fk = req.body.pagename;
  var exercisename_fk = req.body.exercisename;
  var exercisetype = 2;
  var questiontext = req.body.ques1text + "|" +  req.body.ques2text + "|" + req.body.ques3text + "|" + req.body.ques4text;
  var questionimage = '';
  var option1text = req.body.opt1text;
  var option1image = '';
  var option2text = req.body.opt2text;
  var option2image = '';
  var option3text = req.body.opt3text;
  var option3image = '';
  var option4text = req.body.opt4text;
  var option4image = '';
  var answeroption = req.body.matchansweropt;
 
  function myPromise_matchdone() {
    return new Promise((resolve, reject) => {   
      var newExercisedetail = new Exercisedetail({
        exercisename_fk: exercisename_fk,
        lessonname_fk: lessonname_fk,
        exercisetype: exercisetype,
        questiontext: questiontext,
        questionimage: questionimage,
        option1text: option1text,
        option1image: option1image,
        option2text: option2text,
        option2image: option2image,
        option3text: option3text,
        option3image: option3image,
        option4text: option4text,
        option4image: option4image,
        questionnumber: questionnumber,
        answeroption: answeroption,
        teachername_fk: teacherUN
      });

      Exercisedetail.createExercisedetail(newExercisedetail, function(err, user){
          err
           ? reject(err) 
           : resolve("added");
        console.log(user);
      });
    });
  };

    var callMyPromise_matchdone = async () => {                    
        var result = await (myPromise_matchdone());
       //req.flash('success', 'Successfully added the question');
        res.render('signin');

        return result;
    };

    callMyPromise_matchdone().then(function(result) {
          //db.close();
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 } 
});

router.post('/clear_matchtext', function(req, res, next) {
  res.render('matchwithtext');
});

router.post('/bck_matchtext', function(req, res, next) {
  res.render('signin');
});

router.post('/onesideimage', upload.array('photo[]'), function(req, res, next){
if(req.session.teachersessiondata){ 
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  questionnumber = teachersessiondata.getTeacherQN(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  questionnumber = questionnumber + 1;
  teachersessiondata.setTeacherQN(teachersessionuniqID, questionnumber);
  req.session.teachersessiondata = teachersessiondata;

  var lessonname_fk = req.body.pagename;
  var exercisename_fk = req.body.exercisename;
  var exercisetype = 3;
  var questiontext = '';
  var questionimage = req.body.imgpath + "|" + req.body.imgpath1 + "|" + req.body.imgpath2 + "|" + req.body.imgpath3;
  var option1text = req.body.opt1text;
  var option1image = '';
  var option2text = req.body.opt2text;
  var option2image = '';
  var option3text = req.body.opt3text;
  var option3image = '';
  var option4text = req.body.opt4text;
  var option4image = '';
  var answeroption = req.body.onesideimageansweropt;
 
  function myPromise_onesideimgsavenxt() {
    return new Promise((resolve, reject) => {   
      var newExercisedetail = new Exercisedetail({
        exercisename_fk: exercisename_fk,
        lessonname_fk: lessonname_fk,
        exercisetype: exercisetype,
        questiontext: questiontext,
        questionimage: questionimage,
        option1text: option1text,
        option1image: option1image,
        option2text: option2text,
        option2image: option2image,
        option3text: option3text,
        option3image: option3image,
        option4text: option4text,
        option4image: option4image,
        questionnumber: questionnumber,
        answeroption: answeroption,
        teachername_fk: teacherUN
      });

      Exercisedetail.createExercisedetail(newExercisedetail, function(err, user){
          err
           ? reject(err) 
           : resolve("added");
        console.log(user);
      });
    });
  };

    var callMyPromise_onesideimgsavenxt = async () => {                    
        var result = await (myPromise_onesideimgsavenxt());
        req.flash('success', 'Successfully added the question');
        res.render('matchonesideimage', {categories: categories});

        return result;
    };

    callMyPromise_onesideimgsavenxt().then(function(result) {
          //db.close();
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 } 
});

router.post('/onesideimagechange', upload.array('photo[]'), function(req, res, next){
if(req.session.teachersessiondata){ 
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  questionnumber = teachersessiondata.getTeacherQN(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  questionnumber = questionnumber + 1;
  teachersessiondata.setTeacherQN(teachersessionuniqID, questionnumber);
  req.session.teachersessiondata = teachersessiondata;

  var lessonname_fk = req.body.pagename;
  var exercisename_fk = req.body.exercisename;
  var exercisetype = 3;
  var questiontext = '';
  var questionimage = req.body.imgpath + "|" + req.body.imgpath1 + "|" + req.body.imgpath2 + "|" + req.body.imgpath3;
  var option1text = req.body.opt1text;
  var option1image = '';
  var option2text = req.body.opt2text;
  var option2image = '';
  var option3text = req.body.opt3text;
  var option3image = '';
  var option4text = req.body.opt4text;
  var option4image = '';
  var answeroption = req.body.onesideimageansweropt;
  var answercombined = req.body.onesideimageansweropt;
 
  function myPromise_onesideimgchange() {
    return new Promise((resolve, reject) => {   
      var newExercisedetail = new Exercisedetail({
        exercisename_fk: exercisename_fk,
        lessonname_fk: lessonname_fk,
        exercisetype: exercisetype,
        questiontext: questiontext,
        questionimage: questionimage,
        option1text: option1text,
        option1image: option1image,
        option2text: option2text,
        option2image: option2image,
        option3text: option3text,
        option3image: option3image,
        option4text: option4text,
        option4image: option4image,
        questionnumber: questionnumber,
        answeroption: answeroption,
        teachername_fk: teacherUN
      });

      Exercisedetail.createExercisedetail(newExercisedetail, function(err, user){
          err
           ? reject(err) 
           : resolve("added");
        console.log(user);
      });
    });
  };

    var callMyPromise_onesideimgchange = async () => {                    
        var result = await (myPromise_onesideimgchange());
        req.flash('success', 'Successfully added the question');
        res.render('exercisetype');

        return result;
    };

    callMyPromise_onesideimgchange().then(function(result) {
          //db.close();
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 } 
});

router.post('/onesideimage-done', upload.array('photo[]'), function(req, res, next){
if(req.session.teachersessiondata){ 
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  questionnumber = teachersessiondata.getTeacherQN(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  questionnumber = questionnumber + 1;
  teachersessiondata.setTeacherQN(teachersessionuniqID, questionnumber);
  req.session.teachersessiondata = teachersessiondata;

  var lessonname_fk = req.body.pagename;
  var exercisename_fk = req.body.exercisename;
  var exercisetype = 3;
  var questiontext = '';
  var questionimage = req.body.imgpath + "|" + req.body.imgpath1 + "|" + req.body.imgpath2 + "|" + req.body.imgpath3;
  var option1text = req.body.opt1text;
  var option1image = '';
  var option2text = req.body.opt2text;
  var option2image = '';
  var option3text = req.body.opt3text;
  var option3image = '';
  var option4text = req.body.opt4text;
  var option4image = '';
  var answeroption = req.body.onesideimageansweropt;
 
  var answercombined = req.body.onesideimageansweropt;
 
  function myPromise_onesideimgdone() {
    return new Promise((resolve, reject) => {   
      var newExercisedetail = new Exercisedetail({
        exercisename_fk: exercisename_fk,
        lessonname_fk: lessonname_fk,
        exercisetype: exercisetype,
        questiontext: questiontext,
        questionimage: questionimage,
        option1text: option1text,
        option1image: option1image,
        option2text: option2text,
        option2image: option2image,
        option3text: option3text,
        option3image: option3image,
        option4text: option4text,
        option4image: option4image,
        questionnumber: questionnumber,
        answeroption: answeroption,
        teachername_fk: teacherUN
      });

      Exercisedetail.createExercisedetail(newExercisedetail, function(err, user){
          err
           ? reject(err) 
           : resolve("added");
        console.log(user);
      });
    });
  };

    var callMyPromise_onesideimgdone = async () => {                    
        var result = await (myPromise_onesideimgdone());
        req.flash('success', 'Successfully added the question');
        res.render('signin');

        return result;
    };

    callMyPromise_onesideimgdone().then(function(result) {
          //db.close();
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 } 
});

router.post('/clear_onesideimage', function(req, res, next) {
  res.render('matchonesideimage', {categories: categories});
});

router.post('/bck_onesideimage', function(req, res, next) {
  res.render('matchonesideimage', {categories: categories});
});

router.post('/bothsideimage', upload.array('photo[]'), function(req, res, next){
if(req.session.teachersessiondata){ 
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  questionnumber = teachersessiondata.getTeacherQN(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  questionnumber = questionnumber + 1;
  teachersessiondata.setTeacherQN(teachersessionuniqID, questionnumber);
  req.session.teachersessiondata = teachersessiondata;

  var lessonname_fk = req.body.pagename;
  var exercisename_fk = req.body.exercisename;
  var exercisetype = 4;
  var questiontext = '';
  var questionimage = req.body.imgpath + "|" + req.body.imgpath1 + "|" + req.body.imgpath2 + "|" + req.body.imgpath3;
  var option1text = '';
  var option1image = req.body.imgpath4;
  var option2text = '';
  var option2image = req.body.imgpath5;
  var option3text = '';
  var option3image = req.body.imgpath6;
  var option4text = '';
  var option4image = req.body.imgpath7;
  var answeroption = req.body.bothsideimageansweropt;
  var answercombined = req.body.bothsideimageansweropt;
 
  function myPromise_bothsideimgsavenxt() {
    return new Promise((resolve, reject) => {   
      var newExercisedetail = new Exercisedetail({
        exercisename_fk: exercisename_fk,
        lessonname_fk: lessonname_fk,
        exercisetype: exercisetype,
        questiontext: questiontext,
        questionimage: questionimage,
        option1text: option1text,
        option1image: option1image,
        option2text: option2text,
        option2image: option2image,
        option3text: option3text,
        option3image: option3image,
        option4text: option4text,
        option4image: option4image,
        questionnumber: questionnumber,
        answeroption: answeroption,
        teachername_fk: teacherUN
      });

      Exercisedetail.createExercisedetail(newExercisedetail, function(err, user){
          err
           ? reject(err) 
           : resolve("added");
        console.log(user);
      });
    });
  };

    var callMyPromise_bothsideimgsavenxt = async () => {                    
        var result = await (myPromise_bothsideimgsavenxt());
        req.flash('success', 'Successfully added the question');
        res.render('matchingimages', {categories: categories});

        return result;
    };

    callMyPromise_bothsideimgsavenxt().then(function(result) {
          //db.close();
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 } 
});

router.post('/bothsideimage-done', upload.array('photo[]'), function(req, res, next){
if(req.session.teachersessiondata){ 
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  questionnumber = teachersessiondata.getTeacherQN(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  questionnumber = questionnumber + 1;
  teachersessiondata.setTeacherQN(teachersessionuniqID, questionnumber);
  req.session.teachersessiondata = teachersessiondata;

  var lessonname_fk = req.body.pagename;
  var exercisename_fk = req.body.exercisename;
  var exercisetype = 4;
  var questiontext = '';
  var questionimage = req.body.imgpath + "|" + req.body.imgpath1 + "|" + req.body.imgpath2 + "|" + req.body.imgpath3;
  var option1text = '';
  var option1image = req.body.imgpath4;
  var option2text = '';
  var option2image = req.body.imgpath5;
  var option3text = '';
  var option3image = req.body.imgpath6;
  var option4text = '';
  var option4image = req.body.imgpath7;
  var answeroption = req.body.bothsideimageansweropt;
  var answercombined = req.body.bothsideimageansweropt;
 
  function myPromise_bothsideimgdone() {
    return new Promise((resolve, reject) => {   
      var newExercisedetail = new Exercisedetail({
        exercisename_fk: exercisename_fk,
        lessonname_fk: lessonname_fk,
        exercisetype: exercisetype,
        questiontext: questiontext,
        questionimage: questionimage,
        option1text: option1text,
        option1image: option1image,
        option2text: option2text,
        option2image: option2image,
        option3text: option3text,
        option3image: option3image,
        option4text: option4text,
        option4image: option4image,
        questionnumber: questionnumber,
        answeroption: answeroption,
        teachername_fk: teacherUN
      });

      Exercisedetail.createExercisedetail(newExercisedetail, function(err, user){
          err
           ? reject(err) 
           : resolve("added");
        console.log(user);
      });
    });
  };

    var callMyPromise_bothsideimgdone = async () => {                    
        var result = await (myPromise_bothsideimgdone());
        req.flash('success', 'Successfully added the question');
        res.render('signin');

        return result;
    };

    callMyPromise_bothsideimgdone().then(function(result) {
          //db.close();
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 } 
});

router.post('/bothsideimagechange', upload.array('photo[]'), function(req, res, next){
if(req.session.teachersessiondata){ 
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  questionnumber = teachersessiondata.getTeacherQN(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  questionnumber = questionnumber + 1;
  teachersessiondata.setTeacherQN(teachersessionuniqID, questionnumber);
  req.session.teachersessiondata = teachersessiondata;

  var lessonname_fk = req.body.pagename;
  var exercisename_fk = req.body.exercisename;
  var exercisetype = 4;
  var questiontext = '';
  var questionimage = req.body.imgpath + "|" + req.body.imgpath1 + "|" + req.body.imgpath2 + "|" + req.body.imgpath3;
  var option1text = '';
  var option1image = req.body.imgpath4;
  var option2text = '';
  var option2image = req.body.imgpath5;
  var option3text = '';
  var option3image = req.body.imgpath6;
  var option4text = '';
  var option4image = req.body.imgpath7;
  var answeroption = req.body.bothsideimageansweropt;
 
  function myPromise_bothsideimgchange() {
    return new Promise((resolve, reject) => {   
      var newExercisedetail = new Exercisedetail({
        exercisename_fk: exercisename_fk,
        lessonname_fk: lessonname_fk,
        exercisetype: exercisetype,
        questiontext: questiontext,
        questionimage: questionimage,
        option1text: option1text,
        option1image: option1image,
        option2text: option2text,
        option2image: option2image,
        option3text: option3text,
        option3image: option3image,
        option4text: option4text,
        option4image: option4image,
        questionnumber: questionnumber,
        answeroption: answeroption,
        teachername_fk: teacherUN
      });

      Exercisedetail.createExercisedetail(newExercisedetail, function(err, user){
          err
           ? reject(err) 
           : resolve("added");
        console.log(user);
      });
    });
  };

    var callMyPromise_bothsideimgchange = async () => {                    
        var result = await (myPromise_bothsideimgchange());
        req.flash('success', 'Successfully added the question');
        res.render('exercisetype');

        return result;
    };

    callMyPromise_bothsideimgchange().then(function(result) {
          //db.close();
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 } 
});

router.post('/clear_image', function(req, res, next) {
  res.render('matchingimages', {categories: categories});
});

router.post('/bck_image', function(req, res, next) {
  res.render('signin');
});

router.post('/fillupschange', upload.array('photo[]'), function(req, res, next){
if(req.session.teachersessiondata){ 
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  questionnumber = teachersessiondata.getTeacherQN(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  questionnumber = questionnumber + 1;
  teachersessiondata.setTeacherQN(teachersessionuniqID, questionnumber);
  req.session.teachersessiondata = teachersessiondata;

  var lessonname_fk = req.body.pagename;
  var exercisename_fk = req.body.exercisename;
  var exercisetype = 1;
  var questiontext = req.body.questext;
  var questionimage = '';
  var option1text = req.body.opt1text;
  var option1image = '';
  var option2text = req.body.opt2text;
  var option2image = '';
  var option3text = req.body.opt3text;
  var option3image = '';
  var option4text = req.body.opt4text;
  var option4image = '';
  var answeroption = req.body.fillupsansweropt;
 
  function myPromise_fillupchangenxt() {
    return new Promise((resolve, reject) => {   
      var newExercisedetail = new Exercisedetail({
        exercisename_fk: exercisename_fk,
        lessonname_fk: lessonname_fk,
        exercisetype: exercisetype,
        questiontext: questiontext,
        questionimage: questionimage,
        option1text: option1text,
        option1image: option1image,
        option2text: option2text,
        option2image: option2image,
        option3text: option3text,
        option3image: option3image,
        option4text: option4text,
        option4image: option4image,
        questionnumber: questionnumber,
        answeroption: answeroption,
        teachername_fk: teacherUN
      });

      Exercisedetail.createExercisedetail(newExercisedetail, function(err, user){
          err
           ? reject(err) 
           : resolve("added");
        console.log(user);
      });
    });
  };

    var callMyPromise_fillupchangenxt = async () => {                    
        var result = await (myPromise_fillupchangenxt());
        req.flash('success', 'Successfully added the question');
        res.render('exercisetype');

        return result;
    };

    callMyPromise_fillupchangenxt().then(function(result) {
          //db.close();
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 } 
});

router.post('/fillups-done', upload.array('photo[]'), function(req, res, next){
if(req.session.teachersessiondata){ 
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  questionnumber = teachersessiondata.getTeacherQN(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  questionnumber = questionnumber + 1;
  teachersessiondata.setTeacherQN(teachersessionuniqID, questionnumber);
  req.session.teachersessiondata = teachersessiondata;

  var lessonname_fk = req.body.pagename;
  var exercisename_fk = req.body.exercisename;
  var exercisetype = 1;
  var questiontext = req.body.questext;
  var questionimage = '';
  var option1text = req.body.opt1text;
  var option1image = '';
  var option2text = req.body.opt2text;
  var option2image = '';
  var option3text = req.body.opt3text;
  var option3image = '';
  var option4text = req.body.opt4text;
  var option4image = '';
  var answeroption = req.body.fillupsansweropt;
 
  function myPromise_fillupdone() {
    return new Promise((resolve, reject) => {   
      var newExercisedetail = new Exercisedetail({
        exercisename_fk: exercisename_fk,
        lessonname_fk: lessonname_fk,
        exercisetype: exercisetype,
        questiontext: questiontext,
        questionimage: questionimage,
        option1text: option1text,
        option1image: option1image,
        option2text: option2text,
        option2image: option2image,
        option3text: option3text,
        option3image: option3image,
        option4text: option4text,
        option4image: option4image,
        questionnumber: questionnumber,
        answeroption: answeroption,
        teachername_fk: teacherUN
      });

      Exercisedetail.createExercisedetail(newExercisedetail, function(err, user){
          err
           ? reject(err) 
           : resolve("added");
        console.log(user);
      });
    });
  };

    var callMyPromise_fillupdone = async () => {                    
        var result = await (myPromise_fillupdone());
        //req.flash('success', 'Successfully added the question');
        res.render('signin');

        return result;
    };

    callMyPromise_fillupdone().then(function(result) {
          //db.close();
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 } 
});

router.post('/savenxt_exercise', upload.array('photo[]'), function(req, res, next){
if(req.session.teachersessiondata){ 
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  questionnumber = teachersessiondata.getTeacherQN(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  questionnumber = questionnumber + 1;
  teachersessiondata.setTeacherQN(teachersessionuniqID, questionnumber);
  req.session.teachersessiondata = teachersessiondata;

  var lessonname_fk = req.body.pagename;
  var exercisename_fk = req.body.exercisename;
  var questiontext = req.body.filepath;
  var questionimage = req.body.imgpath;
  var option1text = req.body.filepath1;
  var option1image = req.body.imgpath1;
  var option2text = req.body.filepath2;
  var option2image = req.body.imgpath2;
  var option3text = req.body.filepath3;
  var option3image = req.body.imgpath3;
  var option4text = req.body.filepath4;
  var option4image = req.body.imgpath4;
  var answeroption = req.body.answeropt;
  var exercisetype = 0;
  function myPromise_savenxt() {
    return new Promise((resolve, reject) => {   
      var newExercisedetail = new Exercisedetail({
        exercisename_fk: exercisename_fk,
        lessonname_fk: lessonname_fk,
        exercisetype: exercisetype,
        questiontext: questiontext,
        questionimage: questionimage,
        option1text: option1text,
        option1image: option1image,
        option2text: option2text,
        option2image: option2image,
        option3text: option3text,
        option3image: option3image,
        option4text: option4text,
        option4image: option4image,
        questionnumber: questionnumber,
        answeroption: answeroption,
        teachername_fk: teacherUN
      });

      Exercisedetail.createExercisedetail(newExercisedetail, function(err, user){
          err
           ? reject(err) 
           : resolve("added");
        console.log(user);
      });
    });
  };

    var callMyPromise_savenxt = async () => {                    
        var result = await (myPromise_savenxt());
        req.flash('success', 'Successfully added the question');
        res.render('addexercisepage', {categories: categories});

        return result;
    };

    callMyPromise_savenxt().then(function(result) {
          //db.close();
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 } 
});

router.post('/savechange_exercise', upload.array('photo[]'), function(req, res, next){
if(req.session.teachersessiondata){ 
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  questionnumber = teachersessiondata.getTeacherQN(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  questionnumber = questionnumber + 1;
  teachersessiondata.setTeacherQN(teachersessionuniqID, questionnumber);
  req.session.teachersessiondata = teachersessiondata;

  var lessonname_fk = req.body.pagename;
  var exercisename_fk = req.body.exercisename;
  var questiontext = req.body.filepath;
  var questionimage = req.body.imgpath;
  var option1text = req.body.filepath1;
  var option1image = req.body.imgpath1;
  var option2text = req.body.filepath2;
  var option2image = req.body.imgpath2;
  var option3text = req.body.filepath3;
  var option3image = req.body.imgpath3;
  var option4text = req.body.filepath4;
  var option4image = req.body.imgpath4;
  var answeroption = req.body.answeropt;
  var exercisetype = 0;
  function myPromise_savechange() {
    return new Promise((resolve, reject) => {   
      var newExercisedetail = new Exercisedetail({
        exercisename_fk: exercisename_fk,
        lessonname_fk: lessonname_fk,
        exercisetype: exercisetype,
        questiontext: questiontext,
        questionimage: questionimage,
        option1text: option1text,
        option1image: option1image,
        option2text: option2text,
        option2image: option2image,
        option3text: option3text,
        option3image: option3image,
        option4text: option4text,
        option4image: option4image,
        questionnumber: questionnumber,
        answeroption: answeroption,
        teachername_fk: teacherUN
      });

      Exercisedetail.createExercisedetail(newExercisedetail, function(err, user){
          err
           ? reject(err) 
           : resolve("added");
        console.log(user);
      });
    });
  };

    var callMyPromise_savechange = async () => {                    
        var result = await (myPromise_savechange());
        req.flash('success', 'Successfully added the question');
        res.render('exercisetype');

        return result;
    };

    callMyPromise_savechange().then(function(result) {
          //db.close();
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 } 
});

router.get('/savenxt_exercise_a', upload.array('photo[]'), function(req, res, next){
    res.render('addexercisepage', {categories: categories});

});

router.post('/savenxt_exercise_a', upload.array('photo[]'), function(req, res, next){
if(req.session.teachersessiondata){
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  questionnumber = teachersessiondata.getTeacherQN(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  questionnumber = questionnumber + 1;
  teachersessiondata.setTeacherQN(teachersessionuniqID, questionnumber);
  req.session.teachersessiondata = teachersessiondata;

      var lessonname_fk = req.body.pagename;
      var exercisename_fk = req.body.exercisename;
      var questiontext = req.body.filepath;
      var questionimage = req.body.imgpath;
      var option1text = req.body.filepath1;
      var option1image = req.body.imgpath1;
      var option2text = req.body.filepath2;
      var option2image = req.body.imgpath2;
      var option3text = req.body.filepath3;
      var option3image = req.body.imgpath3;
      var option4text = req.body.filepath4;
      var option4image = req.body.imgpath4;
      var answeroption = req.body.answeropt;
      var exercisetype = 0;
    function myPromise_savenxt2() {
      return new Promise((resolve, reject) => {
        var newExercisedetail = new Exercisedetail({
          exercisename_fk: exercisename_fk,
          lessonname_fk: lessonname_fk,
          exercisetype: exercisetype,
          questiontext: questiontext,
          questionimage: questionimage,
          option1text: option1text,
          option1image: option1image,
          option2text: option2text,
          option2image: option2image,
          option3text: option3text,
          option3image: option3image,
          option4text: option4text,
          option4image: option4image,
          questionnumber: questionnumber,
          answeroption: answeroption,
          teachername_fk: teacherUN
        });

        Exercisedetail.createExercisedetail(newExercisedetail, function(err, user){
          err
           ? reject(err) 
           : resolve("added");
          //console.log(Pagedetail);
        });
      });
    };

    var callMyPromise_savenxt2 = async () => {                    
        var result = await (myPromise_savenxt2());
        req.flash('success', 'Successfully added the question');
        res.render('addexercisepage', {categories: categories});

        return result;
    };

    callMyPromise_savenxt2().then(function(result) {
          //db.close();
    });
   
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});


router.post('/exissavenxt_exercise', upload.array('photo[]'), function(req, res, next){
if(req.session.teachersessiondata){
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  questionnumber = teachersessiondata.getTeacherQN(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  questionnumber = questionnumber + 1;
  teachersessiondata.setTeacherQN(teachersessionuniqID, questionnumber);
  req.session.teachersessiondata = teachersessiondata;

  function myPromise_exissavenxt() {
    return new Promise((resolve, reject) => {
      var lessonname_fk = req.body.pagename;
      var exercisename_fk = req.body.exercisename;
      var questiontext = req.body.filepath;
      var questionimage = req.body.imgpath;
      var option1text = req.body.filepath1;
      var option1image = req.body.imgpath1;
      var option2text = req.body.filepath2;
      var option2image = req.body.imgpath2;
      var option3text = req.body.filepath3;
      var option3image = req.body.imgpath3;
      var option4text = req.body.filepath4;
      var option4image = req.body.imgpath4;
      var answeroption = req.body.answeropt;
      var exercisetype = 0;
        var newExercisedetail = new Exercisedetail({
          exercisename_fk: exercisename_fk,
          lessonname_fk: lessonname_fk,
          exercisetype: exercisetype,
          questiontext: questiontext,
          questionimage: questionimage,
          option1text: option1text,
          option1image: option1image,
          option2text: option2text,
          option2image: option2image,
          option3text: option3text,
          option3image: option3image,
          option4text: option4text,
          option4image: option4image,
          questionnumber: questionnumber,
          answeroption: answeroption,
          teachername_fk: teacherUN
        });

        Exercisedetail.createExercisedetail(newExercisedetail, function(err, user){
          err
           ? reject(err) 
           : resolve("added");
          //console.log(Pagedetail);
        });
      });
    };

    var callMyPromise_exissavenxt = async () => {                    
        var result = await (myPromise_exissavenxt());
        req.flash('success', 'Successfully added the question');
        res.render('addexercisepage_a', {categories: categories});

        return result;
    };

    callMyPromise_exissavenxt().then(function(result) {
          //db.close();
    });
   
 }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/exischange_exercise', upload.array('photo[]'), function(req, res, next){
if(req.session.teachersessiondata){
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  questionnumber = teachersessiondata.getTeacherQN(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  questionnumber = questionnumber + 1;
  teachersessiondata.setTeacherQN(teachersessionuniqID, questionnumber);
  req.session.teachersessiondata = teachersessiondata;

  function myPromise_exischangenxt() {
    return new Promise((resolve, reject) => {
      var lessonname_fk = req.body.pagename;
      var exercisename_fk = req.body.exercisename;
      var questiontext = req.body.filepath;
      var questionimage = req.body.imgpath;
      var option1text = req.body.filepath1;
      var option1image = req.body.imgpath1;
      var option2text = req.body.filepath2;
      var option2image = req.body.imgpath2;
      var option3text = req.body.filepath3;
      var option3image = req.body.imgpath3;
      var option4text = req.body.filepath4;
      var option4image = req.body.imgpath4;
      var answeroption = req.body.answeropt;
      var exercisetype = 0;
        var newExercisedetail = new Exercisedetail({
          exercisename_fk: exercisename_fk,
          lessonname_fk: lessonname_fk,
          exercisetype: exercisetype,
          questiontext: questiontext,
          questionimage: questionimage,
          option1text: option1text,
          option1image: option1image,
          option2text: option2text,
          option2image: option2image,
          option3text: option3text,
          option3image: option3image,
          option4text: option4text,
          option4image: option4image,
          questionnumber: questionnumber,
          answeroption: answeroption,
          teachername_fk: teacherUN
        });

        Exercisedetail.createExercisedetail(newExercisedetail, function(err, user){
          err
           ? reject(err) 
           : resolve("added");
          //console.log(Pagedetail);
        });
      });
    };

    var callMyPromise_exischangenxt = async () => {                    
        var result = await (myPromise_exischangenxt());
        req.flash('success', 'Successfully added the question');
        res.render('exercisetype');

        return result;
    };

    callMyPromise_exischangenxt().then(function(result) {
          //db.close();
    });
   
 }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});


router.get('/exissavenxt_exercise', upload.array('photo[]'), function(req, res, next){
if(req.session.teachersessiondata){
   res.render('addexercisepage_a', {categories: categories}); 
 }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});


router.post('/done_exercise', upload.array('photo[]'), function(req, res, next){

if(req.session.teachersessiondata){
  var lessonname_fk = req.body.pagename;
  var exercisename_fk = req.body.exercisename;
  var questiontext = req.body.filepath;
  var questionimage = req.body.imgpath;
  var option1text = req.body.filepath1;
  var option1image = req.body.imgpath1;
  var option2text = req.body.filepath2;
  var option2image = req.body.imgpath2;
  var option3text = req.body.filepath3;
  var option3image = req.body.imgpath3;
  var option4text = req.body.filepath4;
  var option4image = req.body.imgpath4;
  var answeroption = req.body.answeropt;
  var exercisetype = 0;

  function myPromise_doneexis() {
    return new Promise((resolve, reject) => {
       teachersessionuniqID = req.sessionID;
       teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
       questionnumber = teachersessiondata.getTeacherQN(teachersessionuniqID);
       teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
       questionnumber = questionnumber + 1;
       teachersessiondata.setTeacherQN(teachersessionuniqID, questionnumber);
       req.session.teachersessiondata = teachersessiondata;
       
        var newExercisedetail = new Exercisedetail({
          exercisename_fk: exercisename_fk,
          lessonname_fk: lessonname_fk,
          exercisetype: exercisetype,
          questiontext: questiontext,
          questionimage: questionimage,
          option1text: option1text,
          option1image: option1image,
          option2text: option2text,
          option2image: option2image,
          option3text: option3text,
          option3image: option3image,
          option4text: option4text,
          option4image: option4image,
          questionnumber: questionnumber,
          answeroption: answeroption,
          teachername_fk: teacherUN
        });

        Exercisedetail.createExercisedetail(newExercisedetail, function(err, user){
          err
           ? reject(err) 
           : resolve("added");
          //console.log(Pagedetail);
        });
      });
  };

  var callMyPromise_doneexis = async () => {                    
        var result = await (myPromise_doneexis());
        res.render('signin');
        return result;
    };

    callMyPromise_doneexis().then(function(result) {
          //db.close();
    });
   
 }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/clear_fillups', function(req, res, next) {
  res.render('fillups');
});

router.post('/bck_fillups', function(req, res, next) {
  res.render('signin');
});

router.get('/bck_fillups', function(req, res, next) {
  res.render('signin');
});

router.post('/exercise_back', function(req, res, next) {
  res.render('signin');
});

router.get('/exercise_back', function(req, res, next) {
  res.render('signin');
});

router.post('/back_addexercise', function(req, res, next) {
  res.render('signin');
});

router.get('/back_addexercise', function(req, res, next) {
  res.render('signin');
});

router.post('/exisdone_exercise', upload.array('photo[]'), function(req, res, next){
if(req.session.teachersessiondata){
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  questionnumber = teachersessiondata.getTeacherQN(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  questionnumber = questionnumber + 1;
  teachersessiondata.setTeacherQN(teachersessionuniqID, questionnumber);
  req.session.teachersessiondata = teachersessiondata;

  var lessonname_fk = req.body.pagename;
  var exercisename_fk = req.body.exercisename;
  var questiontext = req.body.filepath;
  var questionimage = req.body.imgpath;
  var option1text = req.body.filepath1;
  var option1image = req.body.imgpath1;
  var option2text = req.body.filepath2;
  var option2image = req.body.imgpath2;
  var option3text = req.body.filepath3;
  var option3image = req.body.imgpath3;
  var option4text = req.body.filepath4;
  var option4image = req.body.imgpath4;
  var answeroption = req.body.answeropt;
  var exercisetype = 0;
    function myPromise_exisdone() {
      return new Promise((resolve, reject) => {
        var newExercisedetail = new Exercisedetail({
          exercisename_fk: exercisename_fk,
          lessonname_fk: lessonname_fk,
          exercisetype: exercisetype,
          questiontext: questiontext,
          questionimage: questionimage,
          option1text: option1text,
          option1image: option1image,
          option2text: option2text,
          option2image: option2image,
          option3text: option3text,
          option3image: option3image,
          option4text: option4text,
          option4image: option4image,
          questionnumber: questionnumber,
          answeroption: answeroption,
          teachername_fk: teacherUN
        });

        Exercisedetail.createExercisedetail(newExercisedetail, function(err, user){
          err
           ? reject(err) 
           : resolve("added");
          //console.log(Pagedetail);
        });
      });
  };

   var callMyPromise_exisdone = async () => {                    
        var result = await (myPromise_exisdone());
        res.render('signin');
        return result;
    };

    callMyPromise_exisdone().then(function(result) {
          //db.close();
    });
   res.render('signin');
 }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/done_exercise_a', upload.array('photo[]'), function(req, res, next){
if(req.session.teachersessiondata){
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  questionnumber = teachersessiondata.getTeacherQN(teachersessionuniqID);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  questionnumber = questionnumber + 1;
  teachersessiondata.setTeacherQN(teachersessionuniqID, questionnumber);
  req.session.teachersessiondata = teachersessiondata;

  var lessonname_fk = req.body.pagename;
  var exercisename_fk = req.body.exercisename;
  var questiontext = req.body.filepath;
  var questionimage = req.body.imgpath;
  var option1text = req.body.filepath1;
  var option1image = req.body.imgpath1;
  var option2text = req.body.filepath2;
  var option2image = req.body.imgpath2;
  var option3text = req.body.filepath3;
  var option3image = req.body.imgpath3;
  var option4text = req.body.filepath4;
  var option4image = req.body.imgpath4;
  var answeroption = req.body.answeropt;

  function myPromise_exisdone2() {
      return new Promise((resolve, reject) => {
      var newExercisedetail = new Exercisedetail({
        exercisename_fk: exercisename_fk,
        lessonname_fk: lessonname_fk,
        questiontext: questiontext,
        questionimage: questionimage,
        option1text: option1text,
        option1image: option1image,
        option2text: option2text,
        option2image: option2image,
        option3text: option3text,
        option3image: option3image,
        option4text: option4text,
        option4image: option4image,
        questionnumber: questionnumber,
        answeroption: answeroption,
        teachername_fk: teacherUN
      });

      Exercisedetail.createExercisedetail(newExercisedetail, function(err, user){
          err
           ? reject(err) 
           : resolve("added");
        //console.log(Pagedetail);
      });
    });
  };

  var callMyPromise_exisdone2 = async () => {                    
        var result = await (myPromise_exisdone2());
        res.render('signin');
        return result;
    };

    callMyPromise_exisdone2().then(function(result) {
          //db.close();
    });
 }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/back_exercise', function(req, res, next) {
  res.render('signin');
});

router.post('/back_matchingimg', function(req, res, next) {
  res.render('signin');
});

router.post('/back_fillups', function(req, res, next) {
  res.render('signin');
});

router.post('/back_matchtext', function(req, res, next) {
  res.render('signin');
});

router.post('/back_onesideimg', function(req, res, next) {
  res.render('signin');
});

router.get('/back_exercise', function(req, res, next) {
  res.render('signin');
});
router.post('/back_exisexer', function(req, res, next) {
  res.render('signin');
});

router.get('/back_exisexer', function(req, res, next) {
  res.render('signin');
});
router.post('/back_addexercise_a', function(req, res, next) {
  res.render('signin');
});

router.get('/back_addexercise_a', function(req, res, next) {
  res.render('signin');
});

router.post('/lesson_selec', function(req, res, next) {
  sellessonname = req.body.lessonsel;

  MongoClient.connect(url, function(err, db) {
    var dbo = db.db("KaviPLUS");
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    req.session.teachersessiondata = teachersessiondata;
    
       myquery = { teachername_fk: teacherUN, lessonname_fk: sellessonname };
       dbo.collection("exerciseresults").find(myquery).toArray(function(err, results) {
        console.log(results.length);
        if(results.length>0){
         for(i=0;i<results.length;i++){
          //lessonarray.push(results[i].lessonname_fk);
          exercisearray.push(results[i].exercisename_fk);
          studentarray.push(results[i].studentname_fk);
          console.log(lessonarray);
         }
          var filteredexerciseArray = exercisearray.filter(function(item, pos){
            return exercisearray.indexOf(item)== pos; 
         });
         var filteredstudentArray = studentarray.filter(function(item, pos){
          return studentarray.indexOf(item)== pos; 
         });
        }
       
         res.render('viewresults', {lessonselec: sellessonname, data:0, data1: filteredexerciseArray, data2: filteredstudentArray});
        
        
       });
    });
});

router.get('/viewresults', function(req, res, next) {
 if(req.session.teachersessiondata){
   MongoClient.connect(url, function(err, db) {
    var dbo = db.db("KaviPLUS");
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    req.session.teachersessiondata = teachersessiondata;
       myquery = { teachername_fk: teacherUN };
       dbo.collection("exerciseresults").distinct('lessonname_fk', myquery, function(err, results) {
       //dbo.collection("exerciseresults").find(myquery).toArray(function(err, results) {
        console.log(results);
        console.log(results.length);
        if(results.length>0){
         /*for(i=0;i<results.length;i++){
          lessonarray.push(results[i].lessonname_fk);
          console.log(lessonarray);
         }        
         
         var filteredlessonArray = lessonarray.filter(function(item, pos){
            return lessonarray.indexOf(item)== pos; 
         });*/
         res.render('viewresults', {data: results, data1: 0, data2: 0});
        }else{
          res.render('displaynoresults')
        }
       
        
        
       });
    });
  }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/display_exerciselist', function(req, res, next) {
if(req.session.teachersessiondata){
  maxattempt = [];
  sellessonname = req.body.lessonsel;
  stu_selexercise = req.body.exercisesel;
  temp_stuname = req.body.studentsel;
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  teachersessiondata.setTeacherCL(teachersessionuniqID,sellessonname);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  teachersessiondata.setTeacherCE(teachersessionuniqID,stu_selexercise);
  teachersessiondata.setTeacherCS(teachersessionuniqID,temp_stuname);
  req.session.teachersessiondata = teachersessiondata;

  MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
   myquery={"exercisename_fk": stu_selexercise, "lessonname_fk": sellessonname, "studentname_fk": temp_stuname, "teachername_fk": teacherUN};
    console.log(myquery);
     dbo.collection("exerciseresults").distinct('attempts_cnt', myquery, function(err, result) {
      if (err) throw err;
        console.log(result);
        if(result.length>0){
          for(i=0;i<result.length;i++){
            maxattempt.push(result[i].attempts_cnt);
          }
          console.log(maxattempt);
          finalattempt = Math.max.apply(null, maxattempt);
          console.log(finalattempt);
          res.render('viewresults2', {data: result});
          db.close();
        }
        else{
          res.render('displaynoresults')
        }
      });
    }); 
 }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/results_back', function(req, res){
   res.render('signin');
});

router.get('/results_back', function(req, res){
   res.render('signin');
});

router.get('/cancel-exercisetype', function(req, res, next) {
  res.render('signin');
});

router.post('/cancel-exercisetype', function(req, res, next) {
  res.render('signin');
});

router.post('/noresultstodisplay', function(req, res, next) {
  res.render('signin');
});

/*router.post('/noresultstodisplay', function(req, res){
if(req.session.teachersessiondata){
   MongoClient.connect(url, function(err, db) {
    var dbo = db.db("KaviPLUS");
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    req.session.teachersessiondata = teachersessiondata;
       myquery = { teachername_fk: teacherUN };
       dbo.collection("exerciseresults").find(myquery).toArray(function(err, results) {
        console.log(results.length);
        if(results.length>0){
         for(i=0;i<results.length;i++){
          lessonarray.push(results[i].lessonname_fk);
          //exercisearray.push(results[i].exercisename_fk);
         // studentarray.push(results[i].studentname_fk);
          console.log(lessonarray);
         }
         
         
         var filteredlessonArray = lessonarray.filter(function(item, pos){
            return lessonarray.indexOf(item)== pos; 
         }); 
        }      
        
        res.render('viewresults', {data: filteredlessonArray, data1: 0, data2: 0});
       });
    });
  }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});*/

router.post('/getresults', function(req, res, next) {
if(req.session.teachersessiondata){
  var attempt_selected = req.body.attemptcnt;
  console.log(attempt_selected);
  teachersessionuniqID = req.sessionID;
   stu_selexercise = teachersessiondata.getTeacherCE(teachersessionuniqID);
   temp_stuname = teachersessiondata.getTeacherCS(teachersessionuniqID);
   teacher_sellesson = teachersessiondata.getTeacherCL(teachersessionuniqID);
   teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID); 
   teachersessiondata.setAttemptNO(teachersessionuniqID,attempt_selected);
   req.session.teachersessiondata = teachersessiondata;    
   MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
   
    myquery2={"exercisename_fk": stu_selexercise, "lessonname_fk": teacher_sellesson, "studentname_fk": temp_stuname, "teachername_fk": teacherUN, "attempts_cnt": parseInt(attempt_selected)};
    console.log(myquery2);
        answercountflag = 0;
        dbo.collection("exerciseresults").find(myquery2).toArray(function(err, results) {
          if (err) throw err;
          console.log(results);
            if(results.length>0){
              const forLoop3 = async _ => {
                console.log('Start');
                totalquestions = results.length;
                for(i=0;i<results.length;i++){
                  var answer = results[i].answerstatus;
                  const deletestatus3 = await myPromise3();
                    function myPromise3() {
                     return new Promise((resolve, reject) => {
                      if (answer == 1){
                        answercountflag = answercountflag + 1;
                      }
                      totalrightans=answercountflag;
                      totalwrongans=totalquestions - totalrightans;
                      resolve("done");
                     });
                    };
                  }
                  console.log('Ends')
                  return ("End");
                }
               var callMyPromise3 = async () => {          
                var result = await (forLoop3());
                  res.render('overallresultpage', {studentname: temp_stuname, lessonname: teacher_sellesson, exercisename: stu_selexercise, totalquestions: totalquestions, totalrightans: totalrightans, totalwrongans: totalwrongans});
               };            
               
               callMyPromise3().then(function(result) {
                 //var result = await (forLoop1());
                });
                
            }else{
              res.render('displaynoresults');
            }
          
          });
    });
  }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }

});

router.post('/getdetails', function(req, res){
 if(req.session.teachersessiondata){
   teachersessionuniqID = req.sessionID;
   teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
   stu_selexercise = teachersessiondata.getTeacherCE(teachersessionuniqID);
   temp_stuname = teachersessiondata.getTeacherCS(teachersessionuniqID);
   teacher_sellesson = teachersessiondata.getTeacherCL(teachersessionuniqID);
   teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
   attemptscnt = teachersessiondata.getAttemptNO(teachersessionuniqID);
   exerpagnum = 0
   teachersessiondata.setTeacherQN(teachersessionuniqID,exerpagnum);
   req.session.teachersessiondata = teachersessiondata;
   console.log(attemptscnt);
   MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    myquery={"exercisename_fk": stu_selexercise, "lessonname_fk": teacher_sellesson, "teachername_fk": teacherUN};
    myquery2={"exercisename_fk": stu_selexercise, "lessonname_fk": teacher_sellesson, "studentname_fk": temp_stuname, "teachername_fk": teacherUN, "attempts_cnt": parseInt(attemptscnt)};
    console.log(myquery2);
    function myPromise_getdetails() {
        return new Promise((resolve, reject) => {
            dbo.collection("exerciseresults").find(myquery2).toArray(function(err, result) {
              if (err) throw err;
              console.log(result);
              totalquesnum = result.length;
              res_studentoption = result[exerpagnum].studentoption;
              teachersessionuniqID = req.sessionID;
              teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
              teachersessiondata.setStudenttotalQN(teachersessionuniqID,totalquesnum);
              req.session.teachersessiondata = teachersessiondata;

               if (totalquesnum-1 == exerpagnum){
                lastpageflag = 1;
               }else{
               lastpageflag = 0;
               }
               return resolve(result);
              db.close();
            });
        });
      };

      var callMyPromise_getdetails = async () => {                    
        var result = await (myPromise_getdetails());
        if(result.length>0){
            dbo.collection("exercisedetails").find(myquery).toArray(function(err, results) {
               if (err) throw err;
               
               res_teacheroption = results[exerpagnum].answeroption;
               exercisetype = results[exerpagnum].exercisetype;
               if (res_studentoption == res_teacheroption){
                optionflag = 1;
               }
               resprevflag=1;
               if(results.length>0){
                if(exercisetype == 0){
                res.render('studentanswerspage', {data: results[exerpagnum], resprevflag: resprevflag, answeroption: res_teacheroption, studentoption: res_studentoption, lastpageflag: lastpageflag});          
                }else if (exercisetype == 1) {
                res.render('fillupsanswerspage', {data: results[exerpagnum], resprevflag: resprevflag, answeroption: res_teacheroption, studentoption: res_studentoption, lastpageflag: lastpageflag});
                }else if (exercisetype == 2) {
                  stutexttemp = results[exerpagnum].questiontext;
                   stutextsplit = stutexttemp.split("|");
                   stuanstemp = results[exerpagnum].studentoption;
                   stuanssplit = res_studentoption.split("");
                  res.render('matchtextanswerspage', {data: results[exerpagnum], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stuanssplit: stuanssplit[0], stuanssplit2: stuanssplit[1], stuanssplit3: stuanssplit[2], stuanssplit4: stuanssplit[3], resprevflag: resprevflag, lastpageflag: lastpageflag});
                 }else if (exercisetype == 3) {
                   stuimgtemp = results[exerpagnum].questionimage;
                   stuimgsplit = stuimgtemp.split("|");
                   stuanstemp = results[exerpagnum].studentoption;
                   stuanssplit = res_studentoption.split("");
                   res.render('onesidedimageanswers', {data: results[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuanssplit: stuanssplit[0], stuanssplit2: stuanssplit[1], stuanssplit3: stuanssplit[2], stuanssplit4: stuanssplit[3], resprevflag: resprevflag, lastpageflag: lastpageflag});
                 }else if (exercisetype == 4) {
                   stuimgtemp = results[exerpagnum].questionimage;
                   stuimgsplit = stuimgtemp.split("|");
                   stuanstemp = results[exerpagnum].studentoption;
                   stuanssplit = res_studentoption.split("");
                   res.render('matchimagesanswerpage', {data: results[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuanssplit: stuanssplit[0], stuanssplit2: stuanssplit[1], stuanssplit3: stuanssplit[2], stuanssplit4: stuanssplit[3], resprevflag: resprevflag, lastpageflag: lastpageflag});
                 }else{
                  res.render('studentanswerspage', {data: results[exerpagnum], resprevflag: resprevflag, answeroption: res_teacheroption, studentoption: res_studentoption, lastpageflag: lastpageflag});          

                 }
                 //res.render('studentanswerspage', {data: results[exerpagnum], resprevflag: resprevflag, answeroption: res_teacheroption, studentoption: res_studentoption, optionflag: optionflag, lastpageflag: lastpageflag});
               }
               db.close();
              });
        }
        //anything here is executed after result is resolved
        return result;
     };
 
    callMyPromise_getdetails().then(function(result) {
        //db.close();
     });
      
      
     
    });
  }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/resnextexepg', function(req, res){
 if(req.session.teachersessiondata){
   teachersessionuniqID = req.sessionID;
   teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
   stu_selexercise = teachersessiondata.getTeacherCE(teachersessionuniqID);
   temp_stuname = teachersessiondata.getTeacherCS(teachersessionuniqID);
   teacher_sellesson = teachersessiondata.getTeacherCL(teachersessionuniqID);
   exerpagnum = teachersessiondata.getTeacherQN(teachersessionuniqID);
   teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
   exerpagnum = exerpagnum + 1;
   totalquesnum = teachersessiondata.getStudenttotalQN(teachersessionuniqID);
   attemptscnt = teachersessiondata.getAttemptNO(teachersessionuniqID);
   teachersessiondata.setTeacherQN(teachersessionuniqID,exerpagnum);
   req.session.teachersessiondata = teachersessiondata;

     resprevflag=0;
     if (totalquesnum-1 == exerpagnum){
      console.log("an an ");
     lastpageflag = 1;
     }else{
      lastpageflag = 0;
     }
   MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    myquery={"exercisename_fk": stu_selexercise, "lessonname_fk": teacher_sellesson, "teachername_fk": teacherUN};
    myquery2={"exercisename_fk": stu_selexercise, "lessonname_fk": teacher_sellesson, "studentname_fk": temp_stuname, "teachername_fk": teacherUN, "attempts_cnt": parseInt(attemptscnt)};
    function myPromise_resnextexepg() {
        return new Promise((resolve, reject) => {
          dbo.collection("exerciseresults").find(myquery2).toArray(function(err, result) {
          if (err) throw err;
          res_studentoption = result[exerpagnum].studentoption;
          console.log(result);
          console.log(res_studentoption);
          return resolve(result);
          db.close();
          });
        });
      };

      var callMyPromise_resnextexepg = async () => {                    
        var result = await (myPromise_resnextexepg());
        if(result.length>0){
            dbo.collection("exercisedetails").find(myquery).toArray(function(err, result) {
            if (err) throw err;
            totalexerquesnum = result.length;
             if (totalexerquesnum-1 == exerpagnum){
              exernextflag = 1;
             }
             res_teacheroption = result[exerpagnum].answeroption;
             exercisetype = result[exerpagnum].exercisetype;
             if (res_studentoption == res_teacheroption){
              optionflag = 1;
             }
             if(result.length>0){
              if(exercisetype == 0){
              res.render('studentanswerspage', {data: result[exerpagnum], resprevflag: resprevflag, answeroption: res_teacheroption, studentoption: res_studentoption, lastpageflag: lastpageflag});          
              }else if (exercisetype == 1) {
              res.render('fillupsanswerspage', {data: result[exerpagnum], resprevflag: resprevflag, answeroption: res_teacheroption, studentoption: res_studentoption, lastpageflag: lastpageflag});
              }else if (exercisetype == 2) {
                stutexttemp = result[exerpagnum].questiontext;
                 stutextsplit = stutexttemp.split("|");
                 stuanstemp = result[exerpagnum].answeroption;
                 stuanssplit = res_studentoption.split("");
                res.render('matchtextanswerspage', {data: result[exerpagnum], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stuanssplit: stuanssplit[0], stuanssplit2: stuanssplit[1], stuanssplit3: stuanssplit[2], stuanssplit4: stuanssplit[3], resprevflag: resprevflag, lastpageflag: lastpageflag});
               }else if (exercisetype == 3) {
                 stuimgtemp = result[exerpagnum].questionimage;
                 stuimgsplit = stuimgtemp.split("|");
                 stuanstemp = result[exerpagnum].answeroption;
                 stuanssplit = res_studentoption.split("");
                 res.render('onesidedimageanswers', {data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuanssplit: stuanssplit[0], stuanssplit2: stuanssplit[1], stuanssplit3: stuanssplit[2], stuanssplit4: stuanssplit[3], resprevflag: resprevflag, lastpageflag: lastpageflag});
               }else if (exercisetype == 4) {
                 stuimgtemp = result[exerpagnum].questionimage;
                 stuimgsplit = stuimgtemp.split("|");
                 stuanstemp = result[exerpagnum].answeroption;
                 stuanssplit = res_studentoption.split("");
                 res.render('matchimagesanswerpage', {data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuanssplit: stuanssplit[0], stuanssplit2: stuanssplit[1], stuanssplit3: stuanssplit[2], stuanssplit4: stuanssplit[3], resprevflag: resprevflag, lastpageflag: lastpageflag});
               }else{
                res.render('studentanswerspage', {data: result[exerpagnum], resprevflag: resprevflag, answeroption: res_teacheroption, studentoption: res_studentoption, lastpageflag: lastpageflag});          

               }
              //res.render('studentanswerspage', {data: result[exerpagnum], resprevflag: resprevflag, answeroption: res_teacheroption, studentoption: res_studentoption, lastpageflag: lastpageflag});
             }
            db.close();
            });
        }
        
        //anything here is executed after result is resolved
        return result;
     };
 
     callMyPromise_resnextexepg().then(function(result) {
        //db.close();
     });
     
    });
  }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/resprevexepg', function(req, res){
  if(req.session.teachersessiondata){
   teachersessionuniqID = req.sessionID;
   teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
   stu_selexercise = teachersessiondata.getTeacherCE(teachersessionuniqID);
   temp_stuname = teachersessiondata.getTeacherCS(teachersessionuniqID);
   teacher_sellesson = teachersessiondata.getTeacherCL(teachersessionuniqID);
   exerpagnum = teachersessiondata.getTeacherQN(teachersessionuniqID);
   teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
   attemptscnt = teachersessiondata.getAttemptNO(teachersessionuniqID);
   exerpagnum = exerpagnum - 1;
   teachersessiondata.setTeacherQN(teachersessionuniqID,exerpagnum);
   req.session.teachersessiondata = teachersessiondata;
 
   if(exerpagnum == 0){
   resprevflag = 1;
   }else{
   resprevflag = 0;
   }
   lastpageflag=0;

   MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    myquery={"exercisename_fk": stu_selexercise, "lessonname_fk": teacher_sellesson, "teachername_fk": teacherUN};
    myquery2={"exercisename_fk": stu_selexercise, "lessonname_fk": teacher_sellesson, "studentname_fk": temp_stuname, "teachername_fk": teacherUN, "attempts_cnt": parseInt(attemptscnt)};
     function myPromise_resprevexepg() {
        return new Promise((resolve, reject) => {
          dbo.collection("exerciseresults").find(myquery2).toArray(function(err, result) {
          if (err) throw err;
          res_studentoption = result[exerpagnum].studentoption;
          return resolve(result);
          db.close();
          });
        });
      };

      var callMyPromise_resprevexepg = async () => {                    
        var result = await (myPromise_resprevexepg());
        if(result.length>0){
            dbo.collection("exercisedetails").find(myquery).toArray(function(err, result) {
              if (err) throw err;
              totalquesnum = result.length;
              if (totalquesnum-1 == exerpagnum){
                exernextflag = 1;
              }
              res_teacheroption = result[exerpagnum].answeroption;
              exercisetype = result[exerpagnum].exercisetype;
              if (res_studentoption == res_teacheroption){
                optionflag = 1;
              }
              if(result.length>0){
                if(exercisetype == 0){
                res.render('studentanswerspage', {data: result[exerpagnum], resprevflag: resprevflag, answeroption: res_teacheroption, studentoption: res_studentoption, lastpageflag: lastpageflag});          
                }else if (exercisetype == 1) {
                res.render('fillupsanswerspage', {data: result[exerpagnum], resprevflag: resprevflag, answeroption: res_teacheroption, studentoption: res_studentoption, lastpageflag: lastpageflag});
                }else if (exercisetype == 2) {
                  stutexttemp = result[exerpagnum].questiontext;
                   stutextsplit = stutexttemp.split("|");
                   stuanstemp = result[exerpagnum].answeroption;
                   stuanssplit = res_studentoption.split("");
                  res.render('matchtextanswerspage', {data: result[exerpagnum], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stuanssplit: stuanssplit[0], stuanssplit2: stuanssplit[1], stuanssplit3: stuanssplit[2], stuanssplit4: stuanssplit[3], resprevflag: resprevflag, lastpageflag: lastpageflag});
                 }else if (exercisetype == 3) {
                   stuimgtemp = result[exerpagnum].questionimage;
                   stuimgsplit = stuimgtemp.split("|");
                   stuanstemp = result[exerpagnum].answeroption;
                   stuanssplit = res_studentoption.split("");
                   res.render('onesidedimageanswers', {data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuanssplit: stuanssplit[0], stuanssplit2: stuanssplit[1], stuanssplit3: stuanssplit[2], stuanssplit4: stuanssplit[3], resprevflag: resprevflag, lastpageflag: lastpageflag});
                 }else if (exercisetype == 4) {
                   stuimgtemp = result[exerpagnum].questionimage;
                   stuimgsplit = stuimgtemp.split("|");
                   stuanstemp = result[exerpagnum].answeroption;
                   stuanssplit = res_studentoption.split("");
                   res.render('matchimagesanswerpage', {data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuanssplit: stuanssplit[0], stuanssplit2: stuanssplit[1], stuanssplit3: stuanssplit[2], stuanssplit4: stuanssplit[3], resprevflag: resprevflag, lastpageflag: lastpageflag});
                 }
            //    res.render('studentanswerspage', {data: result[exerpagnum], resprevflag: resprevflag, answeroption: res_teacheroption, studentoption: res_studentoption, optionflag: optionflag, lastpageflag: lastpageflag});
              }
              db.close();
              });
        }
        
        //anything here is executed after result is resolved
        return result;
     };
 
    callMyPromise_resprevexepg().then(function(result) {
        //db.close();
     });

    
     
    });
  }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/resexitexerpg', function(req, res){
 if(req.session.teachersessiondata){
   res.render('signin');
  }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/noexercisetodisplay', function(req, res){
 if(req.session.teachersessiondata){
   res.render('signin');
  }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
})
router.post('/galleyexer', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/galleyexer1', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery2');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/galleyexer2', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery3');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/galleyexer3', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery4');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/galleyexer4', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery5');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/galleyexer_a', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/galleyexer1_a', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery2');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/galleyexer2_a', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery3');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/galleyexer3_a', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery4');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/galleyexer4_a', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery5');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/galleyexer_a', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/galleyexer_edit', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/galleyexer1_edit', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery2');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/galleyexer2_edit', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery3');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/galleyexer3_edit', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery4');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/galleyexer4_edit', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery5');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/gallery_existexer1', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/gallery_existexer2', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery2');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/gallery_existexer3', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery3');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/gallery_existexer4', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery4');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/gallery_existexer5', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery5');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/galley1aside', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/galley1bside', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery2');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/galley1cside', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery3');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/galley1dside', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery4');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/galley1eside', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery5');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/galley1fside', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery6');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/galley1gside', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery7');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/galley1hside', function(req, res, next) {
 if(req.session.teachersessiondata){
  res.render('gallery8');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
module.exports = router;
