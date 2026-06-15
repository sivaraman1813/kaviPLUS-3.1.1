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
var Pagedetail = require('../models/pagedetail');
var Lessonmaster = require('../models/lessonmaster');
var Exercisemaster = require('../models/exercisemaster');
var Exercisedetail = require('../models/exercisedetail');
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
var renamearr = [];
var renamearr2 = [];
var teacherarr2 = [];
var orglarr2 = [];
var orglsnarr;
var orglarr;
var orglsnarr2 =[];
var lessonarr;
var exercisearr = [];
var temp_exerTN = [];
var temp_exerLS = [];
var temp_exerOLN = [];
var finalcpyarr = [];
var finalcpyteacharr = [];
var teacherarr;
/* GET users listing. */
/*ManageStudent is handled in this page*/
router.get('/importlessons', function(req, res){

 teachersessionuniqID = req.sessionID;
 teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
 teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);

 MongoClient.connect(url, function(err, db) {
       if (err) throw err;
       var dbo = db.db("KaviPLUS");
    
       myquery = { "teachernames_shared": teacherUN };
       
       dbo.collection("lessonsshareds").find(myquery).toArray(function(err, result) {
        if(result.length > 0){
         res.render('importlessonslist', {data: result});
         }else{
          res.render('importnorecords1');
         }
        });
       
       });
});

router.get('/importlessonshelp', function(req, res, next) {
  res.render('importlessonshelp');
});

router.get('/importlessonspublic', function(req, res){

 teachersessionuniqID = req.sessionID;
 teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
 teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);

 MongoClient.connect(url, function(err, db) {
       if (err) throw err;
       var dbo = db.db("KaviPLUS");
    
       myquery = { "lesssonsharing": 1 };
       
       dbo.collection("lessonmasters").find(myquery).toArray(function(err, result) {
        console.log(result)
        if(result.length > 0){
         res.render('publiclessonslist', {data: result});
         }else{
          res.render('importnorecords2');
         }
        });
       
       });
});

router.post('/norecords', function(req, res){
    res.render('signin');
});

