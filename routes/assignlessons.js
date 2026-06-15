var express = require('express');
var router = express.Router();
var multer = require('multer');
var upload = multer({dest: './uploads'});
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
var assignsplit;
var assignstudentlist;
var Pagedetail = require('../models/pagedetail');
var Lessonmaster = require('../models/lessonmaster');
var Assignedlesson = require('../models/assignedlesson');
var Exerciseresult = require('../models/exerciseresult');
var lessonsel_assign;
var stu_arr;
var assignedstudent_arr;
var tempvalue;
var assignflag;
var assignedflag;
var language;
/* GET users listing. */
/*ManageStudent is handled in this page*/
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
  res.send(JSON.stringify(req.cookies))
});

router.post('/display_assignlist', function(req, res){
  //var stu_arr;
 if(req.session.teachersessiondata){ 
   var final_stuarr;
   lessonsel_assign = req.body.lessonselected;
   teachersessionuniqID = req.sessionID;
   teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
   teachersessiondata.setTeacherCL(teachersessionuniqID,lessonsel_assign);
   teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
   req.session.teachersessiondata = teachersessiondata;

   MongoClient.connect(url, function(err, db) {
       var dbo = db.db("KaviPLUS");
       query={"teachername_fk": teacherUN};
       function myPromise_displayassign() {
          return new Promise((resolve, reject) => { 
           dbo.collection("users").find(query).toArray(function(err, result) {
            stu_arr = result;
              err
                ? reject(err) 
                : resolve("added");
           }) 
          });
        };

        var callMyPromise_displayassign = async () => {                    
            var result = await (myPromise_displayassign());
            console.log(result);
              myquery={"lessonname_fk": lessonsel_assign, "teachername_fk": teacherUN, "status": "assigned"};
             dbo.collection("assignedlessons").find(myquery).toArray(function(err, results) {
              assignedstudent_arr = results
              console.log(assignedstudent_arr.length);
              for(i=0;i<assignedstudent_arr.length;i++){
                console.log(assignedstudent_arr[i].studentname);
                for(j=0;j<stu_arr.length;j++){
                   var n = assignedstudent_arr[i].studentname.localeCompare(stu_arr[j].studentname);
                    if (n == 0){
                    delete(stu_arr[j]);
                    stu_arr = stu_arr.filter(function (el) {
                    return el != null;
                    });
                    break;
                    //i++;
                   }else{
                    //console.log(assignedstudent_arr[i].studentname);
                   }
                }
              }      
             res.render('assigningtostudent', {data: stu_arr, data1: assignedstudent_arr, lessonsel_assign: lessonsel_assign});
            });

          return result;
        };

        callMyPromise_displayassign().then(function(result) {
                    //db.close();
        });

       
   });
  }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
   
});

router.get('/assignlessonshelp', function(req, res, next) {
  res.render('assignlessonshelp');
});

router.get('/assignhelp', function(req, res, next) {
  res.render('assignhelp');
});

router.get('/unassignlessonshelp', function(req, res, next) {
  res.render('unassignlessonshelp');
});

