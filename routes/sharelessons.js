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
var Lessonsshared = require('../models/lessonsshared');
var Lessonmaster = require('../models/lessonmaster');
var Teacherlogin = require('../models/teacherlogin')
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
var sharelesson_arr;
var shareteacher_arr;
let i;
let j;
/* GET users listing. */
router.get('/sharelessons', function(req, res){
 if(req.session.teachersessiondata){
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
 
    MongoClient.connect(url, function(err, db) {
         if (err) throw err;
         var dbo = db.db("KaviPLUS");
      
         myquery = { "teachername_fk": teacherUN };
         
         dbo.collection("lessonmasters").find(myquery).toArray(function(err, result) {
          if(result.length > 0){
            console.log(result.length);
            res.render('lessonslist', {data: result});
           }else{
            res.render('sharesnorecords');
           }
          });       
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});
router.post('/sharenorecords', function(req, res){
    res.render('signin');
});
router.post('/select-sharing', function(req, res) {
 if(req.session.teachersessiondata){
  res.render('sharelessons');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.get('/sharelessonshelp', function(req, res, next) {
  res.render('sharelessonshelp');
});

router.post('/shareindividual', function(req, res) {
 if(req.session.teachersessiondata){
  var lesson_list = req.body.lessonlist;
  sharelesson_arr = lesson_list.split(',');
  var teacherstoshare = req.body.username;
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
 var i = 1;    
 MongoClient.connect(url, function(err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      myquery2 = {username: teacherstoshare}
      dbo.collection("teacherlogins").find(myquery2).toArray(function(err, result) {
        if(result.length>0){
          schlname = result[0].school;
          const forLoop_share = async _ => {
            console.log("am here");
            for (let i = 0; i < sharelesson_arr.length; i++) {
              const deletestatus = await myPromise_share();
              console.log(deletestatus);
              function myPromise_share() {
                return new Promise((resolve, reject) => {     
                myquery = { teachername_fk: teacherUN, lessonname_fk: sharelesson_arr[i], teachernames_shared: teacherstoshare };
                  dbo.collection("lessonsshareds").find(myquery).toArray(function(err, result) {
                  if (err) throw err;
                  if(result.length>0){
                      err
                        ? reject(err) 
                        : resolve("not added");
                    console.log("1 document updated exists");
                  }else{
                    var newLessonsshared = new Lessonsshared({
                    teachername_fk: teacherUN,
                    lessonname_fk: sharelesson_arr[i],
                    teachernames_shared: teacherstoshare,
                    schoolname: schlname
                    });
                    Lessonsshared.createLessonsshared(newLessonsshared, function(err, lessonsshared){
                          err
                            ? reject(err) 
                            : resolve("added");
                    console.log(newLessonsshared);
                   // db.close();
                  });
                  }
                  });

                });
                };
            } 
                    
          }
          var callMyPromise_share = async () => {          
              var result = await (forLoop_share());
              const forLoop_share1 = async _ => {
                console.log("am called");
                for (let j = 0; j < sharelesson_arr.length; j++) {
                  const deletestatus1 = await myPromise_share1();
                    function myPromise_share1() {
                      return new Promise((resolve, reject) => {  
                          myquery2 = { teachername_fk: teacherUN, lessonname: sharelesson_arr[j] };
                          console.log(myquery2);

                         dbo.collection("lessonmasters").find(myquery2).toArray(function(err, result) {
                          if(result.length > 0){
                              var dbo = db.db("KaviPLUS"); 
                              var lessonstatus=2;
                              temp_objid = result[0]._id;
                              myquery3 = { "_id": ObjectId(temp_objid) };
                              var newvalues =  {$set: { "lesssonsharing": parseInt(lessonstatus)}};
                              console.log(newvalues);
                              dbo.collection("lessonmasters").updateOne(myquery3, newvalues, function(err, res) {
                                  err
                                    ? reject(err) 
                                    : resolve("added");
                               console.log("1 document updated newvalues");
                            });
                           }
                          }); 
                      });
                    };
                }
                 res.render('signin'); 
              };
              forLoop_share1();
          };
          
           callMyPromise_share().then(function(result) {
             //var result = await (forLoop1());
            });
        }else{
          req.flash('error', 'No account with that email address exists.');
          res.render('shareindividual')
          console.log("teacher name donot exist");
        }
      });
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/done-sharing', function(req, res) {
if(req.session.teachersessiondata){
   teachersessionuniqID = req.sessionID;
   teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
   teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
   var errors = req.validationErrors();
   var lessonstat = req.body.lessonstat;
   var addlessonstat = req.body.addlessonstat;
   var selectedlessons = req.body.selectedlessonstoshare;
   sharelesson_arr = selectedlessons.split(',');
   if((lessonstat == 1) && (addlessonstat==4)){//Making all lessons public
     MongoClient.connect(url, function(err, db) {
          if (err) throw err;
          var dbo = db.db("KaviPLUS");
        const forLooppublic = async _ => {
         for(i=0;i<sharelesson_arr.length;i++){
          myquery2 = { teachername_fk: teacherUN, lessonname: sharelesson_arr[i] };
          var result = await myPromisepublic();
          console.log(result);
          console.log("await");
          function myPromisepublic() {
           return new Promise((resolve, reject) => { 
              dbo.collection("lessonmasters").find(myquery2).toArray(function(err, result) {
                if(result.length > 0){
                    var dbo = db.db("KaviPLUS"); 
                    var lessonstatus=1;
                    temp_objid = result[0]._id;
                    myquery2 = { "_id": ObjectId(temp_objid) };
                    var newvalues =  {$set: { "lesssonsharing": parseInt(lessonstatus)}};
                    console.log(newvalues);
                    dbo.collection("lessonmasters").updateOne(myquery2, newvalues, function(err, res) {
                        err
                          ? reject(err) 
                          : resolve("updated");
                     console.log("1 document updated newvalues");
                  });
                 }
                }); 
           });
         };
        }
        res.render('signin');
      };
      forLooppublic()
     });
    }else if((lessonstat == 1) && (addlessonstat==2)){//Sharing lessons to individual
      res.render('shareindividual');
    }else if((lessonstat == 1) && (addlessonstat==3)){//sharing lessons with in school
      MongoClient.connect(url, function(err, db) {
       if (err) throw err;
       var dbo = db.db("KaviPLUS");
    
       myquery = { "username": teacherUN };
      function myPromise_shareschool() {
        return new Promise((resolve, reject) => { 
           dbo.collection("teacherlogins").find(myquery).toArray(function(err, result) {
              if (err) throw err;
                console.log(result);
                qryschlname = result[0].school;
                myquery2 = { "school": qryschlname };
                dbo.collection("teacherlogins").find(myquery2).toArray(function(err, results) {
                  err
                  ? reject(err) 
                  : resolve(results);
                  console.log(results);
                 db.close();
                });    
              });   
            });
          };

          var callMyPromise_shareschool = async () => {                    
            var results = await (myPromise_shareschool());
              res.render('teacherslist', {data: results});

            //anything here is executed after result is resolved
            return results;
          };
     
          callMyPromise_shareschool().then(function(results) {
              //db.close();
           });  
       });
    }else{//Sharing lessons to individual
       MongoClient.connect(url, function(err, db) {
          if (err) throw err;
          var dbo = db.db("KaviPLUS");
        const forLoopprivate = async _ => {
         for(i=0;i<sharelesson_arr.length;i++){
          myquery2 = { teachername_fk: teacherUN, lessonname: sharelesson_arr[i] };
          var result = await myPromiseprivate();
          console.log(result);
          console.log("await");
          function myPromiseprivate() {
           return new Promise((resolve, reject) => { 
              dbo.collection("lessonmasters").find(myquery2).toArray(function(err, result) {
                if(result.length > 0){
                    var dbo = db.db("KaviPLUS"); 
                    var lessonstatus=2;
                    temp_objid = result[0]._id;
                    myquery2 = { "_id": ObjectId(temp_objid) };
                    var newvalues =  {$set: { "lesssonsharing": parseInt(lessonstatus)}};
                    console.log(newvalues);
                    dbo.collection("lessonmasters").updateOne(myquery2, newvalues, function(err, res) {
                        err
                          ? reject(err) 
                          : resolve("updated");
                     console.log("1 document updated newvalues");
                  });
                 }
                }); 
           });
         };
        }
        res.render('signin');
      };
      forLoopprivate()
     });
    }
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/teachers-to-share', function(req, res){
  if(req.session.teachersessiondata){ 
     teachersessionuniqID = req.sessionID;
     teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
     teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
     var less_list = req.body.lessonlist;
     var teacher_list = req.body.teacherlist;
     sharelesson_arr = less_list.split(',');
     shareteacher_arr = teacher_list.split(',');
     MongoClient.connect(url, function(err, db) {
          if (err) throw err;
          var dbo = db.db("KaviPLUS");
       const forLoop1 = async _ => {
         for(i=0;i<sharelesson_arr.length;i++){
          var result = await myPromise2();
          console.log(result);
          console.log("await");
          function myPromise2() {
           return new Promise((resolve, reject) => { 
             const forLoop2 = async _ => {
              for(j=0;j<shareteacher_arr.length;j++){
                myquery = { teachername_fk: teacherUN, lessonname_fk: sharelesson_arr[i], teachernames_shared: shareteacher_arr[j] };
                var result = await myPromise1();
                console.log(result);
                function myPromise1() {
                  return new Promise((resolve, reject) => { 
                    dbo.collection("lessonsshareds").find(myquery).toArray(function(err, result) {
                      if (err) throw err;
                      if(result.length>0){
                        err
                          ? reject(err) 
                          : resolve("not added");   
                        console.log("1 document updated exists");
                      }else{
                        var newLessonsshared = new Lessonsshared({
                        teachername_fk: teacherUN,
                        lessonname_fk: sharelesson_arr[i],
                        teachernames_shared: shareteacher_arr[j],
                        schoolname: qryschlname
                        });

                        Lessonsshared.createLessonsshared(newLessonsshared, function(err, lessonsshared){   
                           err
                            ? reject(err) 
                            : resolve("added");                          
                        console.log(newLessonsshared);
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

          var callMyPromise2 = async () => {                    
            var result = await (forLoop2());
            console.log("end loop");
            console.log(result);
            return resolve(result);
          };

          callMyPromise2().then(function(result) {
            //return resolve(result);
                //db.close();
          });
          });
         };
         }
         console.log('End1')
         return("done");
       }; 

        var callMyPromise1 = async () => {                    
            var result = await (forLoop1());

           const forLoop3 = async _ => {
             for(k=0;k<sharelesson_arr.length;k++){
                myquery3 = { teachername_fk: teacherUN, lessonname: sharelesson_arr[k] }; 
                console.log(myquery3);
                    var result1 = await myPromise2();
                      console.log("awai2");
                      console.log(result1);  
                      function myPromise2() {   
                        return new Promise((resolve, reject) => {                       
                        dbo.collection("lessonmasters").find(myquery3).toArray(function(err, results) {
                          console.log(results);
                          if (results.length>0) {
                          var lessonstatus=2;
                          temp_objid = results[0]._id;
                          myquery4 = { "_id": ObjectId(temp_objid) };
                          var newvalues =  {$set: { "lesssonsharing": parseInt(lessonstatus)}};                        
                              dbo.collection("lessonmasters").updateOne(myquery4, newvalues, function(err, res) {  
                                  err
                                    ? reject(err) 
                                    : resolve("added");                                          
                                   console.log(newvalues);
                                   console.log("1 document updated newvalues");
                              });                            
                          }                             
                      });
                    }); 
                  };              
              };
                console.log('End')
                res.render('signin');
               return("done");
             }
            forLoop3();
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


router.post('/cancel-teacherssharing', function(req, res, next) {
  res.render('signin');
});

router.post('/cancel-sharing', function(req, res, next) {
  res.render('signin');
});
router.post('/cancel-category', function(req, res, next) {
  res.render('signin');
});
router.post('/cancelshareind', function(req, res, next) {
  res.render('signin');
});

router.get('/cancel-sharing', function(req, res, next) {
  res.render('signin');
});
router.get('/cancel-category', function(req, res, next) {
  res.render('signin');
});
router.get('/cancelshareind', function(req, res, next) {
  res.render('signin');
});
module.exports = router;