router.post('/rename-sharing', function(req, res){
  var lessonslist = req.body.selectedlessonlist;
  renamearr2 = [];
  renamearr = [];
  orglarr2 = [];
  temp_exerLS = [];
  temp_exerOLN = [];
  temp_exerTN = [];
  exercisearr = [];
  lessonarr = [];
  finalcpyteacharr = [];
  var teacherlist = req.body.selectedteacherlist;
  teacherarr = teacherlist.split(',');
  lessonarr = lessonslist.split(',');
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
 
  MongoClient.connect(url, function(err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      const forLoop = async _ => {
      for (let i = 0; i < lessonarr.length; i++) {
        query={"lessonname": lessonarr[i], "teachername_fk": teacherarr[i]};    
        dbo.collection("lessonmasters").find(query).toArray(function(err, results) {
        console.log(results)
        voiceover = results[0].voiceover;
        });
      myquery={"lessonname": lessonarr[i], "teachername_fk": teacherUN};     
       const updatestatus = await myPromise1();
          function myPromise1() {
            return new Promise((resolve, reject) => { 
            dbo.collection("lessonmasters").find(myquery).toArray(function(err, result) {
            if (err) throw err;
            if(result.length>0){
               renamearr.push(result[0].lessonname);
               teacherarr2.push(teacherarr[i]);
               err
                 ? reject(err) 
                 : resolve("updated");
            }else{
               orglarr2.push(lessonarr[i]);
               finalcpyteacharr.push(teacherarr[i]);
               var newLessonmaster = new Lessonmaster({
                 lessonname: lessonarr[i],
                 teachername_fk: teacherUN,
                 lesssonsharing: "2",
                 voiceover: voiceover
                });

              Lessonmaster.createLessonmaster(newLessonmaster, function(err, user){
                err
                 ? reject(err) 
                 : resolve("updated");  
                console.log(newLessonmaster);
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
              const forLoop1 = async _ => {
                console.log('Starts');
                console.log(finalcpyteacharr);
                console.log(orglarr2.length);
                for (let i = 0; i < orglarr2.length; i++) {
                  console.log(i);
               myquery2={"lessonname_fk": orglarr2[i], "teachername_fk": finalcpyteacharr[i]};
               console.log(myquery2);
                var result = await myPromise2();
                console.log("await");
                function myPromise2() {
                 return new Promise((resolve, reject) => { 
                dbo.collection("pagedetails").find(myquery2).toArray(function(err, results) {
                if (err) throw err;
                      const forLoop2 = async _ => {
                      for(j=0;j<results.length;j++){
                        var ObjectID = require('mongodb').ObjectID;
                        var assert = require('assert');
                        var objectId = new ObjectID();
                        const newObjectId = new ObjectID();

                        // Verify that the hex string is 24 characters long
                        assert.equal(24, objectId.toHexString().length);
                        results[j].teachername_fk = teacherUN;
                        results[j]._id = objectId; 
                          console.log(results[j]);
                          var result1 = await myPromise3();
                          console.log(result1);
                          function myPromise3() {
                          return new Promise((resolve, reject) => { 
                            dbo.collection("pagedetails").insertOne(results[j], function(err, res) {
                            err
                              ? reject(err) 
                              : resolve("added");
                            console.log("1 document inserted");
                            });
                          });
                        };
                      }
                       console.log('End of loop2')
                       return("done");
                       return resolve("done");
                    };
                    
                    var callMyPromise2 = async () => {                    
                      var result = await (forLoop2());
                    };                    

                    callMyPromise2().then(function(result) {
                      return resolve("added");
                          //db.close();
                    });
                });
              });
          };
        }
      }
                     const forLoop4 = async _ => {
                        console.log(exercisearr.length);
                        for(j=0;j<exercisearr.length;j++){
                          myquery={"lessonname_fk": temp_exerLS[j], "teachername_fk": temp_exerTN[j], "exercisename_fk": exercisearr[j]};
                          var result1 = await myPromise5();
                          function myPromise5() {   
                            return new Promise((resolve, reject) => {
                            dbo.collection("exercisedetails").find(myquery).toArray(function(err, results) {
                              const forLoop5 = async _ => {
                                  console.log('Start')
                                   for(i=0;i<results.length;i++) {
                                    var result2 = await myPromise6();
                                    function myPromise6() {   
                                      return new Promise((resolve, reject) => {
                                        var newExercisedetail = new Exercisedetail({
                                            exercisename_fk: results[i].exercisename_fk,
                                            lessonname_fk: temp_exerOLN[j],
                                            exercisetype: results[i].exercisetype,
                                            questiontext: results[i].questiontext,
                                            questionimage: results[i].questionimage,
                                            option1text: results[i].option1text,
                                            option1image: results[i].option1image,
                                            option2text: results[i].option2text,
                                            option2image: results[i].option2image,
                                            option3text: results[i].option3text,
                                            option3image: results[i].option3image,
                                            option4text: results[i].option4text,
                                            option4image: results[i].option4image,
                                            questionnumber: results[i].questionnumber,
                                            answeroption: results[i].answeroption,
                                            teachername_fk: teacherUN
                                          });

                                          Exercisedetail.createExercisedetail(newExercisedetail, function(err, user){
                                           err
                                             ? reject(err) 
                                             : resolve("added");
                                            console.log(user);
                                          });
                                        });
                                    }
                                    
                                  }

                                  console.log('End')
                                  return resolve("done");
                              } //end of forloop5
                              forLoop5();
                            });
                            
                       });
                      } //end of promise5
                          
                     }
                     return("done");
                     res.render('signin');
                        
                   } //end of forloop4
                      const forLoop3 = async _ => {
                           for(k=0;k<orglarr2.length;k++){
                              console.log(lessonarr);                              
                              console.log(orglarr2.length);
                              console.log(orglarr2);
                              query={"lessonname_fk": orglarr2[k], "teachername_fk": finalcpyteacharr[k]}; 
                              console.log("in loop3");
                              console.log(query);
                              console.log(teacherarr[k]);
                                var result1 = await myPromise4();                                    
                                    //console.log(result1);  
                                  function myPromise4() {   
                                    return new Promise((resolve, reject) => {                       
                                    dbo.collection("exercisemasters").find(query).toArray(function(err, results) {
                                      //console.log(results);
                                      console.log(results.length);
                                      for(i=0;i<results.length;i++){
                                        exercisearr.push(results[i].exercisename);
                                        temp_exerTN.push(results[i].teachername_fk);
                                        temp_exerLS.push(results[i].lessonname_fk)
                                        temp_exerOLN.push(results[i].lessonname_fk);
                                        var newExercisemaster = new Exercisemaster({
                                           exercisename: results[i].exercisename,
                                           lessonname_fk: results[i].lessonname_fk,
                                           teachername_fk: teacherUN
                                         });

                                         Exercisemaster.createExercisemaster(newExercisemaster, function(err, user){
                                          /*err
                                            ? reject(err) 
                                            : resolve("added");*/
                                         });
                                      }
                                      return resolve("added");
                                    });
                                }); 
                              }; //end of promise4       
                            };
                            console.log('End')
                            console.log(exercisearr);
                            console.log(exercisearr.length);   
                            console.log(temp_exerOLN);                         
                            return("done");                            
                             

                      } //end of forloop3
                      var result2 = await (forLoop1());
                      var result3 = await (forLoop3());
                      var result4 = await (forLoop4());
      /*if (orglarr2.length>0) {
        forLoop1();
      }*/
      
      return result;
    }
                       
      callMyPromise().then(function(result) {
        //return resolve(result);
            //db.close();
            if(renamearr.length==0){
              res.render('signin');
            }else{
            res.render('renamelessonslist2', {data: renamearr, data1: teacherarr2, data2: renamearr});        
            }
      });      
   });        

});

router.post('/teacher-sharing', function(req, res) {
  var lessonslist = req.body.renamedlessonlist;
  renamearr = [];
  teacherarr2 = [];
  orglsnarr2 = [];
  orglarr2 = [];
  temp_exerLS = [];
  temp_exerOLN = [];
  temp_exerTN = [];
  exercisearr = [];
  finalcpyarr = [];
  lessonarr = [];
  finalcpyteacharr = [];
  var teacherlist = req.body.renamedtchrlist;
  var orglsnslist = req.body.origlessonlist;
  teacherarr = teacherlist.split(',');
  lessonarr = lessonslist.split(',');
  orglsnarr = orglsnslist.split(',');
  console.log(teacherarr);
  console.log(lessonarr);
  console.log(teacherlist);
  console.log(orglsnslist);
  console.log(orglsnarr);
  if (teacherarr == null){
    teacherarr = teacherlist;
  }
  if (lessonarr == null){
    lessonarr = lessonslist;
  }
  if (orglsnarr == null){
    orglsnarr = orglsnslist;
  }
  teachersessionuniqID = req.sessionID;
teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
 teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);

      MongoClient.connect(url, function(err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      const forLoop = async _ => {
      for (let i = 0; i < lessonarr.length; i++) {
        query={"lessonname": orglsnarr[i], "teachername_fk": teacherarr[i]};    
        dbo.collection("lessonmasters").find(query).toArray(function(err, results) {
        console.log(results)
        voiceover = results[0].voiceover;
        });
      myquery={"lessonname": lessonarr[i], "teachername_fk": teacherUN};     
       const updatestatus = await myPromise1();
          function myPromise1() {
            return new Promise((resolve, reject) => { 
            dbo.collection("lessonmasters").find(myquery).toArray(function(err, result) {
            if (err) throw err;
            if(result.length>0){
              renamearr.push(result[0].lessonname);
              teacherarr2.push(teacherarr[i]);
              orglsnarr2.push(orglsnarr[i]);
               console.log(orglsnarr2);
               console.log(renamearr);
               console.log(teacherarr2);
               err
                 ? reject(err) 
                 : resolve("updated");
            }else{
               orglarr2.push(orglsnarr[i]);
               finalcpyarr.push(lessonarr[i]);
               finalcpyteacharr.push(teacherarr[i]);
               var newLessonmaster = new Lessonmaster({
                 lessonname: lessonarr[i],
                 teachername_fk: teacherUN,
                 lesssonsharing: "2",
                 voiceover: voiceover
                });

              Lessonmaster.createLessonmaster(newLessonmaster, function(err, user){
                err
                 ? reject(err) 
                 : resolve("updated");  
                console.log(newLessonmaster);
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
              const forLoop1 = async _ => {
                console.log('Starts');
                console.log(orglarr2);
                for (let i = 0; i < orglarr2.length; i++) {
               myquery2={"lessonname_fk": orglarr2[i], "teachername_fk": finalcpyteacharr[i]};
                var result = await myPromise2();
                console.log(result);
                console.log("await");
                function myPromise2() {
                 return new Promise((resolve, reject) => { 
                dbo.collection("pagedetails").find(myquery2).toArray(function(err, results) {
                if (err) throw err;
                  console.log(results);
                      const forLoop2 = async _ => {
                      for(j=0;j<results.length;j++){
                        var ObjectID = require('mongodb').ObjectID;
                        var assert = require('assert');
                        var objectId = new ObjectID();
                        const newObjectId = new ObjectID();

                        // Verify that the hex string is 24 characters long
                        assert.equal(24, objectId.toHexString().length);
                        results[j].teachername_fk = teacherUN;
                        results[j].lessonname_fk = finalcpyarr[i];
                        results[j]._id = objectId; 
                          console.log(results[j]);
                          var result1 = await myPromise3();
                          console.log(result1);
                          function myPromise3() {
                          return new Promise((resolve, reject) => { 
                            dbo.collection("pagedetails").insertOne(results[j], function(err, res) {
                            err
                              ? reject(err) 
                              : resolve("added");
                            console.log("1 document inserted");
                            });
                          });
                        };
                      }
                       console.log('End')
                       return("done");
                       return resolve("done");
                    };
                    
                    var callMyPromise2 = async () => {                    
                      var result = await (forLoop2());
                      console.log("end loop");
                      
                      //return result;
                    };

                    callMyPromise2().then(function(result) {
                      return resolve("added");
                          //db.close();
                    });
                });
              });
          };
        }
      }

                 const forLoop4 = async _ => {
                    console.log(exercisearr.length);
                    for(j=0;j<exercisearr.length;j++){
                      myquery={"lessonname_fk": temp_exerLS[j], "teachername_fk": temp_exerTN[j], "exercisename_fk": exercisearr[j]};
                      var result1 = await myPromise5();
                      function myPromise5() {   
                        return new Promise((resolve, reject) => {
                        dbo.collection("exercisedetails").find(myquery).toArray(function(err, results) {
                          const forLoop5 = async _ => {
                          console.log('Start')
                           for(i=0;i<results.length;i++) {
                            var result2 = await myPromise6();
                            function myPromise6() {   
                              return new Promise((resolve, reject) => {
                                var newExercisedetail = new Exercisedetail({
                                    exercisename_fk: results[i].exercisename_fk,
                                    lessonname_fk: temp_exerOLN[j],
                                    exercisetype: results[i].exercisetype,
                                    questiontext: results[i].questiontext,
                                    questionimage: results[i].questionimage,
                                    option1text: results[i].option1text,
                                    option1image: results[i].option1image,
                                    option2text: results[i].option2text,
                                    option2image: results[i].option2image,
                                    option3text: results[i].option3text,
                                    option3image: results[i].option3image,
                                    option4text: results[i].option4text,
                                    option4image: results[i].option4image,
                                    questionnumber: results[i].questionnumber,
                                    answeroption: results[i].answeroption,
                                    teachername_fk: teacherUN
                                  });

                                  Exercisedetail.createExercisedetail(newExercisedetail, function(err, user){
                                   err
                                     ? reject(err) 
                                     : resolve("added");
                                    console.log(user);
                                  });
                                });
                            }
                            
                          }

                              console.log('End')
                              return resolve("done");
                          } //end of forloop5
                          forLoop5();
                        });
                        
                   });
                  } //end of promise5
                      
                 }
                 return("done");
                 res.render('signin');
                    
               } //end of forloop4
                  const forLoop3 = async _ => {
                       for(k=0;k<orglarr2.length;k++){
                          console.log(orglarr2.length);
                          console.log(orglarr2);
                          query={"lessonname_fk": orglarr2[k], "teachername_fk": finalcpyteacharr[k]}; 
                          console.log("in loop3");
                          console.log(query);
                          console.log(teacherarr[k]);
                            var result1 = await myPromise4();                                    
                                //console.log(result1);  
                              function myPromise4() {   
                                return new Promise((resolve, reject) => {                       
                                dbo.collection("exercisemasters").find(query).toArray(function(err, results) {
                                  console.log(results);
                                  console.log(results.length);
                                  for(i=0;i<results.length;i++){
                                    exercisearr.push(results[i].exercisename);
                                    temp_exerTN.push(results[i].teachername_fk);
                                    temp_exerLS.push(results[i].lessonname_fk)
                                    temp_exerOLN.push(finalcpyarr[k]);
                                    var newExercisemaster = new Exercisemaster({
                                       exercisename: results[i].exercisename,
                                       lessonname_fk: finalcpyarr[k],
                                       teachername_fk: teacherUN
                                     });

                                     Exercisemaster.createExercisemaster(newExercisemaster, function(err, user){
                                      /*err
                                        ? reject(err) 
                                        : resolve("added");*/
                                     });
                                  }
                                  return resolve("added");
                                });
                            }); 
                          }; //end of promise4       
                        };
                        console.log('End')
                        console.log(exercisearr.length);                            
                        return("done");                            
                         
                  } //end of forloop3
                  var result2 = await (forLoop1());
                  var result3 = await (forLoop3());
                  var result4 = await (forLoop4());
    
      
      return result;
    }
                       
      callMyPromise().then(function(result) {
        //return resolve(result);
            //db.close();
            if(renamearr.length==0){
              res.render('signin');
            }else{
            res.render('renamelessonslist2', {data: renamearr, data1: teacherarr2, data2: orglsnarr2});        
            }
      });      
   });        
                   //  your code here                
});

router.post('/teacher2-sharing', function(req, res) {
  var lessonslist = req.body.renamedlessonlist2;
  renamearr = [];
  teacherarr2 = [];
  orglsnarr2 = [];
  orglarr2 = [];
  temp_exerLS = [];
  temp_exerOLN = [];
  temp_exerTN = [];
  exercisearr = [];
  lessonarr = [];
  finalcpyarr = [];
  finalcpyteacharr = [];
  var teacherlist = req.body.renamedtchrlist2;
  var orglsnslist = req.body.origlessonlist2;
  teacherarr = teacherlist.split(',');
  lessonarr = lessonslist.split(',');
  orglsnarr = orglsnslist.split(',');
  if (teacherarr == null){
    teacherarr = teacherlist;
  }
  if (lessonarr == null){
    lessonarr = lessonslist;
  }
  if (orglsnarr == null){
    orglsnarr = orglsnslist;
  }
 teachersessionuniqID = req.sessionID;
 teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
 teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
      MongoClient.connect(url, function(err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      const forLoop = async _ => {
      for (let i = 0; i < lessonarr.length; i++) {
      myquery={"lessonname": lessonarr[i], "teachername_fk": teacherUN};     
      query={"lessonname": orglsnarr[i], "teachername_fk": teacherarr[i]};    
        dbo.collection("lessonmasters").find(query).toArray(function(err, results) {
        console.log(results)
        voiceover = results[0].voiceover;
        });
       const updatestatus = await myPromise1();
          function myPromise1() {
            return new Promise((resolve, reject) => { 
            dbo.collection("lessonmasters").find(myquery).toArray(function(err, result) {
            if (err) throw err;
            if(result.length>0){
              renamearr.push(result[0].lessonname);
              teacherarr2.push(teacherarr[i]);
              orglsnarr2.push(orglsnarr[i]);
               console.log(orglsnarr2);
               console.log(renamearr);
               console.log(teacherarr2);
               err
                 ? reject(err) 
                 : resolve("updated");
            }else{
               orglarr2.push(orglsnarr[i]);
               finalcpyarr.push(lessonarr[i]);
               finalcpyteacharr.push(teacherarr[i]);
               var newLessonmaster = new Lessonmaster({
                 lessonname: lessonarr[i],
                 teachername_fk: teacherUN,
                 lesssonsharing: "2",
                 voiceover: voiceover
                });

              Lessonmaster.createLessonmaster(newLessonmaster, function(err, user){
                err
                 ? reject(err) 
                 : resolve("updated");  
                console.log(newLessonmaster);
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
              const forLoop1 = async _ => {
                console.log('Starts');
                console.log(orglarr2);
                console.log(finalcpyarr);
                for (let i = 0; i < orglarr2.length; i++) {
               myquery2={"lessonname_fk": orglarr2[i], "teachername_fk": finalcpyteacharr[i]};
                var result = await myPromise2();
                console.log(result);
                console.log("await");
                function myPromise2() {
                 return new Promise((resolve, reject) => { 
                dbo.collection("pagedetails").find(myquery2).toArray(function(err, results) {
                if (err) throw err;
                  console.log(results);
                      const forLoop2 = async _ => {
                      for(j=0;j<results.length;j++){
                        var ObjectID = require('mongodb').ObjectID;
                        var assert = require('assert');
                        var objectId = new ObjectID();
                        const newObjectId = new ObjectID();

                        // Verify that the hex string is 24 characters long
                        assert.equal(24, objectId.toHexString().length);
                        results[j].teachername_fk = teacherUN;
                        results[j].lessonname_fk = finalcpyarr[i];
                        results[j]._id = objectId; 
                          console.log(results[j]);
                          var result1 = await myPromise3();
                          console.log(result1);
                          function myPromise3() {
                          return new Promise((resolve, reject) => { 
                            dbo.collection("pagedetails").insertOne(results[j], function(err, res) {
                            err
                              ? reject(err) 
                              : resolve("added");
                            console.log("1 document inserted");
                            });
                          });
                        };
                      }
                       console.log('End')
                       return("done");
                       return resolve("done");
                    };
                    
                    var callMyPromise2 = async () => {                    
                      var result = await (forLoop2());
                      
                    };

                    callMyPromise2().then(function(result) {                      
                      return resolve("added");
                          //db.close();
                 });
                });
              });
          };
        }
      }
            const forLoop4 = async _ => {
              console.log(exercisearr.length);
              for(j=0;j<exercisearr.length;j++){
                myquery={"lessonname_fk": temp_exerLS[j], "teachername_fk": temp_exerTN[j], "exercisename_fk": exercisearr[j]};
                var result1 = await myPromise5();
                function myPromise5() {   
                  return new Promise((resolve, reject) => {
                  dbo.collection("exercisedetails").find(myquery).toArray(function(err, results) {
                    const forLoop5 = async _ => {
                        console.log('Start')
                         for(i=0;i<results.length;i++) {
                          var result2 = await myPromise6();
                          function myPromise6() {   
                            return new Promise((resolve, reject) => {
                              var newExercisedetail = new Exercisedetail({
                                  exercisename_fk: results[i].exercisename_fk,
                                  lessonname_fk: temp_exerOLN[j],
                                  exercisetype: results[i].exercisetype,
                                  questiontext: results[i].questiontext,
                                  questionimage: results[i].questionimage,
                                  option1text: results[i].option1text,
                                  option1image: results[i].option1image,
                                  option2text: results[i].option2text,
                                  option2image: results[i].option2image,
                                  option3text: results[i].option3text,
                                  option3image: results[i].option3image,
                                  option4text: results[i].option4text,
                                  option4image: results[i].option4image,
                                  questionnumber: results[i].questionnumber,
                                  answeroption: results[i].answeroption,
                                  teachername_fk: teacherUN
                                });

                                Exercisedetail.createExercisedetail(newExercisedetail, function(err, user){
                                 err
                                   ? reject(err) 
                                   : resolve("added");
                                  console.log(user);
                                });
                              });
                          }
                          
                        }

                        console.log('End')
                        return resolve("done");
                    } //end of forloop5
                    forLoop5();
                  });
                  
             });
            } //end of promise5
                
           }
           return("done");
           res.render('signin');
              
         } //end of forloop4
            const forLoop3 = async _ => {
                 for(k=0;k<orglarr2.length;k++){
                    console.log(orglarr2.length);
                    console.log(orglarr2);

                    query={"lessonname_fk": orglarr2[k], "teachername_fk": finalcpyteacharr[k]}; 
                    console.log("in loop3");
                    console.log(query);
                    console.log(teacherarr[k]);
                      var result1 = await myPromise4();                                    
                          //console.log(result1);  
                        function myPromise4() {   
                          return new Promise((resolve, reject) => {                       
                          dbo.collection("exercisemasters").find(query).toArray(function(err, results) {
                            console.log(results);
                            console.log(results.length);
                            for(i=0;i<results.length;i++){
                              exercisearr.push(results[i].exercisename);
                              temp_exerTN.push(results[i].teachername_fk);
                              temp_exerLS.push(results[i].lessonname_fk)
                              temp_exerOLN.push(finalcpyarr[k]);
                              var newExercisemaster = new Exercisemaster({
                                 exercisename: results[i].exercisename,
                                 lessonname_fk: finalcpyarr[k],
                                 teachername_fk: teacherUN
                               });

                               Exercisemaster.createExercisemaster(newExercisemaster, function(err, user){
                                /*err
                                  ? reject(err) 
                                  : resolve("added");*/
                               });
                            }
                            return resolve("added");
                          });
                      }); 
                    }; //end of promise4       
                  };
                  console.log('End')
                  console.log(exercisearr.length);                            
                  return("done");                            
                   
            } //end of forloop3
            var result2 = await (forLoop1());
            var result3 = await (forLoop3());
            var result4 = await (forLoop4());

      return result;
    }
                       
      callMyPromise().then(function(result) {

            if(renamearr.length==0){
              res.render('signin');
            }else{
            res.render('renamelessonslist', {data: renamearr, data1: teacherarr2, data2: orglsnarr2});        
            }
      });      
   });    
  //res.render('signin');
});

router.post('/cancelrename1-sharing', function(req, res, next) {
  res.render('signin');
});
router.post('/cancelrename2-sharing', function(req, res, next) {
  res.render('signin');
});
router.post('/cancelrename-sharing', function(req, res, next) {
  res.render('signin');
});
module.exports = router;