router.post('/display_unassignlist', function(req, res){
if(req.session.teachersessiondata){ 
  var final_stuarr;
  lessonsel_assign = req.body.lessonselected;
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  teachersessiondata.setTeacherCL(teachersessionuniqID,lessonsel_assign);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  req.session.teachersessiondata = teachersessiondata;

   MongoClient.connect(url, function(err, db) {
       var dbo = db.db("KaviPLUS");       
       myquery={"lessonname_fk": lessonsel_assign, "teachername_fk": teacherUN, "status": 'assigned'};
       function myPromise_displayunassign() {
          return new Promise((resolve, reject) => { 
           dbo.collection("assignedlessons").find(myquery).toArray(function(err, results) {
            assignedstudent_arr = results;
              err
                ? reject(err) 
                : resolve("done");
           });
          });
        };

        var callMyPromise_displayunassign = async () => {                    
            var result = await (myPromise_displayunassign());
            res.render('unassigningtostudent', {data1: assignedstudent_arr, lessonsel_assign: lessonsel_assign});
            return result;
        };

        callMyPromise_displayunassign().then(function(result) {
              //db.close();
        });
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
}  
});

router.post('/assignedstudent', function(req, res, next){
 if(req.session.teachersessiondata){ 
   var spltlang;
   assignsplit = req.body.studentlist;
   assignstudentlist = assignsplit.split(",");
   console.log(assignsplit);
   console.log(assignstudentlist.length);
  var i = 1;   
  MongoClient.connect(url, function(err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      const forLoop = async _ => {
          console.log('Start') 
          for (let index = 0; index < assignstudentlist.length; index++) {
            teachersessionuniqID = req.sessionID;
           teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
           lessonsel_assign = teachersessiondata.getTeacherCL(teachersessionuniqID);
           teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
          myquery={"studentname": assignstudentlist[index], "lessonname_fk": lessonsel_assign, "teachername_fk": teacherUN};
          query={"lessonname": lessonsel_assign, "teachername_fk": teacherUN};
          
          const deletestatus = await myPromise();
          console.log(deletestatus);

          function myPromise() {
            return new Promise((resolve, reject) => {
            dbo.collection("assignedlessons").find(myquery).toArray(function(err, result) {
              if(result.length>0){
                console.log("inside if");
                var newvalues = { $set: { "status": "assigned" } };
                dbo.collection("assignedlessons").updateOne(myquery, newvalues, function(err, res) {
                  err
                    ? reject(err) 
                    : resolve("added");
                  console.log("1 document updated");
                 });  
              }else{
                function myPromise_newassign() {
                  return new Promise((resolve, reject) => {
                  dbo.collection("lessonmasters").find(query).toArray(function(err, results) {
                    langauge = results[0].voiceover;
                    var res = langauge.replace("UK", '');
                    res = res.replace(/^\s/, "");
                    console.log(res)
                    spltlang = res.split(' ');
                    console.log(spltlang);
                    err
                    ? reject(err) 
                    : resolve("retrieved");
                  });
                 });
                };
                
                var callMyPromise_newassign = async () => {                    
                  var results = await (myPromise_newassign());
                  var newAssignedlesson = new Assignedlesson({
                  studentname: assignstudentlist[index],
                  lessonname_fk: lessonsel_assign,
                  status: "assigned",
                  teachername_fk: teacherUN,
                  language_fk: spltlang[0]
                  });

                  Assignedlesson.createAssignedlesson(newAssignedlesson, function(err, assignedlesson){
                    err
                      ? reject(err) 
                      : resolve("added new");
                      console.log(assignedlesson);
                  });
                    return results;
                };
                callMyPromise_newassign().then(function(result) {
                //db.close();
                });
              }
             });
            });
          };
        }
        console.log('End')
        return("done");
    };

    var callMyPromise = async () => {          
      var result = await (forLoop());
      console.log(result);   
      res.render('signin');        
      return result;
    };

    callMyPromise().then(function(result) {
    db.close();
    });
  });
 

      
      
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 } 
});


router.post('/unassignedstudent', function(req, res, next){
if(req.session.teachersessiondata){ 
  assignsplit = req.body.studentlist;
  assignstudentlist = assignsplit.split(",");
  teachersessionuniqID = req.sessionID;
  
  var i = 1;    
MongoClient.connect(url, function(err, db) {
 if (err) throw err;
 var dbo = db.db("KaviPLUS");
    const forLoop1 = async _ => {
          console.log('Start')
          for (let index = 0; index < assignstudentlist.length; index++) {
            teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
            lessonsel_assign = teachersessiondata.getTeacherCL(teachersessionuniqID);
            teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
           
             myquery={"studentname": assignstudentlist[index], "lessonname_fk": lessonsel_assign, "teachername_fk": teacherUN};
             myquery2={"studentname_fk": assignstudentlist[index], "lessonname_fk": lessonsel_assign, "teachername_fk": teacherUN};
            
            const deletestatus1 = await myPromise1();
            console.log(deletestatus1);

          function myPromise1() {
            return new Promise((resolve, reject) => {
              dbo.collection("exerciseresults").find(myquery2).toArray(function(err, result) {
               if (err) throw err;
               if(result.length>0){
                    err
                      ? reject(err) 
                      : resolve("no unassign");
                //  res.render('unassignalert')
               }else{
                  var newvalues = { $set: { "status": "unassigned" } };
                  dbo.collection("assignedlessons").updateOne(myquery, newvalues, function(err, res) {
                    err
                      ? reject(err) 
                      : resolve("unassign"); 
                  console.log("1 document updated");
                  });  
               }
              // db.close();
              });
            });
          };
        }
        console.log('End')
        return("done");
    }
  
    var callMyPromise1 = async () => {          
      var result = await (forLoop1());
      console.log(result);   
      res.render('signin');        
      return result;
    };

    callMyPromise1().then(function(result) {
    //db.close();
    });
  });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 } 
});

router.post('/back_assignedstudent', function(req, res){
  if(req.session.teachersessiondata){ 
   res.render('signin');
  }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  } 
});


router.get('/assignlessonstostudent', function(req, res, next) {
 if(req.session.teachersessiondata){ 
   MongoClient.connect(url, function(err, db) {
   //  if (err) throw err;
   var dbo = db.db("KaviPLUS");
   function myPromise_displaylessons() {
    return new Promise((resolve, reject) => {
       teachersessionuniqID = req.sessionID;
       teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
       teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
       req.session.teachersessiondata = teachersessiondata;   
       myquery = { "teachername_fk": teacherUN };
       dbo.collection("pagedetails").distinct('lessonname_fk', myquery, function(err, docs) {
        console.log(docs);
          err
            ? reject(err) 
            : resolve(docs);
      });
      /* dbo.collection("lessonmasters").distinct(myquery).toArray(function(err, results) {
          err
            ? reject(err) 
            : resolve(results);
       });*/
      });
     };
     var callMyPromise_displaylessons = async () => {                    
        var results = await (myPromise_displaylessons());
        if(results.length > 0){
          res.render('assignlessonstostudent', {data: results});
        }else{
          res.render('lessonalert');
        }
        
        //anything here is executed after result is resolved
        return results;
      };
 
      callMyPromise_displaylessons().then(function(results) {
          //db.close();
       });
    });
  }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 } 
});

router.get('/unassignlessonstostudent', function(req, res, next) {
 if(req.session.teachersessiondata){ 
   MongoClient.connect(url, function(err, db) {
     var dbo = db.db("KaviPLUS");
     function myPromise_displaylist() {
       return new Promise((resolve, reject) => {
         teachersessionuniqID = req.sessionID;
         teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
         teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
         req.session.teachersessiondata = teachersessiondata;

         myquery = { teachername_fk: teacherUN };
         dbo.collection("pagedetails").distinct('lessonname_fk', myquery, function(err, docs) {
            console.log(docs);
              err
                ? reject(err) 
                : resolve(docs);
          });
      });
     };
     var callMyPromise_displaylist = async () => {                    
        var results = await (myPromise_displaylist());
        if(results.length > 0){
          res.render('unassignlessonstostudent', {data: results});
        }else{
          res.render('unassignlessonalert');
        }
        
        //anything here is executed after result is resolved
        return results;
      };
 
      callMyPromise_displaylist().then(function(results) {
          //db.close();
       });
    });
  }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  } 
});





module.exports = router;
