var express = require('express');
var router = express.Router();
var multer = require('multer');
var upload = multer({ dest: './uploads' });
var passport = require('passport');
var passport1 = require('passport');
var LocalStrategy = require('passport-local').Strategy;
var LocalStrategy1 = require('passport-http').Strategy;
var MongoClient = require('mongodb').MongoClient;
var session = require('express-session');
var url = process.env.MONGODB_URI || "mongodb://localhost:27017/";
var mongo = require('mongodb');
var ObjectId = require('mongodb').ObjectID;
var bcrypt = require('bcryptjs');
var imgpathe = "/img/vegetables/1.jpg";
var imgpathe2 = "/img/vegetables/1.jpg";
var imgsplit;
var stuimgsplit;
var imgtemp;
var textsplit;
var stutextsplit;
var stuimgtemp;
var texttemp;
var stutexttemp;
var assignsplit;
var assignstudentlist;
var selpageid;
var selquesid;
var selpagenumber;
var temp_objid;
var User = require('../models/user');
var Pagedetail = require('../models/pagedetail');
var Lessonmaster = require('../models/lessonmaster');
var Assignedlesson = require('../models/assignedlesson');
var Exercisemaster = require('../models/exercisemaster');
var Exercisedetail = require('../models/exercisedetail');
var Exerciseresult = require('../models/exerciseresult');
var Teacherlogin = require('../models/teacherlogin')
var Sessionmanagement = require('../models/sessionmanagement');
var Studentsessiondata = require('../models/studentsessiondata');
var Teachersessiondata = require('../models/teachersessiondata');
var lessonid = 0;
var temp;
var pagenumber = 0;
var questionnumber = 0;
var category_name;
var flag = 0;
var questext;
var quesimage;
var option1image;
var option1text;
var option2image;
var option2text;
var option3image;
var option3text;
var option4image;
var option4text;
var answeroption;
var exe_lessname;
var exe_exercisename;
var selexercisename;
var sellessonname;
var del_stuid;
var edit_stuid;
var temp_stuname;
var arr;
var stu_sellesson;
var stu_selexercise;
var ivalue;
var pagnum;
var totalpagnum;
var totalquesnum;
var exernextflag;
var exerprevflag;
var nxtflag;
var prevflag;
var totalPages;
var currentpg;
var remainingcont;
var contnxtflag;
var exercontnxtflag;
var exercontprevflag = 0;
var contprevflag;
var exerciseflag;
var exerpagnum;
var studentoption;
var teacheroption;
var answerflag;
var prevexerflag;
var exer_objid;
var answercountflag;
var totalquestions;
var totalrightans;
var totalwrongans;
var teacherusername;
var teacherpassword;
var del_teacherid;
var edit_teacherid;
var lessonsel_assign;
var stu_arr;
var assignedstudent_arr;
var tempvalue;
var assignflag;
var app = express();
var sessionid;
var studentsessiondata;
var teachersessiondata;
var studentuiqID;
var studentsessionuniqID;
var teachersessionuniqID;
var temp_teachername;
var teacherUN;
var operationalmode;
var backgroundcolor;
var scancolor;
var textcolor;
var textsize;
var cookieParser = require('cookie-parser');
var http = require('http')
var teachername;
var studentOM;
var studentBG;
var studentSC;
var studentTS;
var existquery;
var existflag;
var attemptscnt = 1;
var tmpattemptcnt;
var atmpcnt;
var exertotalQN;
var exercisetype;
var voiceover;
var studentlanguage;
var f1, f2, f3, f4, f5, f6, f7, f8, f9;
var indicTTS;
var mysort = { pagenumber: 1 };
kannada_voiceover = 0;
/* GET users listing. */
router.get('/', function (req, res, next) {
  res.send('respond with a resource');
  res.send(JSON.stringify(req.cookies))
});


router.post('/studentlogintext', function (req, res) {
  res.render('students/studentlogintext');
});

router.post('/loginimage', function (req, res) {
  res.render('students/studentloginimage');
});

router.post('/studentcancellogin', function (req, res) {
  return res.redirect('/');
});

router.post('/studenttextlogin',
  passport.authenticate('local', { failureRedirect: '/', failureFlash: 'Invalid username or password' }),
  function (req, res) {
    if (req.session.studentsessiondata) {
      req.session.studentsessiondata = null;
      console.log("am destroyed");

    }
    temp_stuname = req.body.studentusername;
    console.log(temp_stuname);
    var finalarr = [];
    teachername = req.body.email;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata ? req.session.studentsessiondata : {});
    studentsessionuniqID = req.sessionID;
    //studentsessiondata.generateArray();
    studentsessiondata.add(studentsessionuniqID, temp_stuname, teachername, "", 0, 0, "", 0, 0, 0, 0, 0, 0, 0, "", 0, 0, "", 0);
    req.session.studentsessiondata = studentsessiondata;

    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");

      myquery = { "studentname": temp_stuname, "teachername_fk": teachername };
      query = { "studentname": temp_stuname, "teachername_fk": teachername };
      function myPromise_login() {
        return new Promise((resolve, reject) => {
          dbo.collection("users").find(query).toArray(function (err, results) {
            if (err) throw err;
            //res.render('editdeletelessons', {data: result});
            console.log(results);
            if (results.length > 0) {
              operationalmode = results[0].operationalmode;
              backgroundcolor = results[0].backgroundcolor;
              scancolor = results[0].scancolor;
              textcolor = results[0].textcolor;
              textsize = results[0].textsize;
              console.log(operationalmode);
              studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
              studentsessiondata.setStudentOM(studentsessionuniqID, operationalmode);
              studentsessiondata.setStudentBG(studentsessionuniqID, backgroundcolor);
              studentsessiondata.setStudentSC(studentsessionuniqID, scancolor);
              studentsessiondata.setStudentTC(studentsessionuniqID, textcolor);
              studentsessiondata.setStudentTS(studentsessionuniqID, textsize);
              req.session.studentsessiondata = studentsessiondata;
              console.log(req.session.studentsessiondata);
            }
            return resolve("done");
            db.close();
          });
        });
      };

      var callMyPromise_login = async () => {
        var result = await (myPromise_login());
        // if(result.length>0){
        dbo.collection("assignedlessons").distinct('language_fk', myquery, function (err, result) {
          //dbo.collection("assignedlessons").find(myquery).toArray(function(err, result) {
          if (err) throw err;
          console.log("hi");
          console.log(result);

          if (result.length > 0) {
            console.log("unique is")
            console.log(finalarr);
            console.log("uniquee is")
            /*var unique = finalarr.filter((v, i, a) => a.indexOf(v) === i);
            console.log(unique);*/
            res.render('students/languageselection', { data: result });
            db.close();
          } else {
            res.render('students/displaynolessons');
          }

        });
        //   }

        //anything here is executed after result is resolved
        return result;
      };

      callMyPromise_login().then(function (result) {
        //db.close();
      });





    });


  });

passport.serializeUser(function (user, done) {
  done(null, user.id);
});

passport.deserializeUser(function (id, done) {
  User.getUserById(id, function (err, user) {
    done(err, user);
  });
});

passport.use(new LocalStrategy(function (username, password, done) {
  User.getUserByUsername(username, function (err, user) {
    console.log(user);
    if (err) throw err;
    if (!user) {
      return done(null, false, { message: 'Unknown User' });
    }

    User.comparePassword(password, user.password, function (err, isMatch) {
      if (err) return done(err);
      if (isMatch) {
        return done(null, user);
      } else {
        return done(null, false, { message: 'Invalid Password' });
      }
    });
  });
}));



router.post('/languageselection', function (req, res) {
  studentlanguage = req.body.languagesel;
  studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
  temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
  teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
  studentsessiondata.setStudentLANG(studentsessionuniqID, studentlanguage);
  req.session.studentsessiondata = studentsessiondata;
  MongoClient.connect(url, function (err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");

    myquery = { "studentname": temp_stuname, "teachername_fk": teachername, "language_fk": studentlanguage };

    dbo.collection("assignedlessons").find(myquery).toArray(function (err, result) {
      if (err) throw err;
      console.log(result);
      var a = result.length;
      var b = 5;
      var x = parseInt(a / b);
      remainingcont = a % b
      if (remainingcont != 0) {
        totalPages = parseInt(a / b) + 1
        console.log(remainingcont);
        console.log(totalPages);
      }
      else {
        totalPages = parseInt(a / b)
        console.log(totalPages);
      }
      studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
      studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
      studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
      studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
      studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
      studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
      console.log(studentSC);
      currentpg = 1;
      contprevflag = 1;
      if (studentlanguage = "English") {
        studentlanguage = "UK" + " " + studentlanguage;
      }
      console.log(studentlanguage);
      if (currentpg == totalPages) {
        contnxtflag = 1;
        res.render('students/lessoncontent', { data: result, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, studentlanguage: studentlanguage });
      } else {
        contnxtflag = 0;
        res.render('students/lessoncontent', { data: result, currentpg: currentpg, totalPages: totalPages, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, StudentTC: studentTC, studentlanguage: studentlanguage });
      }

      db.close();
    });

  });
});


router.post('/prevcontent', function (req, res) {
  if (req.session.studentsessiondata) {
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      studentsessionuniqID = req.sessionID;
      studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
      temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
      teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
      studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
      studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
      studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
      studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
      studentlanguage = studentsessiondata.getStudentLANG(studentsessionuniqID);
      myquery = { "studentname": temp_stuname, "teachername_fk": teachername, "language_fk": studentlanguage };
      dbo.collection("assignedlessons").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        console.log(result);
        currentpg = currentpg - 1;
        if (currentpg == 1) {
          contprevflag = 1;
        }
        if (studentlanguage = "English") {
          studentlanguage = "UK" + " " + studentlanguage;
        }
        if (currentpg == totalPages) {
          contnxtflag = 1;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, StudentTC: studentTC });
        } else {
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, contprevflag: contprevflag, totalPages: totalPages, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, StudentTC: studentTC });
        }
        db.close();
      });
    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/prevexercontent', function (req, res) {
  if (req.session.studentsessiondata) {
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      studentsessionuniqID = req.sessionID;
      studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
      temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
      teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
      stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
      studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
      studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
      studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
      studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
      myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
      dbo.collection("exercisemasters").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        console.log(result);
        currentpg = currentpg - 1;
        if (currentpg == totalPages) {
          contnxtflag = 1;
          res.render('students/exercisecontent', { data: result, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, contnxtflag: contnxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, StudentTC: studentTC });
        } else {
          res.render('students/exercisecontent', { data: result, currentpg: currentpg, totalPages: totalPages, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, StudentTC: studentTC });
        }
        db.close();
      });
    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/nextexercontent', function (req, res) {
  if (req.session.studentsessiondata) {
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      studentsessionuniqID = req.sessionID;
      studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
      temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
      teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
      stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
      studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
      studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
      studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
      studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
      myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
      dbo.collection("exercisemasters").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        console.log(result);
        currentpg = currentpg + 1;
        if (currentpg == totalPages) {
          contnxtflag = 1;
          res.render('students/exercisecontent', { data: result, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, contnxtflag: contnxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, StudentTC: studentTC });
        } else {
          res.render('students/exercisecontent', { data: result, currentpg: currentpg, totalPages: totalPages, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, StudentTC: studentTC });
        }
        db.close();
      });
    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/nextcontent', function (req, res) {
  if (req.session.studentsessiondata) {
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      studentsessionuniqID = req.sessionID;
      studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
      temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
      teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
      studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
      studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
      studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
      studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
      studentlanguage = studentsessiondata.getStudentLANG(studentsessionuniqID);
      myquery = { "studentname": temp_stuname, "teachername_fk": teachername, "language_fk": studentlanguage };
      dbo.collection("assignedlessons").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        console.log(result);
        currentpg = currentpg + 1;
        if (studentlanguage = "English") {
          studentlanguage = "UK" + " " + studentlanguage;
        }
        if (studentlanguage = "English") {
          studentlanguage = "UK" + " " + studentlanguage;
        }
        if (currentpg == totalPages) {
          contnxtflag = 1;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, contnxtflag: contnxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, StudentTC: studentTC });
        } else {
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, StudentTC: studentTC });
        }
        db.close();
      });
    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});



/* GET products listing. */




