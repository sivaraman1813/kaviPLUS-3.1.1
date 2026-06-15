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
var Assignedlesson = require('../models/assignedlesson');
var del_stuid;
var del_stuname;
var edit_stuid;
var app = express();
var sessionid;
var teachersessiondata;
var teachersessionuniqID;
var teacherUN;
var query;
var myquery;
var myquery2;
var deletestudentidarr;
var deletestudentnamearr;
/* GET users listing. */
/*ManageStudent is handled in this page*/
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
  res.send(JSON.stringify(req.cookies))
});

router.get('/register', function(req, res, next) {
  res.render("register",{title:'Register'});
});


router.post('/back_register', function(req, res, next) {
  res.render('signin');
});

router.post('/student_register', upload.single('profileimage') ,function(req, res, next) {
if(req.session.teachersessiondata){
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  req.session.teachersessiondata = teachersessiondata;
  console.log(req.session.teachersessiondata);

  var name = req.body.name;
  var username = req.body.username + "_" + teacherUN;
  var studentname = req.body.username;
  var password = req.body.password;
  var password2 = req.body.password2;
  var age = req.body.age;
  var school = req.body.school;
  var classname = req.body.classname;
  var ilike = req.body.ilike;
  var idislike = req.body.idislike;
  var backgroundcolor = req.body.bgcolor;
  var scancolor = req.body.scancolor;
  var textcolor = req.body.textcolor;
  var textsize = req.body.textsize;
  var operationalmode = req.body.operationalmode;
  console.log(req.body.textcolor);
  // Form Validator
/*  req.checkBody('name','Name field is required').notEmpty();
  req.checkBody('username','Username field is required').notEmpty();*/
  req.checkBody('password','Password field is required').notEmpty();
  req.checkBody('password2','Passwords do not match').equals(req.body.password);
  // Check Errors
  if(scancolor==""){
     scancolor = "#ffff00";
  }
  if(backgroundcolor==""){
    backgroundcolor="#a5e6e2";
  }
  if(textcolor==""){
     textcolor = "#000000";
  }
  if(textsize==""){
     textsize = "20px";
  }
  if(operationalmode==""){
    operationalmode = 1;
  }
  var errors = req.validationErrors();

  if(errors){
    res.render('register', {
      errors: errors
    });
  } else{
    try {  
      MongoClient.connect(url, function(err, db) {
        if (err) throw err;
        var dbo = db.db("KaviPLUS");
        myquery = { username: username, teachername_fk: teacherUN };
        dbo.collection("users").find(myquery).toArray(function(err, result) {
          if (err) throw err;
          if(result.length > 0){
            req.flash('error', 'Choose different username, Already Exist');
            res.render('register');
            db.close();
          }else{
                function myPromise() {
                   return new Promise((resolve, reject) => {
                     var newUser = new User({
                      name: name,
                      username: username,
                      studentname: studentname,
                      password: password,
                      age: age,
                      school: school,
                      classname: classname,
                      ilike: ilike,
                      idislike: idislike,
                      backgroundcolor: backgroundcolor,
                      scancolor: scancolor,
                      textcolor: textcolor,
                      textsize: textsize,
                      operationalmode: operationalmode,
                      teachername_fk: teacherUN
                    });

                    User.createUser(newUser, function(err, user){
                      err
                        ? reject(err) 
                        : resolve("added");  
                      console.log(user);                      
                    });

                 });
                };

                var callMyPromise = async () => {                    
                    var result = await (myPromise());
                     req.flash('success', 'You have successfully added a Student. Please pass on the username and password along with your email id to your student, for them to login. Don’t forget to create and assign lessons for them to view.');
                      res.render('register');
                    //anything here is executed after result is resolved
                    return result;
                 };
             
                callMyPromise().then(function(result) {
                    db.close();
                 });
          }          
        });
      });
     } catch (e) {
       next(e)
     } 
   }
  }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.get('/student_register', upload.single('profileimage') ,function(req, res, next) {
if(req.session.teachersessiondata){
 
    res.render('register');
                  
  }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.get('/editdeletestudent', function(req, res, next) {
  if(req.session.teachersessiondata){
    MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    teachersessionuniqID = req.sessionID;
    teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
    teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
    req.session.teachersessiondata = teachersessiondata;

    myquery = { teachername_fk: teacherUN };
    dbo.collection("users").find(myquery).toArray(function(err, result) {
      if (err) throw err;
      if(result.length>0){
        res.render('editdeletestudent', {data: result});
        console.log(result);
        db.close();
      }else{
        res.render('displaynorecordsstudents');
      }
      
    });
  });
}else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
}
});

router.post('/norecordsdisplay', function(req, res, next) {
  res.render('signin');
});


router.get('/edit-student-data', function(req, res, next) {
  if(req.session.teachersessiondata){

       //edit_stuid  = req.body.studentid_storage;
     teachersessionuniqID = req.sessionID;
     teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
     edit_stuid = teachersessiondata.getpageID(teachersessionuniqID);
    MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    myquery = {"_id": ObjectId(edit_stuid)  };
      dbo.collection("users").find(myquery).toArray(function(err, result) {
      if (err) throw err;
      res.render('updatestudentdetails', {data: result});
      db.close();
      });
   });
      
  }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
 
});