router.post('/selectedexercise', function (req, res) {
  if (req.session.studentsessiondata) {
    studentsessionuniqID = req.sessionID;
    console.log(req.body.selexercise);
    console.log(temp_stuname);
    stu_selexercise = req.body.selexercise;
    exerpagnum = 0;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
    TTSstats = studentsessiondata.getIndicTTS(studentsessionuniqID);
    existquery = { "exercisename_fk": stu_selexercise, "lessonname_fk": stu_sellesson, "studentname_fk": temp_stuname, "teachername_fk": teachername };
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      dbo.collection("exerciseresults").find(existquery).toArray(function (err, res) {
        if (err) throw err;
        if (res.length > 0) {
          console.log(res);
          tmpattemptcnt = res[res.length - 1].attempts_cnt;
          tmpattemptcnt = tmpattemptcnt + 1;
          console.log(tmpattemptcnt);
          studentsessiondata.setStudentATMPT(studentsessionuniqID, tmpattemptcnt);
          req.session.studentsessiondata = studentsessiondata;
          console.log("am inside if")
          existflag = 1;
        } else {
          tmpattemptcnt = 1;
          studentsessiondata.setStudentATMPT(studentsessionuniqID, tmpattemptcnt);
          req.session.studentsessiondata = studentsessiondata;
        }
      });

      /*if(existflag==1){
          existflag=0;
          res.render('students/exercisealert');      
      }else{*/
      myquery = { "exercisename_fk": stu_selexercise, "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
      console.log(myquery);
      dbo.collection("exercisedetails").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        //res.render('editdeletelessons', {data: result});
        console.log(result);
        totalquesnum = result.length;
        if (result.length > 0) {
          studentsessionuniqID = req.sessionID;
          studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
          studentsessiondata.setStudentEN(studentsessionuniqID, stu_selexercise, exerpagnum, totalquesnum);
          req.session.studentsessiondata = studentsessiondata;
          console.log(req.session.studentsessiondata);
          console.log(totalquesnum);
          if (totalquesnum - 1 == exerpagnum) {
            exernextflag = 1;
          }
          teacheroption = result[exerpagnum].answeroption;
          var result_teacheroption = teacheroption.toString().replace(/-/g, "");
          studentsessionuniqID = req.sessionID;
          studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
          studentsessiondata.setCorrectANS(studentsessionuniqID, result_teacheroption);
          req.session.studentsessiondata = studentsessiondata;
          exerprevflag = 1;
          exercisetype = result[exerpagnum].exercisetype;
          if (exercisetype == 0) {
            res.render('students/studentexercisepage', { data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 1) {
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              tempexername = stu_selexercise.replace(/\s/g, '_');
              f1 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + ".wav";
              f2 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt1" + ".wav";
              f3 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt2" + ".wav";
              f4 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt3" + ".wav";
              f5 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt4" + ".wav";
              console.log("am inside TTS");
              console.log(f1);
              res.render('students/studentfillupspageTTS', { data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
            } else {
              res.render('students/studentfillupspage', { data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (exercisetype == 2) {
            stutexttemp = result[exerpagnum].questiontext;
            stutextsplit = stutexttemp.split("|");
            res.render('students/studentmatchtext', { data: result[exerpagnum], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 3) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            res.render('students/studentonesideimage', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 4) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            res.render('students/studentmatchingimages', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else {
            res.render('students/studentexercisepage', { data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });

          }

        }
        else {
          res.render('students/displaynoexercises');
        }
        db.close();
      });
      // }
    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});




router.post('/nextexepg', function (req, res) {
  if (req.session.studentsessiondata) {
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    stu_selexercise = studentsessiondata.getStudentEN(studentsessionuniqID);
    totalquesnum = studentsessiondata.getStudentexertotalQN(studentsessionuniqID);
    temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
    exerpagnum = studentsessiondata.getStudentQN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    tmpattemptcnt = studentsessiondata.getStudentATMPT(studentsessionuniqID);
    teacheroption = studentsessiondata.getCorrectANS(studentsessionuniqID);
    exerpagnum = exerpagnum + 1;
    studentsessiondata.setStudentQN(studentsessionuniqID, exerpagnum);
    req.session.studentsessiondata = studentsessiondata;
    //console.log(req.session.studentsessiondata);
    console.log(req.session.studentsessiondata);
    console.log("teacheroption");
    console.log(stu_sellesson);
    console.log(stu_selexercise);
    console.log(temp_stuname);
    console.log(stu_sellesson);
    console.log(teachername);
    studentoption = req.body.selectedanswer;
    console.log(studentoption);

    existquery = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, studentname_fk: temp_stuname, questionnumber: exerpagnum, teachername_fk: teachername };
    if (teacheroption == studentoption) {
      answerflag = 1;
    } else {
      answerflag = 0;
    }
    if (prevexerflag == 1) {
      prevexerflag = 0;
      MongoClient.connect(url, function (err, db) {
        if (err) throw err;
        var dbo = db.db("KaviPLUS");
        exer_objid = studentsessiondata.getStudentEXRID(studentsessionuniqID);
        console.log(exer_objid);
        var myquery = { "_id": ObjectId(exer_objid) };
        var newquery = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, teachername_fk: teachername };
        var updatevalues = { $set: { studentoption: studentoption, answerstatus: answerflag } };
        dbo.collection("exerciseresults").updateOne(existquery, updatevalues, function (err, res) {
          if (err) throw err;
          console.log("1 document updated");
          db.close();
        });
        dbo.collection("exercisedetails").find(newquery).toArray(function (err, result) {
          if (err) throw err;
          teacheroption = result[exerpagnum].answeroption;
          var result_teacheroption = teacheroption.toString().replace(/-/g, "");
          studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
          studentsessiondata.setCorrectANS(studentsessionuniqID, result_teacheroption);
          req.session.studentsessiondata = studentsessiondata;
          exercisetype = result[exerpagnum].exercisetype;
          if (exercisetype == 0) {
            res.render('students/studentexercisepage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 1) {
            res.render('students/studentfillupspage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 2) {
            stutexttemp = result[exerpagnum].questiontext;
            stutextsplit = stutexttemp.split("|");
            res.render('students/studentmatchtext', { data: result[exerpagnum], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 3) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            res.render('students/studentonesideimage', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 4) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            res.render('students/studentmatchingimages', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else {
            res.render('students/studentexercisepage', { data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });

          }
          db.close();
        });
      });
    } else {
      function myPromise_exer() {
        return new Promise((resolve, reject) => {
          var newExerciseresult = new Exerciseresult({
            studentname_fk: temp_stuname,
            exercisename_fk: stu_selexercise,
            lessonname_fk: stu_sellesson,
            questionnumber: exerpagnum,
            studentoption: studentoption,
            answerstatus: answerflag,
            teachername_fk: teachername,
            attempts_cnt: tmpattemptcnt
          });

          Exerciseresult.createExerciseresult(newExerciseresult, function (err, user) {
            if (err) throw err;
            console.log(user);
            err
              ? reject(err)
              : resolve("added");
          });
        });
      };
      var callMyPromise_exer = async () => {
        var result = await (myPromise_exer());
        MongoClient.connect(url, function (err, db) {
          if (err) throw err;
          var dbo = db.db("KaviPLUS");
          myquery = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, teachername_fk: teachername };
          myquery2 = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, studentname_fk: temp_stuname, teachername_fk: teachername };
          if (exerpagnum < totalquesnum) {
            dbo.collection("exercisedetails").find(myquery).toArray(function (err, result) {
              if (err) throw err;
              console.log(totalquesnum, exerpagnum);
              teacheroption = result[exerpagnum].answeroption;
              var result_teacheroption = teacheroption.toString().replace(/-/g, "");
              studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
              studentsessiondata.setCorrectANS(studentsessionuniqID, result_teacheroption);
              req.session.studentsessiondata = studentsessiondata;
              exercisetype = result[exerpagnum].exercisetype;
              if (exercisetype == 0) {
                res.render('students/studentexercisepage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else if (exercisetype == 1) {
                res.render('students/studentfillupspage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else if (exercisetype == 2) {
                stutexttemp = result[exerpagnum].questiontext;
                stutextsplit = stutexttemp.split("|");
                res.render('students/studentmatchtext', { data: result[exerpagnum], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else if (exercisetype == 3) {
                stuimgtemp = result[exerpagnum].questionimage;
                stuimgsplit = stuimgtemp.split("|");
                res.render('students/studentonesideimage', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else if (exercisetype == 4) {
                stuimgtemp = result[exerpagnum].questionimage;
                stuimgsplit = stuimgtemp.split("|");
                res.render('students/studentmatchingimages', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else {
                res.render('students/studentexercisepage', { data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });

              }
            });
          } else {
            answercountflag = 0;
            atmpcnt = studentsessiondata.getStudentATMPT(studentsessionuniqID);
            myquery3 = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, studentname_fk: temp_stuname, teachername_fk: teachername, attempts_cnt: atmpcnt };
            console.log(myquery3);
            dbo.collection("exerciseresults").find(myquery3).toArray(function (err, results) {
              if (err) throw err;
              totalquestions = results.length;
              const forLoop = async _ => {
                console.log('Start')
                for (i = 0; i < results.length; i++) {
                  var answer = results[i].answerstatus;
                  console.log(answer);

                  const answerstatus = await myPromise();
                  function myPromise() {
                    return new Promise((resolve, reject) => {
                      if (answer == 1) {
                        answercountflag = answercountflag + 1;
                      }
                      totalrightans = answercountflag;
                      totalwrongans = totalquestions - totalrightans;
                      return resolve("done");
                    });
                  };
                }
                console.log('End')
                return ("done");
              };
              var callMyPromise = async () => {
                var result = await (forLoop());
                console.log(result);
                res.render('students/studentresultpage', { studentname: temp_stuname, lessonname: stu_sellesson, exercisename: stu_selexercise, totalquestions: totalquestions, totalrightans: totalrightans, totalwrongans: totalwrongans, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
                return result;
              };

              callMyPromise().then(function (result) {

              });
            });
          }
        });
      };

      callMyPromise_exer().then(function (result) {

      });
    }
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }

});

router.post('/prevexepg', function (req, res) {
  if (req.session.studentsessiondata) {
    prevexerflag = 1;
    exernextflag = 0;
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    stu_selexercise = studentsessiondata.getStudentEN(studentsessionuniqID);
    totalquesnum = studentsessiondata.getStudentexertotalQN(studentsessionuniqID);
    exerpagnum = studentsessiondata.getStudentQN(studentsessionuniqID);
    temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    tmpattemptcnt = studentsessiondata.getStudentATMPT(studentsessionuniqID);
    exerpagnum = exerpagnum - 1;
    studentsessiondata.setStudentQN(studentsessionuniqID, exerpagnum);
    req.session.studentsessiondata = studentsessiondata;
    //console.log(req.session.studentsessiondata);
    console.log(req.session.studentsessiondata);

    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      query = { "exercisename_fk": stu_selexercise, "lessonname_fk": stu_sellesson, "studentname_fk": temp_stuname, "questionnumber": exerpagnum + 1, "teachername_fk": teachername, "attempts_cnt": tmpattemptcnt };
      console.log(query);
      myquery = { "exercisename_fk": stu_selexercise, "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
      dbo.collection("exerciseresults").find(query).toArray(function (err, result) {
        if (err) throw err;
        //res.render('editdeletelessons', {data: result});
        console.log(result);
        //totalpagnum = result.length;
        if (result.length > 0) {
          exer_objid = result[0]._id;
          studentsessionuniqID = req.sessionID;
          studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
          studentsessiondata.setStudentEXRID(studentsessionuniqID, exer_objid);
          req.session.studentsessiondata = studentsessiondata;
          console.log(exer_objid);
        }
      });
      dbo.collection("exercisedetails").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        //res.render('editdeletelessons', {data: result});
        console.log(result);
        //totalpagnum = result.length;
        if (result.length > 0) {
          teacheroption = result[exerpagnum].answeroption;
          var result_teacheroption = teacheroption.toString().replace(/-/g, "");
          studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
          studentsessiondata.setCorrectANS(studentsessionuniqID, result_teacheroption);
          req.session.studentsessiondata = studentsessiondata;
          exercisetype = result[exerpagnum].exercisetype;
          if (exercisetype == 0) {
            res.render('students/studentexercisepage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 1) {
            res.render('students/studentfillupspage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 2) {
            stutexttemp = result[exerpagnum].questiontext;
            stutextsplit = stutexttemp.split("|");
            res.render('students/studentmatchtext', { data: result[exerpagnum], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 3) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            res.render('students/studentonesideimage', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 4) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            res.render('students/studentmatchingimages', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else {
            res.render('students/studentexercisepage', { data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });

          }
        }
        db.close();
      });
    });

  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/nextexefillups', function (req, res) {
  if (req.session.studentsessiondata) {
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    stu_selexercise = studentsessiondata.getStudentEN(studentsessionuniqID);
    totalquesnum = studentsessiondata.getStudentexertotalQN(studentsessionuniqID);
    temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
    exerpagnum = studentsessiondata.getStudentQN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    tmpattemptcnt = studentsessiondata.getStudentATMPT(studentsessionuniqID);
    teacheroption = studentsessiondata.getCorrectANS(studentsessionuniqID);
    TTSstats = studentsessiondata.getIndicTTS(studentsessionuniqID);
    exerpagnum = exerpagnum + 1;
    studentsessiondata.setStudentQN(studentsessionuniqID, exerpagnum);
    req.session.studentsessiondata = studentsessiondata;
    //console.log(req.session.studentsessiondata);
    console.log(req.session.studentsessiondata);
    console.log("teacheroption");
    console.log(stu_sellesson);
    console.log(stu_selexercise);
    console.log(temp_stuname);
    console.log(stu_sellesson);
    console.log(teachername);
    studentoption = req.body.selectedanswer;
    //var result_studentoption = studentoption.toString().replace(/,/g, "");
    console.log(studentoption);

    existquery = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, studentname_fk: temp_stuname, questionnumber: exerpagnum, teachername_fk: teachername };
    if (teacheroption == studentoption) {
      answerflag = 1;
    } else {
      answerflag = 0;
    }
    if (prevexerflag == 1) {
      prevexerflag = 0;
      MongoClient.connect(url, function (err, db) {
        if (err) throw err;
        var dbo = db.db("KaviPLUS");
        exer_objid = studentsessiondata.getStudentEXRID(studentsessionuniqID);
        console.log(exer_objid);
        var myquery = { "_id": ObjectId(exer_objid) };
        var newquery = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, teachername_fk: teachername };
        var updatevalues = { $set: { studentoption: studentoption, answerstatus: answerflag } };
        dbo.collection("exerciseresults").updateOne(myquery, updatevalues, function (err, res) {
          if (err) throw err;
          console.log("1 document updated");
          //   db.close();
        });
        dbo.collection("exercisedetails").find(newquery).toArray(function (err, result) {
          if (err) throw err;
          teacheroption = result[exerpagnum].answeroption;
          exercisetype = result[exerpagnum].exercisetype;
          var result_teacheroption = teacheroption.toString().replace(/-/g, "");
          studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
          studentsessiondata.setCorrectANS(studentsessionuniqID, result_teacheroption);
          req.session.studentsessiondata = studentsessiondata;
          exercisetype = result[exerpagnum].exercisetype;
          if (exercisetype == 0) {
            res.render('students/studentexercisepage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 1) {
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              tempexername = stu_selexercise.replace(/\s/g, '_');
              f1 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + ".wav";
              f2 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt1" + ".wav";
              f3 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt2" + ".wav";
              f4 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt3" + ".wav";
              f5 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt4" + ".wav";
              console.log("am inside TTS");
              console.log(f1);
              res.render('students/studentfillupspageTTS', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
            } else {
              res.render('students/studentfillupspage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
            //res.render('students/studentfillupspage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 2) {
            stutexttemp = result[exerpagnum].questiontext;
            stutextsplit = stutexttemp.split("|");
            res.render('students/studentmatchtext', { data: result[exerpagnum], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 3) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            res.render('students/studentonesideimage', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 4) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            res.render('students/studentmatchingimages', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else {
            res.render('students/studentexercisepage', { data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });

          }
          //  res.render('students/studentfillupspage', {data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC});
          db.close();
        });
      });
    } else {
      function myPromise_exerfillups() {
        return new Promise((resolve, reject) => {
          var newExerciseresult = new Exerciseresult({
            studentname_fk: temp_stuname,
            exercisename_fk: stu_selexercise,
            lessonname_fk: stu_sellesson,
            questionnumber: exerpagnum,
            studentoption: studentoption,
            answerstatus: answerflag,
            teachername_fk: teachername,
            attempts_cnt: tmpattemptcnt
          });

          Exerciseresult.createExerciseresult(newExerciseresult, function (err, user) {
            if (err) throw err;
            console.log(user);
            err
              ? reject(err)
              : resolve("added");
          });
        });
      };
      var callMyPromise_exerfillups = async () => {
        var result = await (myPromise_exerfillups());
        MongoClient.connect(url, function (err, db) {
          if (err) throw err;
          var dbo = db.db("KaviPLUS");
          myquery = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, teachername_fk: teachername };
          myquery2 = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, studentname_fk: temp_stuname, teachername_fk: teachername };
          if (exerpagnum < totalquesnum) {
            dbo.collection("exercisedetails").find(myquery).toArray(function (err, result) {
              if (err) throw err;
              console.log(totalquesnum, exerpagnum);
              teacheroption = result[exerpagnum].answeroption;
              var result_teacheroption = teacheroption.toString().replace(/-/g, "");
              console.log(result_teacheroption);
              studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
              studentsessiondata.setCorrectANS(studentsessionuniqID, result_teacheroption);
              req.session.studentsessiondata = studentsessiondata;
              exercisetype = result[exerpagnum].exercisetype;
              if (exercisetype == 0) {
                res.render('students/studentexercisepage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else if (exercisetype == 1) {
                if (TTSstats == 1) {
                  teachsplit = teachername.split("@");
                  tempexername = stu_selexercise.replace(/\s/g, '_');
                  f1 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + ".wav";
                  f2 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt1" + ".wav";
                  f3 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt2" + ".wav";
                  f4 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt3" + ".wav";
                  f5 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt4" + ".wav";
                  console.log("am inside TTS");
                  console.log(f1);
                  res.render('students/studentfillupspageTTS', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
                } else {
                  res.render('students/studentfillupspage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
                }
                // res.render('students/studentfillupspage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else if (exercisetype == 2) {
                stutexttemp = result[exerpagnum].questiontext;
                stutextsplit = stutexttemp.split("|");
                res.render('students/studentmatchtext', { data: result[exerpagnum], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else if (exercisetype == 3) {
                stuimgtemp = result[exerpagnum].questionimage;
                stuimgsplit = stuimgtemp.split("|");
                res.render('students/studentonesideimage', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else if (exercisetype == 4) {
                stuimgtemp = result[exerpagnum].questionimage;
                stuimgsplit = stuimgtemp.split("|");
                res.render('students/studentmatchingimages', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else {
                res.render('students/studentexercisepage', { data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });

              }
            });
          } else {
            answercountflag = 0;
            atmpcnt = studentsessiondata.getStudentATMPT(studentsessionuniqID);
            myquery3 = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, studentname_fk: temp_stuname, teachername_fk: teachername, attempts_cnt: atmpcnt };
            console.log(myquery3);
            dbo.collection("exerciseresults").find(myquery3).toArray(function (err, results) {
              if (err) throw err;
              totalquestions = results.length;
              const forLoop_fillups = async _ => {
                console.log('Start')
                for (i = 0; i < results.length; i++) {
                  var answer = results[i].answerstatus;
                  console.log(answer);
                  const answerstatus = await myPromise_fillups();
                  function myPromise_fillups() {
                    return new Promise((resolve, reject) => {
                      if (answer == 1) {
                        answercountflag = answercountflag + 1;
                      }
                      totalrightans = answercountflag;
                      totalwrongans = totalquestions - totalrightans;
                      return resolve("done");
                    });
                  };
                }
                console.log('End')
                return ("done");
              };
              var callMyPromise_fillups = async () => {
                var result = await (forLoop_fillups());
                console.log(result);
                res.render('students/studentresultpage', { studentname: temp_stuname, lessonname: stu_sellesson, exercisename: stu_selexercise, totalquestions: totalquestions, totalrightans: totalrightans, totalwrongans: totalwrongans, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
                return result;
              };

              callMyPromise_fillups().then(function (result) {

              });
            });
          }
        });
      };

      callMyPromise_exerfillups().then(function (result) {

      });
    }
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }

});

router.post('/prevexefillups', function (req, res) {
  if (req.session.studentsessiondata) {
    prevexerflag = 1;
    exernextflag = 0;
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    stu_selexercise = studentsessiondata.getStudentEN(studentsessionuniqID);
    totalquesnum = studentsessiondata.getStudentexertotalQN(studentsessionuniqID);
    exerpagnum = studentsessiondata.getStudentQN(studentsessionuniqID);
    temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    tmpattemptcnt = studentsessiondata.getStudentATMPT(studentsessionuniqID);
    TTSstats = studentsessiondata.getIndicTTS(studentsessionuniqID);
    exerpagnum = exerpagnum - 1;
    if (exerpagnum == 0) {
      exerprevflag = 1;
    } else {
      exerprevflag = 0;
    }
    studentsessiondata.setStudentQN(studentsessionuniqID, exerpagnum);
    req.session.studentsessiondata = studentsessiondata;
    //console.log(req.session.studentsessiondata);
    console.log(req.session.studentsessiondata);

    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      query = { "exercisename_fk": stu_selexercise, "lessonname_fk": stu_sellesson, "studentname_fk": temp_stuname, "questionnumber": exerpagnum + 1, "teachername_fk": teachername, "attempts_cnt": tmpattemptcnt };
      console.log(query);
      myquery = { "exercisename_fk": stu_selexercise, "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
      dbo.collection("exerciseresults").find(query).toArray(function (err, result) {
        if (err) throw err;
        //res.render('editdeletelessons', {data: result});
        console.log(result);
        //totalpagnum = result.length;
        if (result.length > 0) {
          exer_objid = result[0]._id;
          studentsessionuniqID = req.sessionID;
          studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
          studentsessiondata.setStudentEXRID(studentsessionuniqID, exer_objid);
          req.session.studentsessiondata = studentsessiondata;
          console.log(exer_objid);
        }
      });
      dbo.collection("exercisedetails").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        //res.render('editdeletelessons', {data: result});
        console.log(result);
        //totalpagnum = result.length;
        if (result.length > 0) {
          teacheroption = result[exerpagnum].answeroption;
          var result_teacheroption = teacheroption.toString().replace(/-/g, "");
          studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
          studentsessiondata.setCorrectANS(studentsessionuniqID, result_teacheroption);
          req.session.studentsessiondata = studentsessiondata;
          exercisetype = result[exerpagnum].exercisetype;
          if (exercisetype == 0) {
            res.render('students/studentexercisepage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 1) {
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              tempexername = stu_selexercise.replace(/\s/g, '_');
              f1 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + ".wav";
              f2 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt1" + ".wav";
              f3 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt2" + ".wav";
              f4 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt3" + ".wav";
              f5 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt4" + ".wav";
              console.log("am inside TTS");
              console.log(f1);
              res.render('students/studentfillupspageTTS', { data: result[exerpagnum], exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
            } else {
              res.render('students/studentfillupspage', { data: result[exerpagnum], exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
            //  res.render('students/studentfillupspage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 2) {
            stutexttemp = result[exerpagnum].questiontext;
            stutextsplit = stutexttemp.split("|");
            res.render('students/studentmatchtext', { data: result[exerpagnum], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 3) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            res.render('students/studentonesideimage', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 4) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            res.render('students/studentmatchingimages', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else {
            res.render('students/studentexercisepage', { data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });

          }
          // res.render('students/studentfillupspage', {data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC});
        }
        db.close();
      });
    });

  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/nextexetext', function (req, res) {
  if (req.session.studentsessiondata) {
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    stu_selexercise = studentsessiondata.getStudentEN(studentsessionuniqID);
    totalquesnum = studentsessiondata.getStudentexertotalQN(studentsessionuniqID);
    temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
    exerpagnum = studentsessiondata.getStudentQN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    tmpattemptcnt = studentsessiondata.getStudentATMPT(studentsessionuniqID);
    teacheroption = studentsessiondata.getCorrectANS(studentsessionuniqID);
    exerpagnum = exerpagnum + 1;
    studentsessiondata.setStudentQN(studentsessionuniqID, exerpagnum);
    req.session.studentsessiondata = studentsessiondata;
    //console.log(req.session.studentsessiondata);
    console.log(req.session.studentsessiondata);
    console.log("teacheroption");
    console.log(stu_sellesson);
    console.log(stu_selexercise);
    console.log(temp_stuname);
    console.log(stu_sellesson);
    console.log(teachername);
    studentoption = req.body.selectedanswer;
    console.log(studentoption);

    existquery = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, studentname_fk: temp_stuname, questionnumber: exerpagnum, teachername_fk: teachername };
    if (teacheroption == studentoption) {
      answerflag = 1;
    } else {
      answerflag = 0;
    }
    if (prevexerflag == 1) {
      prevexerflag = 0;
      MongoClient.connect(url, function (err, db) {
        if (err) throw err;
        var dbo = db.db("KaviPLUS");
        exer_objid = studentsessiondata.getStudentEXRID(studentsessionuniqID);
        console.log(exer_objid);
        var myquery = { "_id": ObjectId(exer_objid) };
        var newquery = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, teachername_fk: teachername };
        var updatevalues = { $set: { studentoption: studentoption, answerstatus: answerflag } };
        dbo.collection("exerciseresults").updateOne(existquery, updatevalues, function (err, res) {
          if (err) throw err;
          console.log("1 document updated");
          db.close();
        });
        dbo.collection("exercisedetails").find(newquery).toArray(function (err, result) {
          if (err) throw err;
          teacheroption = result[exerpagnum].answeroption;
          var result_teacheroption = teacheroption.toString().replace(/-/g, "");
          studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
          studentsessiondata.setCorrectANS(studentsessionuniqID, result_teacheroption);
          req.session.studentsessiondata = studentsessiondata;
          exercisetype = result[exerpagnum].exercisetype;
          if (exercisetype == 0) {
            res.render('students/studentexercisepage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 1) {
            res.render('students/studentfillupspage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 2) {
            stutexttemp = result[exerpagnum].questiontext;
            stutextsplit = stutexttemp.split("|");
            res.render('students/studentmatchtext', { data: result[exerpagnum], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 3) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            res.render('students/studentonesideimage', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 4) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            res.render('students/studentmatchingimages', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else {
            res.render('students/studentexercisepage', { data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });

          }
          db.close();
        });
      });
    } else {
      function myPromise_exertext() {
        return new Promise((resolve, reject) => {
          var newExerciseresult = new Exerciseresult({
            studentname_fk: temp_stuname,
            exercisename_fk: stu_selexercise,
            lessonname_fk: stu_sellesson,
            questionnumber: exerpagnum,
            studentoption: studentoption,
            answerstatus: answerflag,
            teachername_fk: teachername,
            attempts_cnt: tmpattemptcnt
          });

          Exerciseresult.createExerciseresult(newExerciseresult, function (err, user) {
            if (err) throw err;
            console.log(user);
            err
              ? reject(err)
              : resolve("added");
          });
        });
      };
      var callMyPromise_exertext = async () => {
        var result = await (myPromise_exertext());
        MongoClient.connect(url, function (err, db) {
          if (err) throw err;
          var dbo = db.db("KaviPLUS");
          myquery = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, teachername_fk: teachername };
          myquery2 = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, studentname_fk: temp_stuname, teachername_fk: teachername };
          if (exerpagnum < totalquesnum) {
            dbo.collection("exercisedetails").find(myquery).toArray(function (err, result) {
              if (err) throw err;
              console.log(totalquesnum, exerpagnum);
              teacheroption = result[exerpagnum].answeroption;
              var result_teacheroption = teacheroption.toString().replace(/-/g, "");
              studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
              studentsessiondata.setCorrectANS(studentsessionuniqID, result_teacheroption);
              req.session.studentsessiondata = studentsessiondata;
              exercisetype = result[exerpagnum].exercisetype;
              if (exercisetype == 0) {
                res.render('students/studentexercisepage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else if (exercisetype == 1) {
                res.render('students/studentfillupspage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else if (exercisetype == 2) {
                stutexttemp = result[exerpagnum].questiontext;
                stutextsplit = stutexttemp.split("|");
                res.render('students/studentmatchtext', { data: result[exerpagnum], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else if (exercisetype == 3) {
                stuimgtemp = result[exerpagnum].questionimage;
                stuimgsplit = stuimgtemp.split("|");
                res.render('students/studentonesideimage', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else if (exercisetype == 4) {
                stuimgtemp = result[exerpagnum].questionimage;
                stuimgsplit = stuimgtemp.split("|");
                res.render('students/studentmatchingimages', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else {
                res.render('students/studentexercisepage', { data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });

              }
            });
          } else {
            answercountflag = 0;
            atmpcnt = studentsessiondata.getStudentATMPT(studentsessionuniqID);
            myquery3 = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, studentname_fk: temp_stuname, teachername_fk: teachername, attempts_cnt: atmpcnt };
            console.log(myquery3);
            dbo.collection("exerciseresults").find(myquery3).toArray(function (err, results) {
              if (err) throw err;
              totalquestions = results.length;
              const forLoop_text = async _ => {
                console.log('Start')
                for (i = 0; i < results.length; i++) {
                  var answer = results[i].answerstatus;
                  console.log(answer);

                  const answerstatus = await myPromise_text();
                  function myPromise_text() {
                    return new Promise((resolve, reject) => {
                      if (answer == 1) {
                        answercountflag = answercountflag + 1;
                      }
                      totalrightans = answercountflag;
                      totalwrongans = totalquestions - totalrightans;
                      return resolve("done");
                    });
                  };
                }
                console.log('End')
                return ("done");
              };
              var callMyPromise_text = async () => {
                var result = await (forLoop_text());
                console.log(result);
                res.render('students/studentresultpage', { studentname: temp_stuname, lessonname: stu_sellesson, exercisename: stu_selexercise, totalquestions: totalquestions, totalrightans: totalrightans, totalwrongans: totalwrongans, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
                return result;
              };

              callMyPromise_text().then(function (result) {

              });
            });
          }
        });
      };

      callMyPromise_exertext().then(function (result) {

      });
    }
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }

});

router.post('/prevexetext', function (req, res) {
  if (req.session.studentsessiondata) {
    prevexerflag = 1;
    exernextflag = 0;
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    stu_selexercise = studentsessiondata.getStudentEN(studentsessionuniqID);
    totalquesnum = studentsessiondata.getStudentexertotalQN(studentsessionuniqID);
    exerpagnum = studentsessiondata.getStudentQN(studentsessionuniqID);
    temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    tmpattemptcnt = studentsessiondata.getStudentATMPT(studentsessionuniqID);
    exerpagnum = exerpagnum - 1;
    studentsessiondata.setStudentQN(studentsessionuniqID, exerpagnum);
    req.session.studentsessiondata = studentsessiondata;
    //console.log(req.session.studentsessiondata);
    console.log(req.session.studentsessiondata);

    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      query = { "exercisename_fk": stu_selexercise, "lessonname_fk": stu_sellesson, "studentname_fk": temp_stuname, "questionnumber": exerpagnum + 1, "teachername_fk": teachername, "attempts_cnt": tmpattemptcnt };
      console.log(query);
      myquery = { "exercisename_fk": stu_selexercise, "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
      dbo.collection("exerciseresults").find(query).toArray(function (err, result) {
        if (err) throw err;
        //res.render('editdeletelessons', {data: result});
        console.log(result);
        //totalpagnum = result.length;
        if (result.length > 0) {
          exer_objid = result[0]._id;
          studentsessionuniqID = req.sessionID;
          studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
          studentsessiondata.setStudentEXRID(studentsessionuniqID, exer_objid);
          req.session.studentsessiondata = studentsessiondata;
          console.log(exer_objid);
        }
      });
      dbo.collection("exercisedetails").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        //res.render('editdeletelessons', {data: result});
        console.log(result);
        //totalpagnum = result.length;
        if (result.length > 0) {
          teacheroption = result[exerpagnum].answeroption;
          var result_teacheroption = teacheroption.toString().replace(/-/g, "");
          console.log(result_teacheroption);
          studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
          studentsessiondata.setCorrectANS(studentsessionuniqID, result_teacheroption);
          req.session.studentsessiondata = studentsessiondata;
          exercisetype = result[exerpagnum].exercisetype;
          if (exercisetype == 0) {
            res.render('students/studentexercisepage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 1) {
            res.render('students/studentfillupspage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 2) {
            stutexttemp = result[exerpagnum].questiontext;
            stutextsplit = stutexttemp.split("|");
            res.render('students/studentmatchtext', { data: result[exerpagnum], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 3) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            res.render('students/studentonesideimage', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 4) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            res.render('students/studentmatchingimages', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else {
            res.render('students/studentexercisepage', { data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });

          }
        }
        db.close();
      });
    });

  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/nextexeroneimg', function (req, res) {
  if (req.session.studentsessiondata) {
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    stu_selexercise = studentsessiondata.getStudentEN(studentsessionuniqID);
    totalquesnum = studentsessiondata.getStudentexertotalQN(studentsessionuniqID);
    temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
    exerpagnum = studentsessiondata.getStudentQN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    tmpattemptcnt = studentsessiondata.getStudentATMPT(studentsessionuniqID);
    teacheroption = studentsessiondata.getCorrectANS(studentsessionuniqID);
    exerpagnum = exerpagnum + 1;
    studentsessiondata.setStudentQN(studentsessionuniqID, exerpagnum);
    req.session.studentsessiondata = studentsessiondata;
    //console.log(req.session.studentsessiondata);
    console.log(req.session.studentsessiondata);
    console.log("teacheroption");
    console.log(stu_sellesson);
    console.log(stu_selexercise);
    console.log(temp_stuname);
    console.log(stu_sellesson);
    console.log(teachername);
    studentoption = req.body.selectedanswer;
    console.log(studentoption);
    console.log(teacheroption);
    existquery = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, studentname_fk: temp_stuname, questionnumber: exerpagnum, teachername_fk: teachername };
    if (teacheroption == studentoption) {
      answerflag = 1;
    } else {
      answerflag = 0;
    }
    if (prevexerflag == 1) {
      prevexerflag = 0;
      MongoClient.connect(url, function (err, db) {
        if (err) throw err;
        var dbo = db.db("KaviPLUS");
        exer_objid = studentsessiondata.getStudentEXRID(studentsessionuniqID);
        console.log(exer_objid);
        var myquery = { "_id": ObjectId(exer_objid) };
        var newquery = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, teachername_fk: teachername };
        var updatevalues = { $set: { studentoption: studentoption, answerstatus: answerflag } };
        dbo.collection("exerciseresults").updateOne(existquery, updatevalues, function (err, res) {
          if (err) throw err;
          console.log("1 document updated");
          db.close();
        });
        dbo.collection("exercisedetails").find(newquery).toArray(function (err, result) {
          if (err) throw err;
          teacheroption = result[exerpagnum].answeroption;
          var result_teacheroption = teacheroption.toString().replace(/-/g, "");
          studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
          studentsessiondata.setCorrectANS(studentsessionuniqID, result_teacheroption);
          req.session.studentsessiondata = studentsessiondata;
          exercisetype = result[exerpagnum].exercisetype;
          if (exercisetype == 0) {
            res.render('students/studentexercisepage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 1) {
            res.render('students/studentfillupspage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 2) {
            stutexttemp = result[exerpagnum].questiontext;
            stutextsplit = stutexttemp.split("|");
            res.render('students/studentmatchtext', { data: result[exerpagnum], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 3) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            res.render('students/studentonesideimage', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 4) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            res.render('students/studentmatchingimages', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else {
            res.render('students/studentexercisepage', { data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });

          }
          db.close();
        });
      });
    } else {
      function myPromise_exeroneimg() {
        return new Promise((resolve, reject) => {
          var newExerciseresult = new Exerciseresult({
            studentname_fk: temp_stuname,
            exercisename_fk: stu_selexercise,
            lessonname_fk: stu_sellesson,
            questionnumber: exerpagnum,
            studentoption: studentoption,
            answerstatus: answerflag,
            teachername_fk: teachername,
            attempts_cnt: tmpattemptcnt
          });

          Exerciseresult.createExerciseresult(newExerciseresult, function (err, user) {
            if (err) throw err;
            console.log(user);
            err
              ? reject(err)
              : resolve("added");
          });
        });
      };
      var callMyPromise_exeroneimg = async () => {
        var result = await (myPromise_exeroneimg());
        MongoClient.connect(url, function (err, db) {
          if (err) throw err;
          var dbo = db.db("KaviPLUS");
          myquery = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, teachername_fk: teachername };
          myquery2 = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, studentname_fk: temp_stuname, teachername_fk: teachername };
          if (exerpagnum < totalquesnum) {
            dbo.collection("exercisedetails").find(myquery).toArray(function (err, result) {
              if (err) throw err;
              console.log(totalquesnum, exerpagnum);
              teacheroption = result[exerpagnum].answeroption;
              var result_teacheroption = teacheroption.toString().replace(/-/g, "");
              studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
              studentsessiondata.setCorrectANS(studentsessionuniqID, result_teacheroption);
              req.session.studentsessiondata = studentsessiondata;
              exercisetype = result[exerpagnum].exercisetype;
              if (exercisetype == 0) {
                res.render('students/studentexercisepage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else if (exercisetype == 1) {
                res.render('students/studentfillupspage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else if (exercisetype == 2) {
                stutexttemp = result[exerpagnum].questiontext;
                stutextsplit = stutexttemp.split("|");
                res.render('students/studentmatchtext', { data: result[exerpagnum], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else if (exercisetype == 3) {
                stuimgtemp = result[exerpagnum].questionimage;
                stuimgsplit = stuimgtemp.split("|");
                res.render('students/studentonesideimage', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else if (exercisetype == 4) {
                stuimgtemp = result[exerpagnum].questionimage;
                stuimgsplit = stuimgtemp.split("|");
                res.render('students/studentmatchingimages', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else {
                res.render('students/studentexercisepage', { data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });

              }
            });
          } else {
            answercountflag = 0;
            atmpcnt = studentsessiondata.getStudentATMPT(studentsessionuniqID);
            myquery3 = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, studentname_fk: temp_stuname, teachername_fk: teachername, attempts_cnt: atmpcnt };
            console.log(myquery3);
            dbo.collection("exerciseresults").find(myquery3).toArray(function (err, results) {
              if (err) throw err;
              totalquestions = results.length;
              const forLoop_oneimg = async _ => {
                console.log('Start')
                for (i = 0; i < results.length; i++) {
                  var answer = results[i].answerstatus;
                  console.log(answer);
                  if (answer == 1) {
                    answercountflag = answercountflag + 1;
                  }
                  totalrightans = answercountflag;
                  const answerstatus = await myPromise_oneimg();
                  function myPromise_oneimg() {
                    return new Promise((resolve, reject) => {
                      totalwrongans = totalquestions - totalrightans;
                      return resolve("done");
                    });
                  };
                }
                console.log('End')
                return ("done");
              };
              var callMyPromise_oneimg = async () => {
                var result = await (forLoop_oneimg());
                console.log(result);
                res.render('students/studentresultpage', { studentname: temp_stuname, lessonname: stu_sellesson, exercisename: stu_selexercise, totalquestions: totalquestions, totalrightans: totalrightans, totalwrongans: totalwrongans, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
                return result;
              };

              callMyPromise_oneimg().then(function (result) {

              });
            });
          }
        });
      };

      callMyPromise_exeroneimg().then(function (result) {

      });
    }
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }

});

router.post('/prevexeoneimg', function (req, res) {
  if (req.session.studentsessiondata) {
    prevexerflag = 1;
    exernextflag = 0;
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    stu_selexercise = studentsessiondata.getStudentEN(studentsessionuniqID);
    totalquesnum = studentsessiondata.getStudentexertotalQN(studentsessionuniqID);
    exerpagnum = studentsessiondata.getStudentQN(studentsessionuniqID);
    temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    tmpattemptcnt = studentsessiondata.getStudentATMPT(studentsessionuniqID);
    exerpagnum = exerpagnum - 1;
    studentsessiondata.setStudentQN(studentsessionuniqID, exerpagnum);
    req.session.studentsessiondata = studentsessiondata;
    //console.log(req.session.studentsessiondata);
    console.log(req.session.studentsessiondata);

    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      query = { "exercisename_fk": stu_selexercise, "lessonname_fk": stu_sellesson, "studentname_fk": temp_stuname, "questionnumber": exerpagnum + 1, "teachername_fk": teachername, "attempts_cnt": tmpattemptcnt };
      console.log(query);
      myquery = { "exercisename_fk": stu_selexercise, "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
      dbo.collection("exerciseresults").find(query).toArray(function (err, result) {
        if (err) throw err;
        //res.render('editdeletelessons', {data: result});
        console.log(result);
        //totalpagnum = result.length;
        if (result.length > 0) {
          exer_objid = result[0]._id;
          studentsessionuniqID = req.sessionID;
          studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
          studentsessiondata.setStudentEXRID(studentsessionuniqID, exer_objid);
          req.session.studentsessiondata = studentsessiondata;
          console.log(exer_objid);
        }
      });
      dbo.collection("exercisedetails").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        //res.render('editdeletelessons', {data: result});
        console.log(result);
        //totalpagnum = result.length;
        if (result.length > 0) {
          teacheroption = result[exerpagnum].answeroption;
          var result_teacheroption = teacheroption.toString().replace(/-/g, "");
          studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
          studentsessiondata.setCorrectANS(studentsessionuniqID, result_teacheroption);
          req.session.studentsessiondata = studentsessiondata;
          exercisetype = result[exerpagnum].exercisetype;
          if (exercisetype == 0) {
            res.render('students/studentexercisepage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 1) {
            res.render('students/studentfillupspage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 2) {
            stutexttemp = result[exerpagnum].questiontext;
            stutextsplit = stutexttemp.split("|");
            res.render('students/studentmatchtext', { data: result[exerpagnum], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 3) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            res.render('students/studentonesideimage', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 4) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            res.render('students/studentmatchingimages', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else {
            res.render('students/studentexercisepage', { data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });

          }
        }
        db.close();
      });
    });

  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/nextexeimages', function (req, res) {
  if (req.session.studentsessiondata) {
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    stu_selexercise = studentsessiondata.getStudentEN(studentsessionuniqID);
    totalquesnum = studentsessiondata.getStudentexertotalQN(studentsessionuniqID);
    temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
    exerpagnum = studentsessiondata.getStudentQN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    tmpattemptcnt = studentsessiondata.getStudentATMPT(studentsessionuniqID);
    teacheroption = studentsessiondata.getCorrectANS(studentsessionuniqID);
    exerpagnum = exerpagnum + 1;
    studentsessiondata.setStudentQN(studentsessionuniqID, exerpagnum);
    req.session.studentsessiondata = studentsessiondata;
    //console.log(req.session.studentsessiondata);
    console.log(req.session.studentsessiondata);
    console.log("teacheroption");
    console.log(stu_sellesson);
    console.log(stu_selexercise);
    console.log(temp_stuname);
    console.log(stu_sellesson);
    console.log(teachername);
    studentoption = req.body.selectedanswer;
    console.log(studentoption);

    existquery = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, studentname_fk: temp_stuname, questionnumber: exerpagnum, teachername_fk: teachername };
    if (teacheroption == studentoption) {
      answerflag = 1;
    } else {
      answerflag = 0;
    }
    if (prevexerflag == 1) {
      prevexerflag = 0;
      MongoClient.connect(url, function (err, db) {
        if (err) throw err;
        var dbo = db.db("KaviPLUS");
        exer_objid = studentsessiondata.getStudentEXRID(studentsessionuniqID);
        console.log(exer_objid);
        var myquery = { "_id": ObjectId(exer_objid) };
        var newquery = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, teachername_fk: teachername };
        var updatevalues = { $set: { studentoption: studentoption, answerstatus: answerflag } };
        dbo.collection("exerciseresults").updateOne(existquery, updatevalues, function (err, res) {
          if (err) throw err;
          console.log("1 document updated");
          db.close();
        });
        dbo.collection("exercisedetails").find(newquery).toArray(function (err, result) {
          if (err) throw err;
          teacheroption = result[exerpagnum].answeroption;
          var result_teacheroption = teacheroption.toString().replace(/-/g, "");
          studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
          studentsessiondata.setCorrectANS(studentsessionuniqID, result_teacheroption);
          req.session.studentsessiondata = studentsessiondata;
          exercisetype = result[exerpagnum].exercisetype;
          if (exercisetype == 0) {
            res.render('students/studentexercisepage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 1) {
            res.render('students/studentfillupspage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 2) {
            stutexttemp = result[exerpagnum].questiontext;
            stutextsplit = stutexttemp.split("|");
            res.render('students/studentmatchtext', { data: result[exerpagnum], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 3) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            res.render('students/studentonesideimage', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 4) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            res.render('students/studentmatchingimages', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else {
            res.render('students/studentexercisepage', { data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });

          }
          db.close();
        });
      });
    } else {
      function myPromise_exerimages() {
        return new Promise((resolve, reject) => {
          var newExerciseresult = new Exerciseresult({
            studentname_fk: temp_stuname,
            exercisename_fk: stu_selexercise,
            lessonname_fk: stu_sellesson,
            questionnumber: exerpagnum,
            studentoption: studentoption,
            answerstatus: answerflag,
            teachername_fk: teachername,
            attempts_cnt: tmpattemptcnt
          });

          Exerciseresult.createExerciseresult(newExerciseresult, function (err, user) {
            if (err) throw err;
            console.log(user);
            err
              ? reject(err)
              : resolve("added");
          });
        });
      };
      var callMyPromise_exerimages = async () => {
        var result = await (myPromise_exerimages());
        MongoClient.connect(url, function (err, db) {
          if (err) throw err;
          var dbo = db.db("KaviPLUS");
          myquery = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, teachername_fk: teachername };
          myquery2 = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, studentname_fk: temp_stuname, teachername_fk: teachername };
          if (exerpagnum < totalquesnum) {
            dbo.collection("exercisedetails").find(myquery).toArray(function (err, result) {
              if (err) throw err;
              console.log(totalquesnum, exerpagnum);
              teacheroption = result[exerpagnum].answeroption;
              var result_teacheroption = teacheroption.toString().replace(/-/g, "");
              studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
              studentsessiondata.setCorrectANS(studentsessionuniqID, result_teacheroption);
              req.session.studentsessiondata = studentsessiondata;
              exercisetype = result[exerpagnum].exercisetype;
              if (exercisetype == 0) {
                res.render('students/studentexercisepage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else if (exercisetype == 1) {
                res.render('students/studentfillupspage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else if (exercisetype == 2) {
                stutexttemp = result[exerpagnum].questiontext;
                stutextsplit = stutexttemp.split("|");
                res.render('students/studentmatchtext', { data: result[exerpagnum], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else if (exercisetype == 3) {
                stuimgtemp = result[exerpagnum].questionimage;
                stuimgsplit = stuimgtemp.split("|");
                res.render('students/studentonesideimage', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else if (exercisetype == 4) {
                stuimgtemp = result[exerpagnum].questionimage;
                stuimgsplit = stuimgtemp.split("|");
                res.render('students/studentmatchingimages', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else {
                res.render('students/studentexercisepage', { data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });

              }
            });
          } else {
            answercountflag = 0;
            atmpcnt = studentsessiondata.getStudentATMPT(studentsessionuniqID);
            myquery3 = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, studentname_fk: temp_stuname, teachername_fk: teachername, attempts_cnt: atmpcnt };
            console.log(myquery3);
            dbo.collection("exerciseresults").find(myquery3).toArray(function (err, results) {
              if (err) throw err;
              totalquestions = results.length;
              const forLoop_images = async _ => {
                console.log('Start')
                for (i = 0; i < results.length; i++) {
                  var answer = results[i].answerstatus;
                  console.log(answer);

                  const answerstatus = await myPromise_images();
                  function myPromise_images() {
                    return new Promise((resolve, reject) => {
                      if (answer == 1) {
                        answercountflag = answercountflag + 1;
                      }
                      totalrightans = answercountflag;
                      totalwrongans = totalquestions - totalrightans;
                      return resolve("done");
                    });
                  };
                }
                console.log('End')
                return ("done");
              };
              var callMyPromise_images = async () => {
                var result = await (forLoop_images());
                console.log(result);
                res.render('students/studentresultpage', { studentname: temp_stuname, lessonname: stu_sellesson, exercisename: stu_selexercise, totalquestions: totalquestions, totalrightans: totalrightans, totalwrongans: totalwrongans, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
                return result;
              };

              callMyPromise_images().then(function (result) {

              });
            });
          }
        });
      };

      callMyPromise_exerimages().then(function (result) {

      });
    }
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }

});

router.post('/prevexeimages', function (req, res) {
  if (req.session.studentsessiondata) {
    prevexerflag = 1;
    exernextflag = 0;
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    stu_selexercise = studentsessiondata.getStudentEN(studentsessionuniqID);
    totalquesnum = studentsessiondata.getStudentexertotalQN(studentsessionuniqID);
    exerpagnum = studentsessiondata.getStudentQN(studentsessionuniqID);
    temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    tmpattemptcnt = studentsessiondata.getStudentATMPT(studentsessionuniqID);
    exerpagnum = exerpagnum - 1;
    studentsessiondata.setStudentQN(studentsessionuniqID, exerpagnum);
    req.session.studentsessiondata = studentsessiondata;
    //console.log(req.session.studentsessiondata);
    console.log(req.session.studentsessiondata);

    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      query = { "exercisename_fk": stu_selexercise, "lessonname_fk": stu_sellesson, "studentname_fk": temp_stuname, "questionnumber": exerpagnum + 1, "teachername_fk": teachername, "attempts_cnt": tmpattemptcnt };
      console.log(query);
      myquery = { "exercisename_fk": stu_selexercise, "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
      dbo.collection("exerciseresults").find(query).toArray(function (err, result) {
        if (err) throw err;
        //res.render('editdeletelessons', {data: result});
        console.log(result);
        //totalpagnum = result.length;
        if (result.length > 0) {
          exer_objid = result[0]._id;
          studentsessionuniqID = req.sessionID;
          studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
          studentsessiondata.setStudentEXRID(studentsessionuniqID, exer_objid);
          req.session.studentsessiondata = studentsessiondata;
          console.log(exer_objid);
        }
      });
      dbo.collection("exercisedetails").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        //res.render('editdeletelessons', {data: result});
        console.log(result);
        //totalpagnum = result.length;
        if (result.length > 0) {
          teacheroption = result[exerpagnum].answeroption;
          var result_teacheroption = teacheroption.toString().replace(/-/g, "");
          studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
          studentsessiondata.setCorrectANS(studentsessionuniqID, result_teacheroption);
          req.session.studentsessiondata = studentsessiondata;
          exercisetype = result[exerpagnum].exercisetype;
          if (exercisetype == 0) {
            res.render('students/studentexercisepage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 1) {
            res.render('students/studentfillupspage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 2) {
            stutexttemp = result[exerpagnum].questiontext;
            stutextsplit = stutexttemp.split("|");
            res.render('students/studentmatchtext', { data: result[exerpagnum], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 3) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            res.render('students/studentonesideimage', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 4) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            res.render('students/studentmatchingimages', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else {
            res.render('students/studentexercisepage', { data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });

          }
        }
        db.close();
      });
    });

  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/getdetails', function (req, res) {
  if (req.session.studentsessiondata) {
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);

    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    teacherUN = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    stu_selexercise = studentsessiondata.getStudentEN(studentsessionuniqID);
    totalquesnum = studentsessiondata.getStudentexertotalQN(studentsessionuniqID);
    temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
    atmpcnt = studentsessiondata.getStudentATMPT(studentsessionuniqID);
    exerpagnum = 0
    studentsessiondata.setStudentQN(studentsessionuniqID, exerpagnum);
    req.session.studentsessiondata = studentsessiondata;

    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      myquery = { "exercisename_fk": stu_selexercise, "lessonname_fk": stu_sellesson, "teachername_fk": teacherUN };
      myquery2 = { "exercisename_fk": stu_selexercise, "lessonname_fk": stu_sellesson, "studentname_fk": temp_stuname, "teachername_fk": teacherUN, "attempts_cnt": atmpcnt };
      console.log(myquery2);
      console.log("am inside promises");
      function myPromise_addpages() {
        return new Promise((resolve, reject) => {
          dbo.collection("exerciseresults").find(myquery2).toArray(function (err, result) {
            if (err) throw err;
            //res.render('editdeletelessons', {data: result});
            res_studentoption = result[exerpagnum].studentoption;
            console.log(res_studentoption);
            return resolve(result);
            db.close();
          });
        });
      };

      var callMyPromise_addpages = async () => {
        var result = await (myPromise_addpages());
        if (result.length > 0) {
          dbo.collection("exercisedetails").find(myquery).toArray(function (err, result) {
            if (err) throw err;
            console.log(result);
            totalquesnum = result.length;
            console.log(totalquesnum);
            studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
            studentsessiondata.setStudentQN(studentsessionuniqID, exerpagnum);
            req.session.studentsessiondata = studentsessiondata;
            if (totalquesnum - 1 == exerpagnum) {
              lastpageflag = 1;
            } else {
              lastpageflag = 0;
            }
            res_teacheroption = result[exerpagnum].answeroption;
            exercisetype = result[exerpagnum].exercisetype;
            if (res_studentoption == res_teacheroption) {
              //optionflag = 1;
            }
            resprevflag = 1;
            console.log(res_teacheroption);
            if (result.length > 0) {
              if (exercisetype == 0) {
                res.render('students/studentanswerspage', { data: result[exerpagnum], resprevflag: resprevflag, answeroption: res_teacheroption, studentoption: res_studentoption, lastpageflag: lastpageflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
              } else if (exercisetype == 1) {
                res.render('students/fillupsanswerspage', { data: result[exerpagnum], resprevflag: resprevflag, answeroption: res_teacheroption, studentoption: res_studentoption, lastpageflag: lastpageflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
              } else if (exercisetype == 2) {
                stutexttemp = result[exerpagnum].questiontext;
                stutextsplit = stutexttemp.split("|");
                stuanstemp = result[exerpagnum].answeroption;
                stuanssplit = stuanstemp.split("-");
                res.render('students/matchtextanswerspage', { data: result[exerpagnum], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stuanssplit: stuanssplit[0], stuanssplit2: stuanssplit[1], stuanssplit3: stuanssplit[2], stuanssplit4: stuanssplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
              } else if (exercisetype == 3) {
                stuimgtemp = result[exerpagnum].questionimage;
                stuimgsplit = stuimgtemp.split("|");
                stuanstemp = result[exerpagnum].answeroption;
                stuanssplit = stuanstemp.split("-");
                res.render('students/onesidedimageanswers', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuanssplit: stuanssplit[0], stuanssplit2: stuanssplit[1], stuanssplit3: stuanssplit[2], stuanssplit4: stuanssplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
              } else if (exercisetype == 4) {
                stuimgtemp = result[exerpagnum].questionimage;
                stuimgsplit = stuimgtemp.split("|");
                stuanstemp = result[exerpagnum].answeroption;
                stuanssplit = stuanstemp.split("-");
                res.render('students/matchimagesanswers', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuanssplit: stuanssplit[0], stuanssplit2: stuanssplit[1], stuanssplit3: stuanssplit[2], stuanssplit4: stuanssplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
              } else {
                res.render('students/studentanswerspage', { data: result[exerpagnum], resprevflag: resprevflag, answeroption: res_teacheroption, studentoption: res_studentoption, lastpageflag: lastpageflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
              }
            }
            db.close();
          });
          //db.close();
        }
        //anything here is executed after result is resolved
        return result;
      };

      callMyPromise_addpages().then(function (result) {
        //db.close();
      });




    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});
router.post('/resnextexepg', function (req, res) {
  if (req.session.studentsessiondata) {
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);

    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    teacherUN = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    stu_selexercise = studentsessiondata.getStudentEN(studentsessionuniqID);
    totalquesnum = studentsessiondata.getStudentexertotalQN(studentsessionuniqID);
    temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
    atmpcnt = studentsessiondata.getStudentATMPT(studentsessionuniqID);
    exerpagnum = studentsessiondata.getStudentQN(studentsessionuniqID);
    exerpagnum = exerpagnum + 1;
    exertotalQN = studentsessiondata.getStudentexertotalQN(studentsessionuniqID);
    studentsessiondata.setStudentQN(studentsessionuniqID, exerpagnum);
    req.session.studentsessiondata = studentsessiondata;
    console.log(exertotalQN);
    console.log("fine");
    resprevflag = 0;
    if (exertotalQN - 1 == exerpagnum) {
      console.log("an an ");
      lastpageflag = 1;
    } else {
      lastpageflag = 0;
    }
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      myquery = { "exercisename_fk": stu_selexercise, "lessonname_fk": stu_sellesson, "teachername_fk": teacherUN };
      myquery2 = { "exercisename_fk": stu_selexercise, "lessonname_fk": stu_sellesson, "studentname_fk": temp_stuname, "teachername_fk": teacherUN, "attempts_cnt": atmpcnt };
      console.log(myquery2);
      function myPromise_ans() {
        return new Promise((resolve, reject) => {
          dbo.collection("exerciseresults").find(myquery2).toArray(function (err, result) {
            if (err) throw err;
            //res.render('editdeletelessons', {data: result});
            res_studentoption = result[exerpagnum].studentoption;
            console.log(res_studentoption);
            err
              ? reject(err)
              : resolve("done");
          });
        });
      };

      var callMyPromise_ans = async () => {
        var result = await (myPromise_ans());
        function myPromise_ans1() {
          return new Promise((resolve, reject) => {
            dbo.collection("exercisedetails").find(myquery).toArray(function (err, result) {
              if (err) throw err;
              console.log(result);
              totalquesnum = result.length;
              console.log(totalquesnum);
              if (totalquesnum - 1 == exerpagnum) {
                exernextflag = 1;
              }
              res_teacheroption = result[exerpagnum].answeroption;
              exercisetype = result[exerpagnum].exercisetype;
              if (res_studentoption == res_teacheroption) {
                optionflag = 1;
              }
              err
                ? reject(err)
                : resolve(result);
            });
          });
        };

        var callMyPromise2_ans1 = async () => {
          var result = await (myPromise_ans1());
          if (exercisetype == 0) {
            res.render('students/studentanswerspage', { data: result[exerpagnum], resprevflag: resprevflag, answeroption: res_teacheroption, studentoption: res_studentoption, lastpageflag: lastpageflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
          } else if (exercisetype == 1) {
            res.render('students/fillupsanswerspage', { data: result[exerpagnum], resprevflag: resprevflag, answeroption: res_teacheroption, studentoption: res_studentoption, lastpageflag: lastpageflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
          } else if (exercisetype == 2) {
            stutexttemp = result[exerpagnum].questiontext;
            stutextsplit = stutexttemp.split("|");
            stuanstemp = result[exerpagnum].answeroption;
            stuanssplit = stuanstemp.split("-");
            res.render('students/matchtextanswerspage', { data: result[exerpagnum], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stuanssplit: stuanssplit[0], stuanssplit2: stuanssplit[1], stuanssplit3: stuanssplit[2], stuanssplit4: stuanssplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, lastpageflag: lastpageflag, resprevflag: resprevflag });
          } else if (exercisetype == 3) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            stuanstemp = result[exerpagnum].answeroption;
            stuanssplit = stuanstemp.split("-");
            res.render('students/onesidedimageanswers', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuanssplit: stuanssplit[0], stuanssplit2: stuanssplit[1], stuanssplit3: stuanssplit[2], stuanssplit4: stuanssplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, lastpageflag: lastpageflag, resprevflag: resprevflag });
          } else if (exercisetype == 4) {
            stuimgtemp = result[exerpagnum].questionimage;
            stuimgsplit = stuimgtemp.split("|");
            stuanstemp = result[exerpagnum].answeroption;
            stuanssplit = stuanstemp.split("-");
            res.render('students/matchimagesanswers', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuanssplit: stuanssplit[0], stuanssplit2: stuanssplit[1], stuanssplit3: stuanssplit[2], stuanssplit4: stuanssplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, lastpageflag: lastpageflag, resprevflag: resprevflag });
          } else {
            //res.render('students/studentanswerspage', {data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS}); 
            res.render('students/studentanswerspage', { data: result[exerpagnum], resprevflag: resprevflag, answeroption: res_teacheroption, studentoption: res_studentoption, lastpageflag: lastpageflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
          }
          // res.render('students/studentanswerspage', {data: result[exerpagnum], resprevflag: resprevflag, answeroption: res_answeroption, studentoption: res_studentoption, lastpageflag: lastpageflag});

        };

        callMyPromise2_ans1().then(function (result) {
          // console.log(layoutnumber);

        });
      };

      callMyPromise_ans().then(function (result) {

      });


    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/resprevexepg', function (req, res) {
  if (req.session.studentsessiondata) {
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);

    exerpagnum = studentsessiondata.getStudentQN(studentsessionuniqID);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    teacherUN = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    stu_selexercise = studentsessiondata.getStudentEN(studentsessionuniqID);
    totalquesnum = studentsessiondata.getStudentexertotalQN(studentsessionuniqID);
    temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
    atmpcnt = studentsessiondata.getStudentATMPT(studentsessionuniqID);
    exerpagnum = exerpagnum - 1;
    studentsessiondata.setStudentQN(studentsessionuniqID, exerpagnum);
    req.session.studentsessiondata = studentsessiondata;
    if (exerpagnum == 0) {
      resprevflag = 1;
    } else {
      resprevflag = 0;
    }
    lastpageflag = 0;

    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      myquery = { "exercisename_fk": stu_selexercise, "lessonname_fk": stu_sellesson, "teachername_fk": teacherUN };
      myquery2 = { "exercisename_fk": stu_selexercise, "lessonname_fk": stu_sellesson, "studentname_fk": temp_stuname, "teachername_fk": teacherUN, "attempts_cnt": atmpcnt };
      function myPromise_resprevexepg() {
        return new Promise((resolve, reject) => {
          dbo.collection("exerciseresults").find(myquery2).toArray(function (err, result) {
            if (err) throw err;
            //res.render('editdeletelessons', {data: result});
            res_studentoption = result[exerpagnum].studentoption;
            return resolve(result);
            db.close();
          });
        });
      };

      var callMyPromise_resprevexepg = async () => {
        var result = await (myPromise_resprevexepg());
        if (result.length > 0) {
          dbo.collection("exercisedetails").find(myquery).toArray(function (err, result) {
            if (err) throw err;
            //res.render('editdeletelessons', {data: result});
            console.log(result);
            totalquesnum = result.length;
            console.log(totalquesnum);
            if (totalquesnum - 1 == exerpagnum) {
              exernextflag = 1;
            }
            res_teacheroption = result[exerpagnum].answeroption;
            exercisetype = result[exerpagnum].exercisetype;
            if (res_studentoption == res_teacheroption) {
              optionflag = 1;
            }
            console.log(res_teacheroption);
            if (result.length > 0) {
              if (exercisetype == 0) {
                res.render('students/studentanswerspage', { data: result[exerpagnum], resprevflag: resprevflag, answeroption: res_teacheroption, studentoption: res_studentoption, optionflag: optionflag, lastpageflag: lastpageflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
              } else if (exercisetype == 1) {
                res.render('students/fillupsanswerspage', { data: result[exerpagnum], resprevflag: resprevflag, answeroption: res_teacheroption, studentoption: res_studentoption, lastpageflag: lastpageflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
              } else if (exercisetype == 2) {
                stutexttemp = result[exerpagnum].questiontext;
                stutextsplit = stutexttemp.split("|");
                stuanstemp = result[exerpagnum].answeroption;
                stuanssplit = stuanstemp.split("-");
                res.render('students/matchtextanswerspage', { data: result[exerpagnum], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stuanssplit: stuanssplit[0], stuanssplit2: stuanssplit[1], stuanssplit3: stuanssplit[2], stuanssplit4: stuanssplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
              } else if (exercisetype == 3) {
                stuimgtemp = result[exerpagnum].questionimage;
                stuimgsplit = stuimgtemp.split("|");
                stuanstemp = result[exerpagnum].answeroption;
                stuanssplit = stuanstemp.split("-");
                res.render('students/onesidedimageanswers', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuanssplit: stuanssplit[0], stuanssplit2: stuanssplit[1], stuanssplit3: stuanssplit[2], stuanssplit4: stuanssplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
              } else if (exercisetype == 4) {
                stuimgtemp = result[exerpagnum].questionimage;
                stuimgsplit = stuimgtemp.split("|");
                stuanstemp = result[exerpagnum].answeroption;
                stuanssplit = stuanstemp.split("-");
                res.render('students/matchimagesanswers', { data: result[exerpagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuanssplit: stuanssplit[0], stuanssplit2: stuanssplit[1], stuanssplit3: stuanssplit[2], stuanssplit4: stuanssplit[3], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
              } else {
                res.render('students/studentanswerspage', { data: result[exerpagnum], resprevflag: resprevflag, answeroption: res_teacheroption, studentoption: res_studentoption, optionflag: optionflag, lastpageflag: lastpageflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
              }
            }
            db.close();
          });
        }
        //anything here is executed after result is resolved
        return result;
      };

      callMyPromise_resprevexepg().then(function (result) {
        //db.close();
      });

    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});
router.post('/resexitexerpg', function (req, res) {
  if (req.session.studentsessiondata) {
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      studentsessionuniqID = req.sessionID;
      studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
      temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
      teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
      studentlanguage = studentsessiondata.getStudentLANG(studentsessionuniqID);
      myquery = { "studentname": temp_stuname, "teachername_fk": teachername, "language_fk": studentlanguage };
      query = { "studentname": temp_stuname, "teachername_fk": teachername };

      dbo.collection("assignedlessons").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        console.log(result);
        var a = result.length;
        var b = 5;
        var x = parseInt(a / b);
        remainingcont = a % b
        if (remainingcont != 0) {
          totalPages = parseInt(a / b) + 1
          console.log(remainingcont);
          console.log(totalPages);
        }
        else {
          totalPages = parseInt(a / b)
          console.log(totalPages);
        }
        studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
        studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
        studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
        studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
        studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
        console.log(studentSC);
        currentpg = 1;
        contprevflag = 1;
        if (studentlanguage = "English") {
          studentlanguage = "UK" + " " + studentlanguage;
        }
        if (currentpg == totalPages) {
          contnxtflag = 1;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, StudentTC: studentTC });
        } else {
          contnxtflag = 0;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, StudentTC: studentTC });
        }

        db.close();
      });

    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});
router.post('/selectedlesson', function (req, res) {
  //console.log(req.body.sellesson);
  if (req.session.studentsessiondata) {
    studentsessionuniqID = req.sessionID;
    console.log(req.sessionID);
    stu_sellesson = req.body.sellesson;
    console.log(stu_sellesson);
    pagnum = 0;
    username = temp_stuname;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    console.log(req.session.studentsessiondata);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    const fs = require('fs')
    teachsplit = teachername.split("@");
    lessnamesel = stu_sellesson.replace(/-/g, " ");
    lessnamesel = lessnamesel.replace(/  +/g, ' ');
    //lessnamesel = lessnamesel.replace(/\s\s+/g, ' ');
    lessnamesel = lessnamesel.replace(/ /g, "_");

    var ff = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";

    //#const path = process.cwd()  + "\\src\\img\\" + ff;
    const path = '/home/ktech/KaviPLUS/src/audio/' + ff;
    //console.log(process.cwd());
    try {
      if (fs.existsSync(path)) {
        //file exists
        indicTTS = 1;
        studentsessiondata.setIndicTTS(studentsessionuniqID, indicTTS);
        req.session.studentsessiondata = studentsessiondata;
        console.log("exists");
      }
    } catch (err) {
      console.error(err)
    }
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      function myPromise1() {
        return new Promise((resolve, reject) => {
          myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
          myquery2 = { "lessonname": stu_sellesson, "teachername_fk": teachername };
          dbo.collection("lessonmasters").find(myquery2).toArray(function (err, res) {
            if (err) throw err;
            voiceover = res[0].voiceover;
            if (voiceover == "Kannada Male" || voiceover == "Kannada Female") {
              if (indicTTS == 0) {
                kannada_voiceover = 1;
              } else {
                kannada_voiceover = 0;
              }
              //voiceover = "Hindi Male";
            }
          });
          dbo.collection("pagedetails").find(myquery).toArray(function (err, result) {
            if (err) throw err;
            totalpagnum = result.length;
            studentsessiondata.setStudentLN(studentsessionuniqID, stu_sellesson, pagnum, totalpagnum);
            req.session.studentsessiondata = studentsessiondata;
            if (totalpagnum - 1 == pagnum) {
              if (exerciseflag == 1) {
                nxtflag = 1;
              } else {
                nxtflag = 0;
              }
            } else {
              exerciseflag = 0;
              nxtflag = 1;
            }
            console.log("inside page1");
            prevflag = 1;
            return resolve(result);
            // db.close();
          });
        });
      };


      var callMyPromise = async () => {
        var result = await (myPromise1());
        res.render('students/studentindexpage', { studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, StudentTC: studentTC, voiceover: voiceover, kannada_voiceover: kannada_voiceover });

      };



      callMyPromise().then(function (result) {

      });
    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/exerciseindex', function (req, res) {
  if (req.session.studentsessiondata) {
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    pagnum = studentsessiondata.getStudentPN(studentsessionuniqID);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    totalpagnum = studentsessiondata.getStudenttotalPN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);

    req.session.studentsessiondata = studentsessiondata;
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");

      myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
      dbo.collection("exercisemasters").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        console.log(result);
        if (result.length > 0) {
          var a = result.length;
          var b = 5;
          var x = parseInt(a / b);
          remainingcont = a % b
          if (remainingcont != 0) {
            totalPages = parseInt(a / b) + 1
            console.log(remainingcont);
            console.log(totalPages);
          }
          else {
            totalPages = parseInt(a / b)
            console.log(totalPages);
          }
          currentpg = 1;
          exercontprevflag = 1;
          if (currentpg == totalPages) {
            exercontnxtflag = 1;
            console.log(exercontnxtflag);
            res.render('students/exercisecontent', { data: result, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, exercontnxtflag: exercontnxtflag, exercontprevflag: exercontprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else {
            res.render('students/exercisecontent', { data: result, currentpg: currentpg, totalPages: totalPages, exercontnxtflag: exercontnxtflag, exercontprevflag: exercontprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          }


        } else {
          res.render('students/displaynoexercises')
        }
        db.close();
      });
    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});
router.post('/lessonpages', function (req, res) {
  //console.log(req.body.sellesson);
  if (req.session.studentsessiondata) {
    studentsessionuniqID = req.sessionID;
    console.log(req.sessionID);
    //stu_sellesson = req.body.sellesson;
    console.log(stu_sellesson);
    pagnum = 0;
    username = temp_stuname;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    console.log(req.session.studentsessiondata);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    pagnum = studentsessiondata.getStudentPN(studentsessionuniqID);
    totalpagnum = studentsessiondata.getStudenttotalPN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    TTSstats = studentsessiondata.getIndicTTS(studentsessionuniqID);
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      function myPromise_lessonpages() {
        return new Promise((resolve, reject) => {
          query = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };

          dbo.collection("exercisemasters").find(query).toArray(function (err, results) {
            if (err) throw err;
            if (results.length > 0) {
              exerciseflag = 1;
              //nxtflag = 1;
              console.log("hi hi");
            } else {
              exerciseflag = 0;
            }
            err
              ? reject(err)
              : resolve("done");
            //db.close();
          });
        });
      };


      var callMyPromise_lessonpages = async () => {
        var result = await (myPromise_lessonpages());
        function myPromise2_lessonpages() {
          return new Promise((resolve, reject) => {
            myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
            myquery2 = { "lessonname": stu_sellesson, "teachername_fk": teachername };
            dbo.collection("lessonmasters").find(myquery2).toArray(function (err, res) {
              if (err) throw err;
              voiceover = res[0].voiceover;
            });
            dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function (err, result) {
              if (err) throw err;
              totalpagnum = result.length;
              //studentsessiondata.setStudentLN(studentsessionuniqID,stu_sellesson,pagnum,totalpagnum);
              //req.session.studentsessiondata = studentsessiondata;
              if (totalpagnum - 1 == pagnum) {
                if (exerciseflag == 1) {
                  nxtflag = 1;
                } else {
                  nxtflag = 0;
                }
              } else {
                exerciseflag = 0;
                nxtflag = 1;
              }
              console.log("inside page1");
              prevflag = 1;
              return resolve(result);
              // db.close();
            });
          });
        };

        var callMyPromise2_lessonpages = async () => {
          var result = await (myPromise2_lessonpages());
          var layoutnumber = result[pagnum].layoutNo;
          console.log(result[pagnum]);
          lessnamesel = stu_sellesson.replace(/-/g, " ");
          lessnamesel = lessnamesel.replace(/  +/g, ' ');
          lessnamesel = lessnamesel.replace(/ /g, "_");
          if (layoutnumber == 1) {
            //console.log(result[pagnum]);
            console.log(TTSstats);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4 });
            } else {
              res.render('students/studentlayout1', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }

          } else if (layoutnumber == 2) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout2a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
            } else {
              console.log(result[pagnum]);
              res.render('students/studentlayout2', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }

          } else if (layoutnumber == 3) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout3a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6 });
            } else {
              res.render('students/studentlayout3', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 4) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
              f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout4a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7 });
            } else {
              console.log(result[pagnum]);
              res.render('students/studentlayout4', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              //             res.render('students/studentlayout1', {data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS});
            }

          } else if (layoutnumber == 5) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
              f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
              f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout5a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8 });
            } else {
              res.render('students/studentlayout5', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 6) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
              f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
              f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic6" + ".wav";
              f9 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout6a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8, f9: f9 });
            } else {
              res.render('students/studentlayout6', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 7) {
            //console.log(result[pagnum]);
            console.log(TTSstats);
            console.log(studentOM);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayoutV1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f4: f4 });
            } else {
              res.render('students/studentlayoutV1', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }

          }

        };

        callMyPromise2_lessonpages().then(function (result) {
          // console.log(layoutnumber);

        });
      };

      callMyPromise_lessonpages().then(function (result) {

      });
    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/prevlayoutV1', function (req, res) {
  if (req.session.studentsessiondata) {
    exerciseflag = 0;
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    pagnum = studentsessiondata.getStudentPN(studentsessionuniqID);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    totalpagnum = studentsessiondata.getStudenttotalPN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    TTSstats = studentsessiondata.getIndicTTS(studentsessionuniqID);
    pagnum = pagnum - 1;
    studentsessiondata.setStudentPN(studentsessionuniqID, pagnum);
    req.session.studentsessiondata = studentsessiondata;
    //console.log(req.session.studentsessiondata);
    console.log(req.session.studentsessiondata);
    if (pagnum == 0) {
      prevflag = 1;
    } else {
      prevflag = 0;
    }
    nxtflag = 1;
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
      dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function (err, result) {
        if (err) throw err;
        console.log(totalpagnum);
        if (result.length > 0) {
          var layoutnumber = result[pagnum].layoutNo;
          console.log(layoutnumber);
          lessnamesel = stu_sellesson.replace(/-/g, " ");
          lessnamesel = lessnamesel.replace(/  +/g, ' ');
          lessnamesel = lessnamesel.replace(/ /g, "_");
          if (layoutnumber == 1) {
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4 });
            } else {
              res.render('students/studentlayout1', { data: result[pagnum], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 2) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout2a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
            } else {
              res.render('students/studentlayout2', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 3) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout3a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6 });
            } else {
              res.render('students/studentlayout3', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 4) {
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
              f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout4a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7 });
            } else {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              res.render('students/studentlayout4', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 5) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
              f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
              f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout5a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8 });
            } else {
              res.render('students/studentlayout5', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 6) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
              f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
              f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic6" + ".wav";
              f9 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout6a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8, f9: f9 });
            } else {
              res.render('students/studentlayout6', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 7) {
            //console.log(result[pagnum]);
            console.log(TTSstats);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayoutV1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f4: f4 });
            } else {
              res.render('students/studentlayoutV1', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }

          }
        }
        db.close();
      });
    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});


router.post('/prevlayout1', function (req, res) {
  if (req.session.studentsessiondata) {
    exerciseflag = 0;
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    pagnum = studentsessiondata.getStudentPN(studentsessionuniqID);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    totalpagnum = studentsessiondata.getStudenttotalPN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    TTSstats = studentsessiondata.getIndicTTS(studentsessionuniqID);
    pagnum = pagnum - 1;
    studentsessiondata.setStudentPN(studentsessionuniqID, pagnum);
    req.session.studentsessiondata = studentsessiondata;
    //console.log(req.session.studentsessiondata);
    console.log(req.session.studentsessiondata);
    if (pagnum == 0) {
      prevflag = 1;
    } else {
      prevflag = 0;
    }
    nxtflag = 1;
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
      dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function (err, result) {
        if (err) throw err;
        console.log(totalpagnum);
        if (result.length > 0) {
          var layoutnumber = result[pagnum].layoutNo;
          console.log(layoutnumber);
          lessnamesel = stu_sellesson.replace(/-/g, " ");
          lessnamesel = lessnamesel.replace(/  +/g, ' ');
          lessnamesel = lessnamesel.replace(/ /g, "_");
          if (layoutnumber == 1) {
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4 });
            } else {
              res.render('students/studentlayout1', { data: result[pagnum], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 2) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout2a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
            } else {
              res.render('students/studentlayout2', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 3) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout3a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6 });
            } else {
              res.render('students/studentlayout3', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 4) {
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
              f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout4a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7 });
            } else {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              res.render('students/studentlayout4', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 5) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
              f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
              f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout5a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8 });
            } else {
              res.render('students/studentlayout5', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 6) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
              f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
              f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic6" + ".wav";
              f9 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout6a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8, f9: f9 });
            } else {
              res.render('students/studentlayout6', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 7) {
            //console.log(result[pagnum]);
            console.log(TTSstats);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayoutV1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f4: f4 });
            } else {
              res.render('students/studentlayoutV1', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }

          }
        }
        db.close();
      });
    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/prevlayout2', function (req, res) {
  if (req.session.studentsessiondata) {
    exerciseflag = 0;
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    pagnum = studentsessiondata.getStudentPN(studentsessionuniqID);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    totalpagnum = studentsessiondata.getStudenttotalPN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    pagnum = pagnum - 1;
    studentsessiondata.setStudentPN(studentsessionuniqID, pagnum);
    req.session.studentsessiondata = studentsessiondata;
    console.log(req.session.studentsessiondata);

    if (pagnum == 0) {
      prevflag = 1;
    } else {
      prevflag = 0;
    }
    nxtflag = 1;
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
      dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function (err, result) {
        if (err) throw err;
        console.log(totalpagnum);
        lessnamesel = stu_sellesson.replace(/-/g, " ");
        lessnamesel = lessnamesel.replace(/  +/g, ' ');
        lessnamesel = lessnamesel.replace(/ /g, "_");
        if (result.length > 0) {
          var layoutnumber = result[pagnum].layoutNo;
          console.log(layoutnumber);
          if (layoutnumber == 1) {
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4 });
            } else {
              res.render('students/studentlayout1', { data: result[pagnum], prevflag: prevflag, nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 2) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout2a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
            } else {
              res.render('students/studentlayout2', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], prevflag: prevflag, nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 3) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout3a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6 });
            } else {
              res.render('students/studentlayout3', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], prevflag: prevflag, nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 4) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
              f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout4a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7 });
            } else {
              res.render('students/studentlayout4', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 5) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
              f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
              f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout5a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8 });
            } else {
              res.render('students/studentlayout5', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 6) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
              f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
              f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic6" + ".wav";
              f9 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout6a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8, f9: f9 });
            } else {
              res.render('students/studentlayout6', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 7) {
            //console.log(result[pagnum]);
            console.log(TTSstats);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayoutV1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f4: f4 });
            } else {
              res.render('students/studentlayoutV1', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }

          }
        }
        db.close();
      });
    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/prevlayout3', function (req, res) {
  if (req.session.studentsessiondata) {
    exerciseflag = 0;
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    pagnum = studentsessiondata.getStudentPN(studentsessionuniqID);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    totalpagnum = studentsessiondata.getStudenttotalPN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    pagnum = pagnum - 1;
    if (pagnum == 0) {
      prevflag = 1;
    } else {
      prevflag = 0;
    }
    nxtflag = 1;
    studentsessiondata.setStudentPN(studentsessionuniqID, pagnum);
    req.session.studentsessiondata = studentsessiondata;
    //console.log(req.session.studentsessiondata);
    console.log(req.session.studentsessiondata);
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
      dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function (err, result) {
        if (err) throw err;
        console.log(totalpagnum);
        lessnamesel = stu_sellesson.replace(/-/g, " ");
        lessnamesel = lessnamesel.replace(/  +/g, ' ');
        lessnamesel = lessnamesel.replace(/ /g, "_");
        if (result.length > 0) {
          var layoutnumber = result[pagnum].layoutNo;
          console.log(layoutnumber);
          if (layoutnumber == 1) {
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4 });
            } else {
              res.render('students/studentlayout1', { data: result[pagnum], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 2) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout2a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
            } else {
              res.render('students/studentlayout2', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 3) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout3a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6 });
            } else {
              res.render('students/studentlayout3', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 4) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
              f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout4a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7 });
            } else {
              res.render('students/studentlayout4', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 5) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
              f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
              f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout5a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8 });
            } else {
              res.render('students/studentlayout5', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 6) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
              f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
              f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic6" + ".wav";
              f9 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout6a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8, f9: f9 });
            } else {
              res.render('students/studentlayout6', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 7) {
            //console.log(result[pagnum]);
            console.log(TTSstats);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayoutV1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f4: f4 });
            } else {
              res.render('students/studentlayoutV1', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }

          }
        }
        db.close();
      });
    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/prevlayout4', function (req, res) {
  if (req.session.studentsessiondata) {
    exerciseflag = 0;
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    pagnum = studentsessiondata.getStudentPN(studentsessionuniqID);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    totalpagnum = studentsessiondata.getStudenttotalPN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    pagnum = pagnum - 1;
    console.log(pagnum);
    if (pagnum == 0) {
      prevflag = 1;
    } else {
      prevflag = 0;
    }
    console.log(prevflag);
    nxtflag = 1;
    studentsessiondata.setStudentPN(studentsessionuniqID, pagnum);
    req.session.studentsessiondata = studentsessiondata;
    console.log(req.session.studentsessiondata);
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
      dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function (err, result) {
        if (err) throw err;
        console.log(totalpagnum);
        if (result.length > 0) {
          var layoutnumber = result[pagnum].layoutNo;
          console.log(layoutnumber);
          lessnamesel = stu_sellesson.replace(/-/g, " ");
          lessnamesel = lessnamesel.replace(/  +/g, ' ');
          lessnamesel = lessnamesel.replace(/ /g, "_");
          if (layoutnumber == 1) {
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4 });
            } else {
              res.render('students/studentlayout1', { data: result[pagnum], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 2) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout2a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
            } else {
              res.render('students/studentlayout2', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 3) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout3a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6 });
            } else {
              res.render('students/studentlayout3', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 4) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
              f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout4a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7 });
            } else {
              res.render('students/studentlayout4', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 5) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
              f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
              f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout5a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8 });
            } else {
              res.render('students/studentlayout5', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 6) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            res.render('students/studentlayout6', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (layoutnumber == 7) {
            //console.log(result[pagnum]);
            console.log(TTSstats);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayoutV1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f4: f4 });
            } else {
              res.render('students/studentlayoutV1', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }

          }
        }
        db.close();
      });
    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/prevlayout5', function (req, res) {
  if (req.session.studentsessiondata) {
    exerciseflag = 0;
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    pagnum = studentsessiondata.getStudentPN(studentsessionuniqID);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    totalpagnum = studentsessiondata.getStudenttotalPN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    pagnum = pagnum - 1;
    if (pagnum == 0) {
      prevflag = 1;
    } else {
      prevflag = 0;
    }
    nxtflag = 1;
    studentsessiondata.setStudentPN(studentsessionuniqID, pagnum);
    req.session.studentsessiondata = studentsessiondata;
    console.log(req.session.studentsessiondata);
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
      dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function (err, result) {
        if (err) throw err;
        console.log(totalpagnum);
        lessnamesel = stu_sellesson.replace(/-/g, " ");
        lessnamesel = lessnamesel.replace(/  +/g, ' ');
        lessnamesel = lessnamesel.replace(/ /g, "_");
        if (result.length > 0) {
          var layoutnumber = result[pagnum].layoutNo;
          console.log(layoutnumber);
          if (layoutnumber == 1) {
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4 });
            } else {
              res.render('students/studentlayout1', { data: result[pagnum], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 2) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout2a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
            } else {
              res.render('students/studentlayout2', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 3) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout3a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6 });
            } else {
              res.render('students/studentlayout3', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 4) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
              f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout4a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7 });
            } else {
              res.render('students/studentlayout4', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 5) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
              f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
              f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout5a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8 });
            } else {
              res.render('students/studentlayout5', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 6) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
              f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
              f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic6" + ".wav";
              f9 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout6a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8, f9: f9 });
            } else {
              res.render('students/studentlayout6', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 7) {
            //console.log(result[pagnum]);
            console.log(TTSstats);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayoutV1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f4: f4 });
            } else {
              res.render('students/studentlayoutV1', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }

          }
        }
        db.close();
      });
    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/prevlayout6', function (req, res) {
  if (req.session.studentsessiondata) {
    exerciseflag = 0;
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    pagnum = studentsessiondata.getStudentPN(studentsessionuniqID);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    totalpagnum = studentsessiondata.getStudenttotalPN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    pagnum = pagnum - 1;
    if (pagnum == 0) {
      prevflag = 1;
    } else {
      prevflag = 0;
    }
    nxtflag = 1;
    studentsessiondata.setStudentPN(studentsessionuniqID, pagnum);
    req.session.studentsessiondata = studentsessiondata;
    console.log(req.session.studentsessiondata);
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
      dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function (err, result) {
        if (err) throw err;
        console.log(totalpagnum);
        lessnamesel = stu_sellesson.replace(/-/g, " ");
        lessnamesel = lessnamesel.replace(/  +/g, ' ');
        lessnamesel = lessnamesel.replace(/ /g, "_");
        if (result.length > 0) {
          var layoutnumber = result[pagnum].layoutNo;
          console.log(layoutnumber);
          if (layoutnumber == 1) {
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4 });
            } else {
              res.render('students/studentlayout1', { data: result[pagnum], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 2) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout2a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
            } else {
              res.render('students/studentlayout2', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 3) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout3a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6 });
            } else {
              res.render('students/studentlayout3', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 4) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
              f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout4a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7 });
            } else {
              res.render('students/studentlayout4', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 5) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
              f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
              f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout5a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8 });
            } else {
              res.render('students/studentlayout5', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 6) {
            stuimgtemp = result[pagnum].imagepath;
            stutexttemp = result[pagnum].middletext;
            //console.log(imgtemp) ;
            stuimgsplit = stuimgtemp.split("|");
            stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
              f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
              f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
              f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
              f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
              f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic6" + ".wav";
              f9 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayout6a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8, f9: f9 });
            } else {
              res.render('students/studentlayout6', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }
          } else if (layoutnumber == 7) {
            //console.log(result[pagnum]);
            console.log(TTSstats);
            if (TTSstats == 1) {
              teachsplit = teachername.split("@");
              f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
              f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
              console.log(f1);
              console.log("am here in results");
              console.log(nxtflag);
              res.render('students/studentlayoutV1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f4: f4 });
            } else {
              res.render('students/studentlayoutV1', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
            }

          }
        }
        db.close();
      });
    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/nextlayoutV1', function (req, res) {
  if (req.session.studentsessiondata) {
    console.log("inside page2");
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    pagnum = studentsessiondata.getStudentPN(studentsessionuniqID);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    totalpagnum = studentsessiondata.getStudenttotalPN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    TTSstats = studentsessiondata.getIndicTTS(studentsessionuniqID);
    pagnum = pagnum + 1;
    studentsessiondata.setStudentPN(studentsessionuniqID, pagnum);
    req.session.studentsessiondata = studentsessiondata;
    console.log(req.session.studentsessiondata);
    prevflag = 0;
    if (exerciseflag == 1) {
      exerciseflag = 0;
      MongoClient.connect(url, function (err, db) {
        if (err) throw err;
        var dbo = db.db("KaviPLUS");

        myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
        dbo.collection("exercisemasters").find(myquery).toArray(function (err, result) {
          if (err) throw err;
          console.log(result);
          var a = result.length;
          var b = 5;
          var x = parseInt(a / b);
          remainingcont = a % b
          if (remainingcont != 0) {
            totalPages = parseInt(a / b) + 1
            console.log(remainingcont);
            console.log(totalPages);
          }
          else {
            totalPages = parseInt(a / b)
            console.log(totalPages);
          }
          currentpg = 1;
          exercontprevflag = 1;
          if (currentpg == totalPages) {
            exercontnxtflag = 1;
            console.log(exercontnxtflag);
            res.render('students/exercisecontent', { data: result, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, exercontnxtflag: exercontnxtflag, exercontprevflag: exercontprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else {
            res.render('students/exercisecontent', { data: result, currentpg: currentpg, totalPages: totalPages, exercontnxtflag: exercontnxtflag, exercontprevflag: exercontprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          }

          db.close();
        });
      });
    } else {
      MongoClient.connect(url, function (err, db) {
        if (err) throw err;
        var dbo = db.db("KaviPLUS");
        myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
        function myPromise_nextv1() {
          return new Promise((resolve, reject) => {
            if (totalpagnum - 1 == pagnum) {
              dbo.collection("exercisemasters").find(myquery).toArray(function (err, results) {
                if (err) throw err;
                if (results.length > 0) {
                  exerciseflag = 1;
                  nxtflag = 1;
                  console.log("hi hi");
                } else {
                  nxtflag = 0;
                  console.log("hh");
                }
                err
                  ? reject(err)
                  : resolve("done");
                //db.close();
              });
            }
            else {
              nxtflag = 1;
              return resolve("done");
            }
          });
        };

        var callMyPromise_nextv1 = async () => {
          var result = await (myPromise_nextv1());
          function myPromise_nextv1a() {
            return new Promise((resolve, reject) => {
              dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function (err, result) {
                if (err) throw err;
                return resolve(result);
              });
            });
          };

          var callMyPromise_nextv1a = async () => {
            var result = await (myPromise_nextv1a());
            var layoutnumber = result[pagnum].layoutNo;
            console.log(layoutnumber);
            lessnamesel = stu_sellesson.replace(/-/g, " ");
            lessnamesel = lessnamesel.replace(/  +/g, ' ');
            lessnamesel = lessnamesel.replace(/ /g, "_");
            if (layoutnumber == 1) {
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4 });
              } else {
                res.render('students/studentlayout1', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
              //res.render('students/studentlayout1', {data: result[pagnum], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS});
            } else if (layoutnumber == 2) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout2a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
              } else {
                res.render('students/studentlayout2', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 3) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout3a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6 });
              } else {
                res.render('students/studentlayout3', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 4) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
                f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout4a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7 });
              } else {
                res.render('students/studentlayout4', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 5) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
                f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
                f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout5a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8 });
              } else {
                res.render('students/studentlayout5', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 6) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
                f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
                f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic6" + ".wav";
                f9 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout6a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8, f9: f9 });
              } else {
                res.render('students/studentlayout6', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 7) {
              //console.log(result[pagnum]);
              console.log(TTSstats);
              console.log(studentOM);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayoutV1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f4: f4 });
              } else {
                res.render('students/studentlayoutV1', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }

            }
          };

          callMyPromise_nextv1a().then(function (result) {
            // console.log(layoutnumber);

          });
        };

        callMyPromise_nextv1().then(function (result) {

        });
      });
    }
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/nextlayout1', function (req, res) {
  if (req.session.studentsessiondata) {
    console.log("inside page2");
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    pagnum = studentsessiondata.getStudentPN(studentsessionuniqID);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    totalpagnum = studentsessiondata.getStudenttotalPN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    TTSstats = studentsessiondata.getIndicTTS(studentsessionuniqID);
    pagnum = pagnum + 1;
    studentsessiondata.setStudentPN(studentsessionuniqID, pagnum);
    req.session.studentsessiondata = studentsessiondata;
    console.log(req.session.studentsessiondata);
    prevflag = 0;
    if (exerciseflag == 1) {
      exerciseflag = 0;
      MongoClient.connect(url, function (err, db) {
        if (err) throw err;
        var dbo = db.db("KaviPLUS");

        myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
        dbo.collection("exercisemasters").find(myquery).toArray(function (err, result) {
          if (err) throw err;
          console.log(result);
          var a = result.length;
          var b = 5;
          var x = parseInt(a / b);
          remainingcont = a % b
          if (remainingcont != 0) {
            totalPages = parseInt(a / b) + 1
            console.log(remainingcont);
            console.log(totalPages);
          }
          else {
            totalPages = parseInt(a / b)
            console.log(totalPages);
          }
          currentpg = 1;
          exercontprevflag = 1;
          if (currentpg == totalPages) {
            exercontnxtflag = 1;
            console.log(exercontnxtflag);
            res.render('students/exercisecontent', { data: result, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, exercontnxtflag: exercontnxtflag, exercontprevflag: exercontprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else {
            res.render('students/exercisecontent', { data: result, currentpg: currentpg, totalPages: totalPages, exercontnxtflag: exercontnxtflag, exercontprevflag: exercontprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          }

          db.close();
        });
      });
    } else {
      MongoClient.connect(url, function (err, db) {
        if (err) throw err;
        var dbo = db.db("KaviPLUS");
        myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
        function myPromise_next1() {
          return new Promise((resolve, reject) => {
            if (totalpagnum - 1 == pagnum) {
              dbo.collection("exercisemasters").find(myquery).toArray(function (err, results) {
                if (err) throw err;
                if (results.length > 0) {
                  exerciseflag = 1;
                  nxtflag = 1;
                  console.log("hi hi");
                } else {
                  nxtflag = 0;
                  console.log("hh");
                }
                err
                  ? reject(err)
                  : resolve("done");
                //db.close();
              });
            }
            else {
              nxtflag = 1;
              return resolve("done");
            }
          });
        };

        var callMyPromise_next1 = async () => {
          var result = await (myPromise_next1());
          function myPromise_next1a() {
            return new Promise((resolve, reject) => {
              dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function (err, result) {
                if (err) throw err;
                return resolve(result);
              });
            });
          };

          var callMyPromise_next1a = async () => {
            var result = await (myPromise_next1a());
            var layoutnumber = result[pagnum].layoutNo;
            console.log(layoutnumber);
            lessnamesel = stu_sellesson.replace(/-/g, " ");
            lessnamesel = lessnamesel.replace(/  +/g, ' ');
            lessnamesel = lessnamesel.replace(/ /g, "_");
            if (layoutnumber == 1) {
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4 });
              } else {
                res.render('students/studentlayout1', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
              //res.render('students/studentlayout1', {data: result[pagnum], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS});
            } else if (layoutnumber == 2) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout2a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
              } else {
                res.render('students/studentlayout2', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 3) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout3a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6 });
              } else {
                res.render('students/studentlayout3', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 4) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
                f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout4a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7 });
              } else {
                res.render('students/studentlayout4', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 5) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
                f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
                f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout5a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8 });
              } else {
                res.render('students/studentlayout5', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 6) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
                f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
                f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic6" + ".wav";
                f9 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout6a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8, f9: f9 });
              } else {
                res.render('students/studentlayout6', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 7) {
              //console.log(result[pagnum]);
              console.log(TTSstats);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayoutV1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f4: f4 });
              } else {
                res.render('students/studentlayoutV1', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }

            }
          };

          callMyPromise_next1a().then(function (result) {
            // console.log(layoutnumber);

          });
        };

        callMyPromise_next1().then(function (result) {

        });
      });
    }
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/nextlayout2', function (req, res) {
  if (req.session.studentsessiondata) {
    studentsessionuniqID = req.sessionID;
    console.log(req.sessionID);
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    pagnum = studentsessiondata.getStudentPN(studentsessionuniqID);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    pagnum = pagnum + 1;
    totalpagnum = studentsessiondata.getStudenttotalPN(studentsessionuniqID);
    studentsessiondata.setStudentPN(studentsessionuniqID, pagnum);
    req.session.studentsessiondata = studentsessiondata;
    prevflag = 0;
    //console.log(req.session.studentsessiondata);
    console.log(req.session.studentsessiondata);
    if (exerciseflag == 1) {
      exerciseflag = 0;
      MongoClient.connect(url, function (err, db) {
        if (err) throw err;
        var dbo = db.db("KaviPLUS");

        myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
        dbo.collection("exercisemasters").find(myquery).toArray(function (err, result) {
          if (err) throw err;
          console.log(result);
          var a = result.length;
          var b = 5;
          var x = parseInt(a / b);
          remainingcont = a % b
          if (remainingcont != 0) {
            totalPages = parseInt(a / b) + 1
            console.log(remainingcont);
            console.log(totalPages);
          }
          else {
            totalPages = parseInt(a / b)
            console.log(totalPages);
          }
          currentpg = 1;
          exercontprevflag = 1;
          if (currentpg == totalPages) {
            exercontnxtflag = 1;
            console.log(exercontnxtflag);
            res.render('students/exercisecontent', { data: result, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, exercontnxtflag: exercontnxtflag, exercontprevflag: exercontprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else {
            res.render('students/exercisecontent', { data: result, currentpg: currentpg, totalPages: totalPages, exercontnxtflag: exercontnxtflag, exercontprevflag: exercontprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          }

          db.close();
        });
      });
    } else {
      MongoClient.connect(url, function (err, db) {
        if (err) throw err;
        var dbo = db.db("KaviPLUS");
        var dbs = db.db("KaviPLUS");
        myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
        function myPromise_next2() {
          return new Promise((resolve, reject) => {
            if (totalpagnum - 1 == pagnum) {
              console.log("inside");
              dbo.collection("exercisemasters").find(myquery).toArray(function (err, results) {
                if (err) throw err;
                if (results.length > 0) {
                  exerciseflag = 1;
                  nxtflag = 1;
                  console.log("hi hi");
                } else {
                  nxtflag = 0;
                  console.log("hh");
                }
                err
                  ? reject(err)
                  : resolve("done");
                //db.close();
              });
            } else {
              nxtflag = 1;
              return resolve("done");
            }
          });
        };

        var callMyPromise_next2 = async () => {
          var result = await (myPromise_next2());
          function myPromise_next2a() {
            return new Promise((resolve, reject) => {
              dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function (err, result) {
                if (err) throw err;
                return resolve(result);
                db.close();
              });
            });
          };

          var callMyPromise_next2a = async () => {
            var result = await (myPromise_next2a());
            if (result.length > 0) {
              var layoutnumber = result[pagnum].layoutNo;
              console.log(layoutnumber);
              lessnamesel = stu_sellesson.replace(/-/g, " ");
              lessnamesel = lessnamesel.replace(/  +/g, ' ');
              lessnamesel = lessnamesel.replace(/ /g, "_");
              if (layoutnumber == 1) {
                console.log(result[pagnum]);
                if (TTSstats == 1) {
                  teachsplit = teachername.split("@");
                  f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                  f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                  f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                  f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                  console.log(f1);
                  console.log("am here in results");
                  console.log(nxtflag);
                  res.render('students/studentlayout1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4 });
                } else {
                  res.render('students/studentlayout1', { data: result[pagnum], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
                }
              } else if (layoutnumber == 2) {
                stuimgtemp = result[pagnum].imagepath;
                stutexttemp = result[pagnum].middletext;
                // //console.log(imgtemp) ;
                stuimgsplit = stuimgtemp.split("|");
                stutextsplit = stutexttemp.split("|");
                console.log(result[pagnum]);
                if (TTSstats == 1) {
                  teachsplit = teachername.split("@");
                  f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                  f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                  f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                  f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                  f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                  console.log(f1);
                  console.log("am here in results");
                  console.log(nxtflag);
                  res.render('students/studentlayout2a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
                } else {
                  res.render('students/studentlayout2', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
                }
              } else if (layoutnumber == 3) {
                stuimgtemp = result[pagnum].imagepath;
                stutexttemp = result[pagnum].middletext;
                stuimgsplit = stuimgtemp.split("|");
                stutextsplit = stutexttemp.split("|");
                console.log(result[pagnum]);
                if (TTSstats == 1) {
                  teachsplit = teachername.split("@");
                  f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                  f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                  f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                  f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                  f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                  f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                  console.log(f1);
                  console.log("am here in results");
                  console.log(nxtflag);
                  res.render('students/studentlayout3a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6 });
                } else {
                  res.render('students/studentlayout3', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
                }
              } else if (layoutnumber == 4) {
                stuimgtemp = result[pagnum].imagepath;
                stutexttemp = result[pagnum].middletext;
                stuimgsplit = stuimgtemp.split("|");
                stutextsplit = stutexttemp.split("|");
                console.log(result[pagnum]);
                if (TTSstats == 1) {
                  teachsplit = teachername.split("@");
                  f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                  f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                  f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                  f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                  f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                  f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
                  f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                  console.log(f1);
                  console.log("am here in results");
                  console.log(nxtflag);
                  res.render('students/studentlayout4a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7 });
                } else {
                  res.render('students/studentlayout4', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
                }
              } else if (layoutnumber == 5) {
                stuimgtemp = result[pagnum].imagepath;
                stutexttemp = result[pagnum].middletext;
                stuimgsplit = stuimgtemp.split("|");
                stutextsplit = stutexttemp.split("|");
                console.log(result[pagnum]);
                if (TTSstats == 1) {
                  teachsplit = teachername.split("@");
                  f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                  f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                  f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                  f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                  f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                  f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
                  f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
                  f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                  console.log(f1);
                  console.log("am here in results");
                  console.log(nxtflag);
                  res.render('students/studentlayout5a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8 });
                } else {
                  res.render('students/studentlayout5', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
                }
              } else if (layoutnumber == 6) {
                stuimgtemp = result[pagnum].imagepath;
                stutexttemp = result[pagnum].middletext;
                stuimgsplit = stuimgtemp.split("|");
                stutextsplit = stutexttemp.split("|");
                console.log(result[pagnum]);
                if (TTSstats == 1) {
                  teachsplit = teachername.split("@");
                  f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                  f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                  f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                  f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                  f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                  f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
                  f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
                  f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic6" + ".wav";
                  f9 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                  console.log(f1);
                  console.log("am here in results");
                  console.log(nxtflag);
                  res.render('students/studentlayout6a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8, f9: f9 });
                } else {
                  res.render('students/studentlayout6', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
                }
              } else if (layoutnumber == 7) {
                //console.log(result[pagnum]);
                console.log(TTSstats);
                if (TTSstats == 1) {
                  teachsplit = teachername.split("@");
                  f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                  f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                  console.log(f1);
                  console.log("am here in results");
                  console.log(nxtflag);
                  res.render('students/studentlayoutV1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f4: f4 });
                } else {
                  res.render('students/studentlayoutV1', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
                }

              }
            }


          };

          callMyPromise_next2a().then(function (result) {
            // console.log(layoutnumber);

          });

        };
        callMyPromise_next2().then(function (result) {
          // console.log(layoutnumber);

        });
      });
    }
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/nextlayout3', function (req, res) {
  if (req.session.studentsessiondata) {
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    pagnum = studentsessiondata.getStudentPN(studentsessionuniqID);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    pagnum = pagnum + 1;
    totalpagnum = studentsessiondata.getStudenttotalPN(studentsessionuniqID);
    studentsessiondata.setStudentPN(studentsessionuniqID, pagnum);
    req.session.studentsessiondata = studentsessiondata;
    console.log(req.session.studentsessiondata);
    prevflag = 0;

    if (exerciseflag == 1) {
      exerciseflag = 0;
      MongoClient.connect(url, function (err, db) {
        if (err) throw err;
        var dbo = db.db("KaviPLUS");

        myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
        dbo.collection("exercisemasters").find(myquery).toArray(function (err, result) {
          if (err) throw err;
          console.log(result);
          var a = result.length;
          var b = 5;
          var x = parseInt(a / b);
          remainingcont = a % b
          if (remainingcont != 0) {
            totalPages = parseInt(a / b) + 1
            console.log(remainingcont);
            console.log(totalPages);
          }
          else {
            totalPages = parseInt(a / b)
            console.log(totalPages);
          }
          currentpg = 1;
          exercontprevflag = 1;
          if (currentpg == totalPages) {
            exercontnxtflag = 1;
            console.log(exercontnxtflag);
            res.render('students/exercisecontent', { data: result, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, exercontnxtflag: exercontnxtflag, exercontprevflag: exercontprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else {
            res.render('students/exercisecontent', { data: result, currentpg: currentpg, totalPages: totalPages, exercontnxtflag: exercontnxtflag, exercontprevflag: exercontprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          }

          db.close();
        });
      });
    } else {
      MongoClient.connect(url, function (err, db) {
        if (err) throw err;
        var dbo = db.db("KaviPLUS");
        myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
        function myPromise_next3() {
          return new Promise((resolve, reject) => {
            if (totalpagnum - 1 == pagnum) {
              console.log("inside");
              dbo.collection("exercisemasters").find(myquery).toArray(function (err, result) {
                if (err) throw err;
                if (result.length > 0) {
                  exerciseflag = 1;
                  nxtflag = 1;
                  console.log("hi hi");
                } else {
                  nxtflag = 0;
                  console.log("hh");
                }
                err
                  ? reject(err)
                  : resolve("done");
                //db.close();
              });
            } else {
              nxtflag = 1;
              return resolve("done");
            }
          });
        };

        var callMyPromise_next3 = async () => {
          var result = await (myPromise_next3());
          function myPromise_next3a() {
            return new Promise((resolve, reject) => {
              dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function (err, result) {
                if (err) throw err;
                return resolve(result);
                db.close();
              });

            });
          };

          var callMyPromise_next3a = async () => {
            var result = await (myPromise_next3a());
            var layoutnumber = result[pagnum].layoutNo;
            console.log(layoutnumber);
            lessnamesel = stu_sellesson.replace(/-/g, " ");
            lessnamesel = lessnamesel.replace(/  +/g, ' ');
            lessnamesel = lessnamesel.replace(/ /g, "_");
            if (layoutnumber == 1) {
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4 });
              } else {
                res.render('students/studentlayout1', { data: result[pagnum], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 2) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout2a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
              } else {
                res.render('students/studentlayout2', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 3) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout3a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6 });
              } else {
                res.render('students/studentlayout3', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 4) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
                f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout4a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7 });
              } else {
                res.render('students/studentlayout4', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 5) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
                f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
                f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout5a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8 });
              } else {
                res.render('students/studentlayout5', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 6) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
                f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
                f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic6" + ".wav";
                f9 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout6a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8, f9: f9 });
              } else {
                res.render('students/studentlayout6', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 7) {
              //console.log(result[pagnum]);
              console.log(TTSstats);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayoutV1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f4: f4 });
              } else {
                res.render('students/studentlayoutV1', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }

            }
          };

          callMyPromise_next3a().then(function (result) {
            // console.log(layoutnumber);

          });
        };

        callMyPromise_next3().then(function (result) {
          // console.log(layoutnumber);

        });

      });
    }
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/nextlayout4', function (req, res) {
  if (req.session.studentsessiondata) {
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    pagnum = studentsessiondata.getStudentPN(studentsessionuniqID);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    TTSstats = studentsessiondata.getIndicTTS(studentsessionuniqID);
    pagnum = pagnum + 1;
    totalpagnum = studentsessiondata.getStudenttotalPN(studentsessionuniqID);
    studentsessiondata.setStudentPN(studentsessionuniqID, pagnum);
    req.session.studentsessiondata = studentsessiondata;
    prevflag = 0;
    //console.log(req.session.studentsessiondata);
    console.log(req.session.studentsessiondata);
    if (exerciseflag == 1) {
      exerciseflag = 0;
      MongoClient.connect(url, function (err, db) {
        if (err) throw err;
        var dbo = db.db("KaviPLUS");

        myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
        dbo.collection("exercisemasters").find(myquery).toArray(function (err, result) {
          if (err) throw err;
          console.log(result);
          var a = result.length;
          var b = 5;
          var x = parseInt(a / b);
          remainingcont = a % b
          if (remainingcont != 0) {
            totalPages = parseInt(a / b) + 1
            console.log(remainingcont);
            console.log(totalPages);
          }
          else {
            totalPages = parseInt(a / b)
            console.log(totalPages);
          }
          currentpg = 1;
          exercontprevflag = 1;
          if (currentpg == totalPages) {
            exercontnxtflag = 1;
            console.log(exercontnxtflag);
            res.render('students/exercisecontent', { data: result, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, exercontnxtflag: exercontnxtflag, exercontprevflag: exercontprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else {
            res.render('students/exercisecontent', { data: result, currentpg: currentpg, totalPages: totalPages, exercontnxtflag: exercontnxtflag, exercontprevflag: exercontprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          }

          db.close();
        });
      });
    } else {
      MongoClient.connect(url, function (err, db) {
        if (err) throw err;
        var dbo = db.db("KaviPLUS");
        myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
        function myPromise_next4() {
          return new Promise((resolve, reject) => {
            if (totalpagnum - 1 == pagnum) {
              console.log("inside");
              dbo.collection("exercisemasters").find(myquery).toArray(function (err, result) {
                if (err) throw err;
                if (result.length > 0) {
                  exerciseflag = 1;
                  nxtflag = 1;
                  console.log("hi hi");
                } else {
                  nxtflag = 0;
                  console.log("hh");
                }
                err
                  ? reject(err)
                  : resolve("done");
              });
            } else {
              nxtflag = 1;
              return resolve("done");
            }
          });
        };

        var callMyPromise_next4 = async () => {
          var result = await (myPromise_next4());
          function myPromise_next4a() {
            return new Promise((resolve, reject) => {
              dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function (err, result) {
                if (err) throw err;
                return resolve(result);
                db.close();
              });
            });
          };
          var callMyPromise_next4a = async () => {
            var result = await (myPromise_next4a());
            var layoutnumber = result[pagnum].layoutNo;
            console.log(layoutnumber);
            lessnamesel = stu_sellesson.replace(/-/g, " ");
            lessnamesel = lessnamesel.replace(/  +/g, ' ');
            lessnamesel = lessnamesel.replace(/ /g, "_");
            if (layoutnumber == 1) {
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(prevflag);
                res.render('students/studentlayout1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4 });
              } else {
                res.render('students/studentlayout1', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
              //res.render('students/studentlayout1', {data: result[pagnum], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS});
            } else if (layoutnumber == 2) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout2a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
              } else {
                res.render('students/studentlayout2', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 3) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout3a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6 });
              } else {
                res.render('students/studentlayout3', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 4) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
                f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout4a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7 });
              } else {
                res.render('students/studentlayout4', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 5) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
                f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
                f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout5a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8 });
              } else {
                res.render('students/studentlayout5', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 6) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
                f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
                f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic6" + ".wav";
                f9 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout6a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8, f9: f9 });
              } else {
                res.render('students/studentlayout6', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 7) {
              //console.log(result[pagnum]);
              console.log(TTSstats);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayoutV1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f4: f4 });
              } else {
                res.render('students/studentlayoutV1', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }

            }
          };

          callMyPromise_next4a().then(function (result) {
            // console.log(layoutnumber);

          });
        };

        callMyPromise_next4().then(function (result) {
          // console.log(layoutnumber);

        });

      });
    }
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }

});

router.post('/nextlayout5', function (req, res) {
  if (req.session.studentsessiondata) {
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    pagnum = studentsessiondata.getStudentPN(studentsessionuniqID);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    pagnum = pagnum + 1;
    totalpagnum = studentsessiondata.getStudenttotalPN(studentsessionuniqID);
    studentsessiondata.setStudentPN(studentsessionuniqID, pagnum);
    req.session.studentsessiondata = studentsessiondata;
    //console.log(req.session.studentsessiondata);
    console.log(req.session.studentsessiondata);
    prevflag = 0;
    if (exerciseflag == 1) {
      exerciseflag = 0;
      MongoClient.connect(url, function (err, db) {
        if (err) throw err;
        var dbo = db.db("KaviPLUS");

        myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
        dbo.collection("exercisemasters").find(myquery).toArray(function (err, result) {
          if (err) throw err;
          console.log(result);
          var a = result.length;
          var b = 5;
          var x = parseInt(a / b);
          remainingcont = a % b
          if (remainingcont != 0) {
            totalPages = parseInt(a / b) + 1
            console.log(remainingcont);
            console.log(totalPages);
          }
          else {
            totalPages = parseInt(a / b)
            console.log(totalPages);
          }
          exercontprevflag = 1;
          currentpg = 1;
          if (currentpg == totalPages) {
            exercontnxtflag = 1;
            console.log(exercontnxtflag);
            res.render('students/exercisecontent', { data: result, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, exercontnxtflag: exercontnxtflag, exercontprevflag: exercontprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else {
            res.render('students/exercisecontent', { data: result, currentpg: currentpg, totalPages: totalPages, exercontnxtflag: exercontnxtflag, exercontprevflag: exercontprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          }

          db.close();
        });
      });
    } else {
      MongoClient.connect(url, function (err, db) {
        if (err) throw err;
        var dbo = db.db("KaviPLUS");
        myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
        function myPromise_next5() {
          return new Promise((resolve, reject) => {
            if (totalpagnum - 1 == pagnum) {
              console.log("inside");
              dbo.collection("exercisemasters").find(myquery).toArray(function (err, result) {
                if (err) throw err;
                if (result.length > 0) {
                  exerciseflag = 1;
                  nxtflag = 1;
                  console.log("hi hi");
                } else {
                  nxtflag = 0;
                  console.log("hh");
                }
                err
                  ? reject(err)
                  : resolve("done");
              });
            } else {
              nxtflag = 1;
              return resolve("done");
            }
          });
        };
        var callMyPromise_next5 = async () => {
          var result = await (myPromise_next5());
          function myPromise_next5a() {
            return new Promise((resolve, reject) => {
              dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function (err, result) {
                if (err) throw err;
                return resolve(result);
                db.close();
              });
            });
          };

          var callMyPromise_next5a = async () => {
            var result = await (myPromise_next5a());
            var layoutnumber = result[pagnum].layoutNo;
            console.log(layoutnumber);
            lessnamesel = stu_sellesson.replace(/-/g, " ");
            lessnamesel = lessnamesel.replace(/  +/g, ' ');
            lessnamesel = lessnamesel.replace(/ /g, "_");
            if (layoutnumber == 1) {
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4 });
              } else {
                res.render('students/studentlayout1', { data: result[pagnum], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 2) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout2a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
              } else {
                res.render('students/studentlayout2', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 3) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout3a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6 });
              } else {
                res.render('students/studentlayout3', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 4) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
                f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout4a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7 });
              } else {
                res.render('students/studentlayout4', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 5) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
                f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
                f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout5a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8 });
              } else {
                res.render('students/studentlayout5', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 6) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
                f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
                f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic6" + ".wav";
                f9 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout6a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8, f9: f9 });
              } else {
                res.render('students/studentlayout6', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 7) {
              //console.log(result[pagnum]);
              console.log(TTSstats);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayoutV1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f4: f4 });
              } else {
                res.render('students/studentlayoutV1', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }

            }
          };

          callMyPromise_next5a().then(function (result) {
            // console.log(layoutnumber);

          });
        };

        callMyPromise_next5().then(function (result) {
          // console.log(layoutnumber);

        });

      });
    }
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/nextlayout6', function (req, res) {
  if (req.session.studentsessiondata) {
    studentsessionuniqID = req.sessionID;
    studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
    pagnum = studentsessiondata.getStudentPN(studentsessionuniqID);
    stu_sellesson = studentsessiondata.getStudentLN(studentsessionuniqID);
    teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
    studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
    studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
    studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
    studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
    studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
    pagnum = pagnum + 1;
    totalpagnum = studentsessiondata.getStudenttotalPN(studentsessionuniqID);
    studentsessiondata.setStudentPN(studentsessionuniqID, pagnum);
    req.session.studentsessiondata = studentsessiondata;
    prevflag = 0;
    //console.log(req.session.studentsessiondata);
    console.log(req.session.studentsessiondata);

    if (exerciseflag == 1) {
      exerciseflag = 0;
      MongoClient.connect(url, function (err, db) {
        if (err) throw err;
        var dbo = db.db("KaviPLUS");

        myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
        dbo.collection("exercisemasters").find(myquery).toArray(function (err, result) {
          if (err) throw err;
          console.log(result);
          var a = result.length;
          var b = 5;
          var x = parseInt(a / b);
          remainingcont = a % b
          if (remainingcont != 0) {
            totalPages = parseInt(a / b) + 1
            console.log(remainingcont);
            console.log(totalPages);
          }
          else {
            totalPages = parseInt(a / b)
            console.log(totalPages);
          }
          exercontprevflag = 1;
          currentpg = 1;
          if (currentpg == totalPages) {
            exercontnxtflag = 1;
            console.log(exercontnxtflag);
            res.render('students/exercisecontent', { data: result, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, exercontnxtflag: exercontnxtflag, exercontprevflag: exercontprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else {
            res.render('students/exercisecontent', { data: result, currentpg: currentpg, totalPages: totalPages, exercontnxtflag: exercontnxtflag, exercontprevflag: exercontprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          }

          db.close();
        });
      });
    } else {
      MongoClient.connect(url, function (err, db) {
        if (err) throw err;
        var dbo = db.db("KaviPLUS");
        myquery = { "lessonname_fk": stu_sellesson };
        function myPromise_next6() {
          return new Promise((resolve, reject) => {
            if (totalpagnum - 1 == pagnum) {
              console.log("inside");

              myquery = { "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
              dbo.collection("exercisemasters").find(myquery).toArray(function (err, result) {
                if (err) throw err;
                if (result.length > 0) {
                  exerciseflag = 1;
                  nxtflag = 1;
                  console.log("hi hi");
                } else {
                  nxtflag = 0;
                  console.log("hh");
                }
                err
                  ? reject(err)
                  : resolve("done");
              });
            } else {
              nxtflag = 1;
              return resolve("done");
            }
          });
        };

        var callMyPromise_next6 = async () => {
          var result = await (myPromise_next6());
          function myPromise_next6a() {
            return new Promise((resolve, reject) => {
              dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function (err, result) {
                if (err) throw err;
                return resolve(result);
                db.close();
              });
            });
          };

          var callMyPromise_next6a = async () => {
            var result = await (myPromise_next6a());
            var layoutnumber = result[pagnum].layoutNo;
            console.log(layoutnumber);
            lessnamesel = stu_sellesson.replace(/-/g, " ");
            lessnamesel = lessnamesel.replace(/  +/g, ' ');
            lessnamesel = lessnamesel.replace(/ /g, "_");
            if (layoutnumber == 1) {
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4 });
              } else {
                res.render('students/studentlayout1', { data: result[pagnum], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 2) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout2a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
              } else {
                res.render('students/studentlayout2', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 3) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout3a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6 });
              } else {
                res.render('students/studentlayout3', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 4) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              // //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
                f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout4a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7 });
              } else {
                res.render('students/studentlayout4', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 5) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
                f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
                f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout5a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8 });
              } else {
                res.render('students/studentlayout5', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 6) {
              stuimgtemp = result[pagnum].imagepath;
              stutexttemp = result[pagnum].middletext;
              //console.log(imgtemp) ;
              stuimgsplit = stuimgtemp.split("|");
              stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f2 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "tt" + ".wav";
                f3 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic1" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic2" + ".wav";
                f5 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic3" + ".wav";
                f6 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic4" + ".wav";
                f7 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic5" + ".wav";
                f8 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "ic6" + ".wav";
                f9 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayout6a', { data: result[pagnum], voiceover: voiceover, stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5, f6: f6, f7: f7, f8: f8, f9: f9 });
              } else {
                res.render('students/studentlayout6', { data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }
            } else if (layoutnumber == 7) {
              //console.log(result[pagnum]);
              console.log(TTSstats);
              if (TTSstats == 1) {
                teachsplit = teachername.split("@");
                f1 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "pgt" + ".wav";
                f4 = teachsplit[0] + "_" + lessnamesel + "_" + "page" + (pagnum + 1) + "_" + "bt" + ".wav";
                console.log(f1);
                console.log("am here in results");
                console.log(nxtflag);
                res.render('students/studentlayoutV1a', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f4: f4 });
              } else {
                res.render('students/studentlayoutV1', { data: result[pagnum], voiceover: voiceover, nxtflag: nxtflag, prevflag: prevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              }

            }
          };

          callMyPromise_next6a().then(function (result) {
            // console.log(layoutnumber);

          });
        };

        callMyPromise_next6().then(function (result) {
          // console.log(layoutnumber);

        });


      });
    }
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/studentexit', function (req, res) {
  if (req.session.studentsessiondata) {
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      studentsessionuniqID = req.sessionID;
      studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
      temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
      teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
      studentlanguage = studentsessiondata.getStudentLANG(studentsessionuniqID);
      myquery = { "studentname": temp_stuname, "teachername_fk": teachername, "language_fk": studentlanguage };
      //myquery = { "studentname": temp_stuname, "teachername_fk": teachername };
      query = { "studentname": temp_stuname, "teachername_fk": teachername };

      dbo.collection("assignedlessons").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        console.log(result);
        var a = result.length;
        var b = 5;
        var x = parseInt(a / b);
        remainingcont = a % b
        if (remainingcont != 0) {
          totalPages = parseInt(a / b) + 1
          console.log(remainingcont);
          console.log(totalPages);
        }
        else {
          totalPages = parseInt(a / b)
          console.log(totalPages);
        }
        studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
        studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
        studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
        studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
        studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
        studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
        console.log(studentSC);
        currentpg = 1;
        contprevflag = 1;
        if (studentlanguage = "English") {
          studentlanguage = "UK" + " " + studentlanguage;
        } else if (studentlanguage = "Kannada") {
          studentlanguage = "Kannada";
        }
        if (currentpg == totalPages) {
          contnxtflag = 1;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
        } else {
          contnxtflag = 0;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
        }

        db.close();
      });

    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/exitlayoutV1', function (req, res) {
  if (req.session.studentsessiondata) {
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      studentsessionuniqID = req.sessionID;
      studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
      temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
      teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
      studentlanguage = studentsessiondata.getStudentLANG(studentsessionuniqID);
      myquery = { "studentname": temp_stuname, "teachername_fk": teachername, "language_fk": studentlanguage };
      query = { "studentname": temp_stuname, "teachername_fk": teachername };

      dbo.collection("assignedlessons").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        console.log(result);
        var a = result.length;
        var b = 5;
        var x = parseInt(a / b);
        remainingcont = a % b
        if (remainingcont != 0) {
          totalPages = parseInt(a / b) + 1
          console.log(remainingcont);
          console.log(totalPages);
        }
        else {
          totalPages = parseInt(a / b)
          console.log(totalPages);
        }
        studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
        studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
        studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
        studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
        studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
        studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
        console.log(studentSC);
        currentpg = 1;
        contprevflag = 1;
        if (studentlanguage = "English") {
          studentlanguage = "UK" + " " + studentlanguage;
        }
        if (currentpg == totalPages) {
          contnxtflag = 1;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, studentlanguage: studentlanguage });
        } else {
          contnxtflag = 0;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, studentlanguage: studentlanguage });
        }

        db.close();
      });

    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/exitlayout1', function (req, res) {
  if (req.session.studentsessiondata) {
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      studentsessionuniqID = req.sessionID;
      studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
      temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
      teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
      studentlanguage = studentsessiondata.getStudentLANG(studentsessionuniqID);
      myquery = { "studentname": temp_stuname, "teachername_fk": teachername, "language_fk": studentlanguage };
      query = { "studentname": temp_stuname, "teachername_fk": teachername };

      dbo.collection("assignedlessons").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        console.log(result);
        var a = result.length;
        var b = 5;
        var x = parseInt(a / b);
        remainingcont = a % b
        if (remainingcont != 0) {
          totalPages = parseInt(a / b) + 1
          console.log(remainingcont);
          console.log(totalPages);
        }
        else {
          totalPages = parseInt(a / b)
          console.log(totalPages);
        }
        studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
        studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
        studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
        studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
        studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
        studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
        console.log(studentSC);
        currentpg = 1;
        contprevflag = 1;
        if (studentlanguage = "English") {
          studentlanguage = "UK" + " " + studentlanguage;
        }
        if (currentpg == totalPages) {
          contnxtflag = 1;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, studentlanguage: studentlanguage });
        } else {
          contnxtflag = 0;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, studentlanguage: studentlanguage });
        }

        db.close();
      });

    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/exitlayout2', function (req, res) {
  if (req.session.studentsessiondata) {
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      studentsessionuniqID = req.sessionID;
      studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
      temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
      teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
      studentlanguage = studentsessiondata.getStudentLANG(studentsessionuniqID);
      myquery = { "studentname": temp_stuname, "teachername_fk": teachername, "language_fk": studentlanguage };
      query = { "studentname": temp_stuname, "teachername_fk": teachername };

      dbo.collection("assignedlessons").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        console.log(result);
        var a = result.length;
        var b = 5;
        var x = parseInt(a / b);
        remainingcont = a % b
        if (remainingcont != 0) {
          totalPages = parseInt(a / b) + 1
          console.log(remainingcont);
          console.log(totalPages);
        }
        else {
          totalPages = parseInt(a / b)
          console.log(totalPages);
        }
        studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
        studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
        studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
        studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
        studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
        studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
        console.log(studentSC);
        currentpg = 1;
        contprevflag = 1;
        if (currentpg == totalPages) {
          contnxtflag = 1;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
        } else {
          contnxtflag = 0;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
        }

        db.close();
      });

    })
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/exitlayout3', function (req, res) {
  if (req.session.studentsessiondata) {
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      studentsessionuniqID = req.sessionID;
      studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
      temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
      teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
      studentlanguage = studentsessiondata.getStudentLANG(studentsessionuniqID);
      myquery = { "studentname": temp_stuname, "teachername_fk": teachername, "language_fk": studentlanguage };
      query = { "studentname": temp_stuname, "teachername_fk": teachername };

      dbo.collection("assignedlessons").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        console.log(result);
        var a = result.length;
        var b = 5;
        var x = parseInt(a / b);
        remainingcont = a % b
        if (remainingcont != 0) {
          totalPages = parseInt(a / b) + 1
          console.log(remainingcont);
          console.log(totalPages);
        }
        else {
          totalPages = parseInt(a / b)
          console.log(totalPages);
        }
        studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
        studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
        studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
        studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
        studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
        studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
        console.log(studentSC);
        currentpg = 1;
        contprevflag = 1;
        if (studentlanguage = "English") {
          studentlanguage = "UK" + " " + studentlanguage;
        }
        if (currentpg == totalPages) {
          contnxtflag = 1;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
        } else {
          contnxtflag = 0;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
        }

        db.close();
      });

    })
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/exitlayout4', function (req, res) {
  if (req.session.studentsessiondata) {
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      studentsessionuniqID = req.sessionID;
      studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
      temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
      teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
      studentlanguage = studentsessiondata.getStudentLANG(studentsessionuniqID);
      myquery = { "studentname": temp_stuname, "teachername_fk": teachername, "language_fk": studentlanguage };
      query = { "studentname": temp_stuname, "teachername_fk": teachername };

      dbo.collection("assignedlessons").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        console.log(result);
        var a = result.length;
        var b = 5;
        var x = parseInt(a / b);
        remainingcont = a % b
        if (remainingcont != 0) {
          totalPages = parseInt(a / b) + 1
          console.log(remainingcont);
          console.log(totalPages);
        }
        else {
          totalPages = parseInt(a / b)
          console.log(totalPages);
        }
        studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
        studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
        studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
        studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
        studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
        studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
        console.log(studentSC);
        currentpg = 1;
        contprevflag = 1;
        if (studentlanguage = "English") {
          studentlanguage = "UK" + " " + studentlanguage;
        }
        if (currentpg == totalPages) {
          contnxtflag = 1;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
        } else {
          contnxtflag = 0;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
        }

        db.close();
      });

    })
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/exitlayout5', function (req, res) {
  if (req.session.studentsessiondata) {
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      studentsessionuniqID = req.sessionID;
      studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
      temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
      teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
      studentlanguage = studentsessiondata.getStudentLANG(studentsessionuniqID);
      myquery = { "studentname": temp_stuname, "teachername_fk": teachername, "language_fk": studentlanguage };
      query = { "studentname": temp_stuname, "teachername_fk": teachername };

      dbo.collection("assignedlessons").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        console.log(result);
        var a = result.length;
        var b = 5;
        var x = parseInt(a / b);
        remainingcont = a % b
        if (remainingcont != 0) {
          totalPages = parseInt(a / b) + 1
          console.log(remainingcont);
          console.log(totalPages);
        }
        else {
          totalPages = parseInt(a / b)
          console.log(totalPages);
        }
        studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
        studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
        studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
        studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
        studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
        studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
        console.log(studentSC);
        currentpg = 1;
        contprevflag = 1;
        if (studentlanguage = "English") {
          studentlanguage = "UK" + " " + studentlanguage;
        }
        if (currentpg == totalPages) {
          contnxtflag = 1;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
        } else {
          contnxtflag = 0;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
        }

        db.close();
      });

    })
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/exitlayout6', function (req, res) {
  if (req.session.studentsessiondata) {
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      studentsessionuniqID = req.sessionID;
      studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
      temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
      teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
      studentlanguage = studentsessiondata.getStudentLANG(studentsessionuniqID);
      myquery = { "studentname": temp_stuname, "teachername_fk": teachername, "language_fk": studentlanguage };
      query = { "studentname": temp_stuname, "teachername_fk": teachername };

      dbo.collection("assignedlessons").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        console.log(result);
        var a = result.length;
        var b = 5;
        var x = parseInt(a / b);
        remainingcont = a % b
        if (remainingcont != 0) {
          totalPages = parseInt(a / b) + 1
          console.log(remainingcont);
          console.log(totalPages);
        }
        else {
          totalPages = parseInt(a / b)
          console.log(totalPages);
        }
        studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
        studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
        studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
        studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
        studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
        studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
        console.log(studentSC);
        currentpg = 1;
        contprevflag = 1;
        if (studentlanguage = "English") {
          studentlanguage = "UK" + " " + studentlanguage;
        }
        if (currentpg == totalPages) {
          contnxtflag = 1;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
        } else {
          contnxtflag = 0;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
        }

        db.close();
      });

    })
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/exitcontent', function (req, res) {
  if (req.session.studentsessiondata) {
    req.session.studentsessiondata = null;
    console.log("am destroyed");

  }
  return res.redirect('/');
});

router.post('/exitexerpg', function (req, res) {
  if (req.session.studentsessiondata) {
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      studentsessionuniqID = req.sessionID;
      studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
      temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
      teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
      studentlanguage = studentsessiondata.getStudentLANG(studentsessionuniqID);
      myquery = { "studentname": temp_stuname, "teachername_fk": teachername, "language_fk": studentlanguage };
      query = { "studentname": temp_stuname, "teachername_fk": teachername };

      dbo.collection("assignedlessons").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        console.log(result);
        var a = result.length;
        var b = 5;
        var x = parseInt(a / b);
        remainingcont = a % b
        if (remainingcont != 0) {
          totalPages = parseInt(a / b) + 1
          console.log(remainingcont);
          console.log(totalPages);
        }
        else {
          totalPages = parseInt(a / b)
          console.log(totalPages);
        }
        studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
        studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
        studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
        studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
        studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
        studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
        console.log(studentSC);
        currentpg = 1;
        contprevflag = 1;
        if (studentlanguage = "English") {
          studentlanguage = "UK" + " " + studentlanguage;
        }
        if (currentpg == totalPages) {
          contnxtflag = 1;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
        } else {
          contnxtflag = 0;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
        }

        db.close();
      });

    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/exitexefillups', function (req, res) {
  if (req.session.studentsessiondata) {
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      studentsessionuniqID = req.sessionID;
      studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
      temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
      teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
      studentlanguage = studentsessiondata.getStudentLANG(studentsessionuniqID);
      myquery = { "studentname": temp_stuname, "teachername_fk": teachername, "language_fk": studentlanguage };
      query = { "studentname": temp_stuname, "teachername_fk": teachername };

      dbo.collection("assignedlessons").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        console.log(result);
        var a = result.length;
        var b = 5;
        var x = parseInt(a / b);
        remainingcont = a % b
        if (remainingcont != 0) {
          totalPages = parseInt(a / b) + 1
          console.log(remainingcont);
          console.log(totalPages);
        }
        else {
          totalPages = parseInt(a / b)
          console.log(totalPages);
        }
        studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
        studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
        studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
        studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
        studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
        studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
        console.log(studentSC);
        currentpg = 1;
        contprevflag = 1;
        if (studentlanguage = "English") {
          studentlanguage = "UK" + " " + studentlanguage;
        }
        if (currentpg == totalPages) {
          contnxtflag = 1;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
        } else {
          contnxtflag = 0;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
        }

        db.close();
      });

    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/exitexertext', function (req, res) {
  if (req.session.studentsessiondata) {
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      studentsessionuniqID = req.sessionID;
      studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
      temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
      teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
      studentlanguage = studentsessiondata.getStudentLANG(studentsessionuniqID);
      myquery = { "studentname": temp_stuname, "teachername_fk": teachername, "language_fk": studentlanguage };
      query = { "studentname": temp_stuname, "teachername_fk": teachername };

      dbo.collection("assignedlessons").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        console.log(result);
        var a = result.length;
        var b = 5;
        var x = parseInt(a / b);
        remainingcont = a % b
        if (remainingcont != 0) {
          totalPages = parseInt(a / b) + 1
          console.log(remainingcont);
          console.log(totalPages);
        }
        else {
          totalPages = parseInt(a / b)
          console.log(totalPages);
        }
        studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
        studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
        studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
        studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
        studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
        studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
        console.log(studentSC);
        currentpg = 1;
        contprevflag = 1;
        if (studentlanguage = "English") {
          studentlanguage = "UK" + " " + studentlanguage;
        }
        if (currentpg == totalPages) {
          contnxtflag = 1;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
        } else {
          contnxtflag = 0;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
        }

        db.close();
      });

    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/exitexeroneimg', function (req, res) {
  if (req.session.studentsessiondata) {
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      studentsessionuniqID = req.sessionID;
      studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
      temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
      teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
      studentlanguage = studentsessiondata.getStudentLANG(studentsessionuniqID);
      myquery = { "studentname": temp_stuname, "teachername_fk": teachername, "language_fk": studentlanguage };
      query = { "studentname": temp_stuname, "teachername_fk": teachername };

      dbo.collection("assignedlessons").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        console.log(result);
        var a = result.length;
        var b = 5;
        var x = parseInt(a / b);
        remainingcont = a % b
        if (remainingcont != 0) {
          totalPages = parseInt(a / b) + 1
          console.log(remainingcont);
          console.log(totalPages);
        }
        else {
          totalPages = parseInt(a / b)
          console.log(totalPages);
        }
        studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
        studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
        studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
        studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
        studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
        studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
        console.log(studentSC);
        currentpg = 1;
        if (studentlanguage = "English") {
          studentlanguage = "UK" + " " + studentlanguage;
        }
        contprevflag = 1;
        if (currentpg == totalPages) {
          contnxtflag = 1;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
        } else {
          contnxtflag = 0;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
        }

        db.close();
      });

    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/exitexerimages', function (req, res) {
  if (req.session.studentsessiondata) {
    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      studentsessionuniqID = req.sessionID;
      studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
      temp_stuname = studentsessiondata.getStudentUN(studentsessionuniqID);
      teachername = studentsessiondata.getteacherUN(studentsessionuniqID);
      studentlanguage = studentsessiondata.getStudentLANG(studentsessionuniqID);
      myquery = { "studentname": temp_stuname, "teachername_fk": teachername, "language_fk": studentlanguage };
      query = { "studentname": temp_stuname, "teachername_fk": teachername };

      dbo.collection("assignedlessons").find(myquery).toArray(function (err, result) {
        if (err) throw err;
        console.log(result);
        var a = result.length;
        var b = 5;
        var x = parseInt(a / b);
        remainingcont = a % b
        if (remainingcont != 0) {
          totalPages = parseInt(a / b) + 1
          console.log(remainingcont);
          console.log(totalPages);
        }
        else {
          totalPages = parseInt(a / b)
          console.log(totalPages);
        }
        studentsessiondata = new Studentsessiondata(req.session.studentsessiondata);
        studentOM = studentsessiondata.getStudentOM(studentsessionuniqID);
        studentBG = studentsessiondata.getStudentBG(studentsessionuniqID);
        studentSC = studentsessiondata.getStudentSC(studentsessionuniqID);
        studentTC = studentsessiondata.getStudentTC(studentsessionuniqID);
        studentTS = studentsessiondata.getStudentTS(studentsessionuniqID);
        console.log(studentSC);
        currentpg = 1;
        if (studentlanguage = "English") {
          studentlanguage = "UK" + " " + studentlanguage;
        }
        contprevflag = 1;
        if (currentpg == totalPages) {
          contnxtflag = 1;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, remainingcont: remainingcont, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
        } else {
          contnxtflag = 0;
          res.render('students/lessoncontent', { data: result, studentlanguage: studentlanguage, currentpg: currentpg, totalPages: totalPages, contnxtflag: contnxtflag, contprevflag: contprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
        }

        db.close();
      });

    });
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});


router.post('/exitexercontent', function (req, res) {
  if (req.session.studentsessiondata) {
    req.session.studentsessiondata = null;
    console.log("am destroyed");

  }
  return res.redirect('/');
});


router.post('/noexercisetodisplay', function (req, res, next) {
  if (req.session.studentsessiondata) {
    req.session.studentsessiondata = null;
    console.log("am destroyed");

  }
  return res.redirect('/');
});

router.post('/nolessonstodisplay', function (req, res, next) {
  if (req.session.studentsessiondata) {
    req.session.studentsessiondata = null;
    console.log("am destroyed");

  }
  return res.redirect('/');
});


router.post('/back_exercisealert', function (req, res, next) {
  if (req.session.studentsessiondata) {
    req.session.studentsessiondata = null;
    console.log("am destroyed");

  }
  return res.redirect('/');
});

router.post('/languageselection_back', function (req, res, next) {
  if (req.session.studentsessiondata) {
    req.session.studentsessiondata = null;
    console.log("am destroyed");

  }
  return res.redirect('/');
});

router.post('/back_indexpage', function (req, res, next) {
  if (req.session.studentsessiondata) {
    req.session.studentsessiondata = null;
    console.log("am destroyed");

  }
  return res.redirect('/');
});
module.exports = router;