router.post('/edit-student-data', function(req, res, next) {
  if(req.session.teachersessiondata){
     edit_stuid  = req.body.studentid_storage;
     teachersessionuniqID = req.sessionID;
     teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
     teachersessiondata.setpageID(teachersessionuniqID,edit_stuid);
     req.session.teachersessiondata = teachersessiondata;
    MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    myquery = {"_id": ObjectId(edit_stuid)  };
      dbo.collection("users").find(myquery).toArray(function(err, result) {
      if (err) throw err;
      res.render('updatestudentdetails', {data: result});
      db.close();
      });
   });
  }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
 
});

router.get('/managestudentshelp', function(req, res, next) {
  res.render('managestudentshelp');
});

router.get('/addstudentshelp', function(req, res, next) {
  res.render('addstudentshelp');
});

router.get('/editstudentshelp', function(req, res, next) {
  res.render('editstudentshelp');
});

router.post('/delete-student-data', async function(req, res, next) {
 if(req.session.teachersessiondata){ 
    del_stuid = req.body.studentid_storage;
    deletestudentidarr = del_stuid.split(',');
    del_stuname = req.body.studentname_storage;
    deletestudentnamearr = del_stuname.split(',');
    console.log(deletestudentidarr);
 // try {
    MongoClient.connect(url, function(err, db) {
      if (err) throw err;
       var dbo = db.db("KaviPLUS");
            const forLoop = async _ => {
              console.log('Start')
              for (let index = 0; index < deletestudentidarr.length; index++) {
                const fruit = deletestudentidarr[index];
                console.log(deletestudentidarr[index]);
                  teachersessionuniqID = req.sessionID;
                  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
                  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
                  query = { "studentname": deletestudentnamearr[index], teachername_fk: teacherUN, status: "assigned" };
                  myquery = { "_id": ObjectId(deletestudentidarr[index]) };
                  const deletestatus = await myPromise();

                function myPromise() {
                   return new Promise((resolve, reject) => {
                      dbo.collection("assignedlessons").find(query).toArray(function(err, results) {
                        console.log(results);
                        if (results.length > 0) {
                            err
                              ? reject(err) 
                              : resolve("not deleted");  
                        }else{
                            dbo.collection("users").deleteOne(myquery, function(err, obj) {
                               err
                                ? reject(err) 
                                : resolve("deleted");                           
                            console.log("1 document deleted");
                          });
                      }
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
              console.log(result);   
                myquery2 = { teachername_fk: teacherUN }; 
                  dbo.collection("users").find(myquery2).toArray(function(err, result) {
                    if (err) throw err;
                    req.flash('success', 'successfully deleted student data');
                    res.render('editdeletestudent', {data: result});
                  });
                
                return result;
            };

            callMyPromise().then(function(result) {
            //db.close();
            });
            
          });
    /*  } catch (e) {
        next(e)
      }*/
  }else{
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }   

});

router.post('/done-edit-studentdata', async function(req, res, next) {

if(req.session.teachersessiondata){ 
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  teacherUN = teachersessiondata.getTeacherUN(teachersessionuniqID);
  myquery2 = { teachername_fk: teacherUN }; 
  edit_stuid = teachersessiondata.getpageID(teachersessionuniqID);
  var name = req.body.name;
  var username = req.body.username + "_" + teacherUN;
  var studentname = req.body.username;
  var password = req.body.password;
  var password2 = req.body.password2;
  var age = req.body.age;
  var school = req.body.school;
  var classname = req.body.classname;
  var ilike = req.body.ilike;
  var idislike = req.body.idislike;
  var backgroundcolor = req.body.favbgcolor;
  var scancolor = req.body.favscancolor;
  var textcolor = req.body.favtextcolor;
  var operationalmode = req.body.operationalmode;

  var newstudentpassword;
//try {
    MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
        myquery = { "_id": ObjectId(edit_stuid) };
        function myPromise() {
          return new Promise((resolve, reject) => {
             bcrypt.genSalt(10, function(err, salt) {
              bcrypt.hash(password, salt, function(err, hash) {
                newstudentpassword = hash;
                var newvalues = { $set: { name: name, username: username, studentname: studentname, password: newstudentpassword, age: age, school: school, classname: classname, ilike: ilike, idislike: idislike, backgroundcolor: backgroundcolor, scancolor: scancolor, textcolor: textcolor, operationalmode: operationalmode } };
                dbo.collection("users").updateOne(myquery, newvalues, function(err, res) {
                    err
                      ? reject(err) 
                      : resolve("updated");
                  console.log("1 document updated");             
                });        
              });
             });
          });
        };

        var callMyPromise = async () => {
                
                var result = await (myPromise());
                 dbo.collection("users").find(myquery2).toArray(function(err, result) {
                  if (err) throw err;
                  req.flash('success', 'Student is edited successfully');
                  res.render('editdeletestudent', {data: result});
                  console.log(result);
                });
                //anything here is executed after result is resolved
                return result;
             };
         
        callMyPromise().then(function(result) {
          //  db.close();
         });
    });
/*} catch (e) {
     next(e)
}*/
}else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
}

});

router.post('/studentsettings', function(req, res, next) {
 if(req.session.teachersessiondata){ 
  res.render('color');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/editstudentsettings', function(req, res, next) {
 if(req.session.teachersessiondata){ 
  var bgcolor = req.body.favbgcolor;
  var scancolor = req.body.favscancolor;
  var textcolor = req.body.favtextcolor;
  var operationalmode = req.body.operationalmode;
  res.render('editcolor');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/back_student', function(req, res, next) {
 if(req.session.teachersessiondata){ 
  res.render('signin');
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});



module.exports = router;
