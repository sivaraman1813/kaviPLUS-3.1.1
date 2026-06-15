var express = require('express');
var router = express.Router();
var MongoClient = require('mongodb').MongoClient;
var url = process.env.MONGODB_URI || "mongodb://localhost:27017/";
var mongo = require('mongodb');
var Quizzabledsessiondata = require('../models/quizzabledsessiondata');
var Quizzabled = require('../models/quizzabled')
var quizzabledsessiondata;
var quizzabledsessionuniqID;
var MongoClient = require('mongodb').MongoClient;
var exerpagnum;
var totalquesnum, exernextflag, exerprevflag, prevexerflag, totalcrtAns, totalwrngAns, TTSstats, stu_sellesson, student_regno, student_group, currentquesno;
var username, schoolname;
var convtime;
router.post('/starttestgroupA', function (req, res, next) {
  console.log("am here");
  if (req.session.quizzabledsessiondata) {
    req.session.quizzabledsessiondata = null;
    console.log("am destroyed");

  }

  const initialize_values = async _ => {
    exerpagnum = 0;
    quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata ? req.session.quizzabledsessiondata : {});
    quizzabledsessionuniqID = req.sessionID;
    quizzabledsessiondata.add(quizzabledsessionuniqID, "", "grkasthuri@gmail.com", "groupA", 0, 0, "Multiple Choice", 0, 0, 0, "#a5e6e2", "#ffff00", "#000000", "25px", "", 0, 0, "", 1, 0, 0);
    req.session.quizzabledsessiondata = quizzabledsessiondata;
    quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
    stu_selexercise = quizzabledsessiondata.getStudentEN(quizzabledsessionuniqID);
    stu_sellesson = quizzabledsessiondata.getStudentLN(quizzabledsessionuniqID);
    teachername = quizzabledsessiondata.getteacherUN(quizzabledsessionuniqID);
    studentOM = quizzabledsessiondata.getStudentOM(quizzabledsessionuniqID);
    studentBG = quizzabledsessiondata.getStudentBG(quizzabledsessionuniqID);
    studentSC = quizzabledsessiondata.getStudentSC(quizzabledsessionuniqID);
    studentTC = quizzabledsessiondata.getStudentTC(quizzabledsessionuniqID);
    studentTS = quizzabledsessiondata.getStudentTS(quizzabledsessionuniqID);
    TTSstats = quizzabledsessiondata.getIndicTTS(quizzabledsessionuniqID);
    console.log("am first");
    return ("done");
  };

  var callMyPromise_initialize = async () => {
    var result = await (initialize_values());
    return result;
  };
  callMyPromise_initialize().then(function (result) {
    async function display1stquestion() {
      let promise = new Promise((resolve, reject) => {
        MongoClient.connect(url, function (err, db) {
          console.log("am second 2 second");
          if (err) throw err;
          var dbo = db.db("KaviPLUS");

          var myquery = { "exercisename_fk": stu_selexercise, "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
          dbo.collection("exercisedetails").find(myquery).toArray(function (err, result) {
            totalquesnum = result.length;
            if (result.length > 0) {
              quizzabledsessionuniqID = req.sessionID;
              quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
              quizzabledsessiondata.setStudentEN(quizzabledsessionuniqID, stu_selexercise, exerpagnum, totalquesnum);
              teacheroption = result[exerpagnum].answeroption;
              var result_teacheroption = teacheroption.toString().replace(/-/g, "");
              quizzabledsessiondata.setCorrectANS(quizzabledsessionuniqID, result_teacheroption);
              req.session.quizzabledsessiondata = quizzabledsessiondata;

              if (totalquesnum - 1 == exerpagnum) {
                exernextflag = 1;
              }
              exerprevflag = 1;
              exercisetype = result[exerpagnum].exercisetype;
              currentquesno = exerpagnum + 1;
              if (exercisetype == 0) {
                res.render('groupA/studentexercisepageTTS', { data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else if (exercisetype == 1) {
                teachsplit = teachername.split("@");
                tteachsplit = teachername.split("@");
                tempexername = stu_selexercise.replace(/\s/g, '_');
                f1 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + ".wav";
                f2 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt1" + ".wav";
                f3 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt2" + ".wav";
                f4 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt3" + ".wav";
                f5 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt4" + ".wav";
                res.render('groupA/studentfillupspageTTS', { data: result[exerpagnum], currentquesno: currentquesno, exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
              }
              resolve('done');
            }
          });

        });

      });

      let result = await promise; // wait until the promise resolves (*)
    }
    display1stquestion();
  });
});


router.post('/nextexefillups', function (req, res) {
  if (req.session.quizzabledsessiondata) {

    function myPromise_exerfillups() {
      return new Promise((resolve, reject) => {
        quizzabledsessionuniqID = req.sessionID;
        quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
        stu_sellesson = quizzabledsessiondata.getStudentLN(quizzabledsessionuniqID);
        stu_selexercise = quizzabledsessiondata.getStudentEN(quizzabledsessionuniqID);
        totalquesnum = quizzabledsessiondata.getStudentexertotalQN(quizzabledsessionuniqID);
        temp_stuname = quizzabledsessiondata.getStudentUN(quizzabledsessionuniqID);
        exerpagnum = quizzabledsessiondata.getStudentQN(quizzabledsessionuniqID);
        teachername = quizzabledsessiondata.getteacherUN(quizzabledsessionuniqID);
        studentOM = quizzabledsessiondata.getStudentOM(quizzabledsessionuniqID);
        studentBG = quizzabledsessiondata.getStudentBG(quizzabledsessionuniqID);
        studentSC = quizzabledsessiondata.getStudentSC(quizzabledsessionuniqID);
        studentTC = quizzabledsessiondata.getStudentTC(quizzabledsessionuniqID);
        studentTS = quizzabledsessiondata.getStudentTS(quizzabledsessionuniqID);
        tmpattemptcnt = quizzabledsessiondata.getStudentATMPT(quizzabledsessionuniqID);
        teacheroption = quizzabledsessiondata.getCorrectANS(quizzabledsessionuniqID);
        TTSstats = quizzabledsessiondata.getIndicTTS(quizzabledsessionuniqID);
        exerpagnum = exerpagnum + 1;
        quizzabledsessiondata.setStudentQN(quizzabledsessionuniqID, exerpagnum);
        req.session.quizzabledsessiondata = quizzabledsessiondata;

        studentoption = req.body.selectedanswer;
        if (teacheroption == studentoption) {
          answerflag = 1;
          quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
          totalcrtAns = quizzabledsessiondata.getStudentcrtAns(quizzabledsessionuniqID);
          totalcrtAns = totalcrtAns + 1;
          //resultarr[exerpagnum - 1] = true;
          quizzabledsessiondata.setStudentcrtAns(quizzabledsessionuniqID, totalcrtAns);
          //        resultarr = quizzabledsessiondata.getStudentcrtAns(quizzabledsessionuniqID);
          req.session.quizzabledsessiondata = quizzabledsessiondata;
          resolve("added");
        } else {
          answerflag = 0;
          quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
          totalwrngAns = quizzabledsessiondata.getStudentwrngAns(quizzabledsessionuniqID);
          //resultarr[exerpagnum - 1] = false;
          totalwrngAns = totalwrngAns + 1;
          quizzabledsessiondata.setStudentwngAns(quizzabledsessionuniqID, totalwrngAns);
          //          resultarr = quizzabledsessiondata.getStudentcrtAns(quizzabledsessionuniqID);
          req.session.quizzabledsessiondata = quizzabledsessiondata;
          resolve('added');
        }
      });
    };
    var callMyPromise_exerfillups = async () => {
      var result = await (myPromise_exerfillups());
      return result;
    };

    callMyPromise_exerfillups().then(function (result) {
      async function loadquestions() {
        let promise = new Promise((resolve, reject) => {
          if (exerpagnum < totalquesnum) {
            MongoClient.connect(url, function (err, db) {
              if (err) throw err;
              var dbo = db.db("KaviPLUS");
              myquery = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, teachername_fk: teachername };
              dbo.collection("exercisedetails").find(myquery).toArray(function (err, result) {
                if (err) throw err;
                teacheroption = result[exerpagnum].answeroption;
                var result_teacheroption = teacheroption.toString().replace(/-/g, "");
                quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
                quizzabledsessiondata.setCorrectANS(quizzabledsessionuniqID, result_teacheroption);
                req.session.quizzabledsessiondata = quizzabledsessiondata;
                exercisetype = result[exerpagnum].exercisetype;
                currentquesno = exerpagnum + 1;
                if (exercisetype == 0) {
                  teachsplit = teachername.split("@");
                  tempexername = stu_selexercise.replace(/\s/g, '_');
                  f1 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + ".wav";
                  f2 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt1" + ".wav";
                  f3 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt2" + ".wav";
                  f4 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt3" + ".wav";
                  f5 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt4" + ".wav";
                  console.log(f1);
                  res.render('groupA/studentexercisepageTTS', { data: result[exerpagnum], currentquesno: currentquesno, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
                  resolve('done');
                } else if (exercisetype == 1) {
                  teachsplit = teachername.split("@");
                  tempexername = stu_selexercise.replace(/\s/g, '_');
                  f1 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + ".wav";
                  f2 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt1" + ".wav";
                  f3 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt2" + ".wav";
                  f4 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt3" + ".wav";
                  f5 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt4" + ".wav";
                  res.render('groupA/studentfillupspageTTS', { data: result[exerpagnum], currentquesno: currentquesno, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
                  resolve('done');
                }
              });
            });
          } else {
            answercountflag = 0;
            const forLoop_fillups = async _ => {
              quizzabledsessionuniqID = req.sessionID;
              quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
              totalquestions = quizzabledsessiondata.getStudentexertotalQN(quizzabledsessionuniqID);
              totalrightans = quizzabledsessiondata.getStudentcrtAns(quizzabledsessionuniqID);
              //totalrightans = finalresultarr.filter(value => value === true).length;
              totalwrongans = quizzabledsessiondata.getStudentwrngAns(quizzabledsessionuniqID);
              //totalwrongans = totalquestions - totalrightans;
              stu_sellesson = quizzabledsessiondata.getStudentLN(quizzabledsessionuniqID);
              stu_selexercise = quizzabledsessiondata.getStudentEN(quizzabledsessionuniqID);
              studentBG = quizzabledsessiondata.getStudentBG(quizzabledsessionuniqID);
              studentSC = quizzabledsessiondata.getStudentSC(quizzabledsessionuniqID);
              studentTC = quizzabledsessiondata.getStudentTC(quizzabledsessionuniqID);
              studentTS = quizzabledsessiondata.getStudentTS(quizzabledsessionuniqID);
              studentOM = quizzabledsessiondata.getStudentOM(quizzabledsessionuniqID);
              return ("done");
            };
            var callMyPromise_fillups = async () => {
              var result = await (forLoop_fillups());
              return result;
            };

            callMyPromise_fillups().then(function (result) {
              var testcompletion = "You have successfully completed the Test !";
              res.render('groupA/studentresultpage', { testcompletion: testcompletion, studentname: temp_stuname, lessonname: stu_sellesson, exercisename: stu_selexercise, totalquestions: totalquestions, totalrightans: totalrightans, totalwrongans: totalwrongans, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
              resolve('done');
            });
          }
          // });
        });
      }
      loadquestions();
    });

  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }

});

router.post('/prevexefillups', function (req, res) {
  if (req.session.quizzabledsessiondata) {

    const retrieveprevsessiondata = async _ => {
      console.log("am called first");
      prevexerflag = 1;
      exernextflag = 0;
      quizzabledsessionuniqID = req.sessionID;
      quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
      stu_sellesson = quizzabledsessiondata.getStudentLN(quizzabledsessionuniqID);
      stu_selexercise = quizzabledsessiondata.getStudentEN(quizzabledsessionuniqID);
      totalquesnum = quizzabledsessiondata.getStudentexertotalQN(quizzabledsessionuniqID);
      exerpagnum = quizzabledsessiondata.getStudentQN(quizzabledsessionuniqID);
      temp_stuname = quizzabledsessiondata.getStudentUN(quizzabledsessionuniqID);
      teachername = quizzabledsessiondata.getteacherUN(quizzabledsessionuniqID);
      studentOM = quizzabledsessiondata.getStudentOM(quizzabledsessionuniqID);
      studentBG = quizzabledsessiondata.getStudentBG(quizzabledsessionuniqID);
      studentSC = quizzabledsessiondata.getStudentSC(quizzabledsessionuniqID);
      studentTC = quizzabledsessiondata.getStudentTC(quizzabledsessionuniqID);
      studentTS = quizzabledsessiondata.getStudentTS(quizzabledsessionuniqID);
      tmpattemptcnt = quizzabledsessiondata.getStudentATMPT(quizzabledsessionuniqID);
      TTSstats = quizzabledsessiondata.getIndicTTS(quizzabledsessionuniqID);
      exerpagnum = exerpagnum - 1;
      quizzabledsessiondata.setStudentQN(quizzabledsessionuniqID, exerpagnum);
      req.session.quizzabledsessiondata = quizzabledsessiondata;
      if (exerpagnum == 0) {
        exerprevflag = 1;
        console.log("am called second");
        return ('done');
      } else {
        exerprevflag = 0;
      }
    };
    var callMyPromise_prevfillups = async () => {
      var result = await (retrieveprevsessiondata());
      console.log("am called third");
      //   return result;
    };

    callMyPromise_prevfillups().then(function (result) {
      async function loadprevquestionpage() {
        let promise = new Promise((resolve, reject) => {
          MongoClient.connect(url, function (err, db) {
            if (err) throw err;
            var dbo = db.db("KaviPLUS");
            myquery = { "exercisename_fk": stu_selexercise, "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
            dbo.collection("exercisedetails").find(myquery).toArray(function (err, result) {
              if (err) throw err;
              if (result.length > 0) {
                teacheroption = result[exerpagnum].answeroption;
                var result_teacheroption = teacheroption.toString().replace(/-/g, "");
                quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
                quizzabledsessiondata.setCorrectANS(quizzabledsessionuniqID, result_teacheroption);
                req.session.quizzabledsessiondata = quizzabledsessiondata;
                exercisetype = result[exerpagnum].exercisetype;
                currentquesno = exerpagnum + 1;
                if (exercisetype == 0) {
                  teachsplit = teachername.split("@");
                  tempexername = stu_selexercise.replace(/\s/g, '_');
                  f1 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + ".wav";
                  f2 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt1" + ".wav";
                  f3 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt2" + ".wav";
                  f4 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt3" + ".wav";
                  f5 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt4" + ".wav";
                  res.render('groupA/studentexercisepageTTS', { data: result[exerpagnum], currentquesno: currentquesno, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
                } else if (exercisetype == 1) {
                  teachsplit = teachername.split("@");
                  tempexername = stu_selexercise.replace(/\s/g, '_');
                  f1 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + ".wav";
                  f2 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt1" + ".wav";
                  f3 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt2" + ".wav";
                  f4 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt3" + ".wav";
                  f5 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt4" + ".wav";
                  res.render('groupA/studentfillupspageTTS', { data: result[exerpagnum], currentquesno: currentquesno, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
                  console.log("am called fifth");
                  resolve('done');
                }
              }
              db.close();
            });
          });
        });
      }
      loadprevquestionpage();
    });


  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});


router.post('/studentexitgroupA', function (req, res) {
  if (req.session.quizzabledsessiondata) {
    req.session.quizzabledsessiondata = null;
    console.log("am destroyed");

  }
  console.log("am inside quizzabled");
  return res.redirect('/groupA');
});



router.post('/exitprelims', function (req, res) {
  if (req.session.quizzabledsessiondata) {
    req.session.quizzabledsessiondata = null;
    console.log("am destroyed");

  }
  console.log("am inside quizzabled");
  return res.redirect('/prelims');
});


router.post('/prelims', function (req, res, next) {
  console.log("am here");
  if (req.session.quizzabledsessiondata) {
    req.session.quizzabledsessiondata = null;
    console.log("am destroyed");

  }
  MongoClient.connect(url, function (err, db) {
    if (err) throw err;

    var dbo = db.db("KaviPLUS");
    function myPromise_login() {
      return new Promise((resolve, reject) => {
        console.log("am called first");
        student_regno = req.body.studentregno;
        console.log(student_regno);
        var query = { "username": student_regno };
        dbo.collection("users").find(query).toArray(function (err, result) {
          if (result.length > 0) {
            student_group = result[0].classname;
            schoolname = result[0].school;
            username = result[0].name;
            console.log(student_group);
            quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata ? req.session.quizzabledsessiondata : {});
            quizzabledsessionuniqID = req.sessionID;
            quizzabledsessiondata.add(quizzabledsessionuniqID, student_regno, "quizzabled@gmail.com", student_group, 0, 0, "Multiple Choice", 0, 0, 0, "#a5e6e2", "#ffff00", "#000000", "25px", "", 0, 0, "", 1, 0, 0, username, schoolname);
            req.session.quizzabledsessiondata = quizzabledsessiondata;
            console.log("am ended first");
            resolve('done');
          } else {
            req.flash('error', 'Enter Valid Registration Number');
            return res.redirect('/prelims');
            //reject();
          }
        });
      });
    };

    var callMyPromise_login = async () => {
      var result = await (myPromise_login())
      return result;
    };

    callMyPromise_login().then(function (result) {
      async function display1stquestionprelims() {
        let promise = new Promise((resolve, reject) => {
          exerpagnum = 0;
          quizzabledsessionuniqID = req.sessionID;
          quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
          stu_selexercise = quizzabledsessiondata.getStudentEN(quizzabledsessionuniqID);
          stu_sellesson = quizzabledsessiondata.getStudentLN(quizzabledsessionuniqID);
          teachername = quizzabledsessiondata.getteacherUN(quizzabledsessionuniqID);
          studentOM = quizzabledsessiondata.getStudentOM(quizzabledsessionuniqID);
          studentBG = quizzabledsessiondata.getStudentBG(quizzabledsessionuniqID);
          studentSC = quizzabledsessiondata.getStudentSC(quizzabledsessionuniqID);
          studentTC = quizzabledsessiondata.getStudentTC(quizzabledsessionuniqID);
          studentTS = quizzabledsessiondata.getStudentTS(quizzabledsessionuniqID);
          TTSstats = quizzabledsessiondata.getIndicTTS(quizzabledsessionuniqID);
          var myquery = { "exercisename_fk": stu_selexercise, "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
          dbo.collection("exercisedetails").find(myquery).toArray(function (err, result) {
            totalquesnum = result.length;
            if (result.length > 0) {
              quizzabledsessionuniqID = req.sessionID;
              quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
              quizzabledsessiondata.setStudentEN(quizzabledsessionuniqID, stu_selexercise, exerpagnum, totalquesnum);
              teacheroption = result[exerpagnum].answeroption;
              var result_teacheroption = teacheroption.toString().replace(/-/g, "");
              quizzabledsessiondata.setCorrectANS(quizzabledsessionuniqID, result_teacheroption);
              req.session.quizzabledsessiondata = quizzabledsessiondata;

              if (totalquesnum - 1 == exerpagnum) {
                exernextflag = 1;
              }
              exerprevflag = 1;
              exercisetype = result[exerpagnum].exercisetype;
              console.log(result[exerpagnum]);
              currentquesno = exerpagnum + 1;
              if (exercisetype == 0) {
                teachsplit = teachername.split("@");
                tempexername = stu_selexercise.replace(/\s/g, '_');
                f1 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + ".wav";
                f2 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt1" + ".wav";
                f3 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt2" + ".wav";
                f4 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt3" + ".wav";
                f5 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt4" + ".wav";
                res.render('groupA/studentexercisepageprelims', { data: result[exerpagnum], currentquesno: currentquesno, exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
                resolve('done');
              } else if (exercisetype == 1) {
                teachsplit = teachername.split("@");
                tempexername = stu_selexercise.replace(/\s/g, '_');
                f1 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + ".wav";
                f2 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt1" + ".wav";
                f3 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt2" + ".wav";
                f4 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt3" + ".wav";
                f5 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt4" + ".wav";
                res.render('groupA/studentfillupspageTTSprelims', { data: result[exerpagnum], currentquesno: currentquesno, exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
                resolve('done');
              }


            }
          });
        });
      }
      display1stquestionprelims();
    });




  });

});

router.post('/nextexefillupsprelims', function (req, res) {
  if (req.session.quizzabledsessiondata) {

    function myPromise_exerfillupsprelims() {
      return new Promise((resolve, reject) => {
        quizzabledsessionuniqID = req.sessionID;
        quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
        stu_sellesson = quizzabledsessiondata.getStudentLN(quizzabledsessionuniqID);
        stu_selexercise = quizzabledsessiondata.getStudentEN(quizzabledsessionuniqID);
        totalquesnum = quizzabledsessiondata.getStudentexertotalQN(quizzabledsessionuniqID);
        temp_stuname = quizzabledsessiondata.getStudentUN(quizzabledsessionuniqID);
        exerpagnum = quizzabledsessiondata.getStudentQN(quizzabledsessionuniqID);
        teachername = quizzabledsessiondata.getteacherUN(quizzabledsessionuniqID);
        studentOM = quizzabledsessiondata.getStudentOM(quizzabledsessionuniqID);
        studentBG = quizzabledsessiondata.getStudentBG(quizzabledsessionuniqID);
        studentSC = quizzabledsessiondata.getStudentSC(quizzabledsessionuniqID);
        studentTC = quizzabledsessiondata.getStudentTC(quizzabledsessionuniqID);
        studentTS = quizzabledsessiondata.getStudentTS(quizzabledsessionuniqID);
        tmpattemptcnt = quizzabledsessiondata.getStudentATMPT(quizzabledsessionuniqID);
        teacheroption = quizzabledsessiondata.getCorrectANS(quizzabledsessionuniqID);
        TTSstats = quizzabledsessiondata.getIndicTTS(quizzabledsessionuniqID);
        exerpagnum = exerpagnum + 1;
        quizzabledsessiondata.setStudentQN(quizzabledsessionuniqID, exerpagnum);
        req.session.quizzabledsessiondata = quizzabledsessiondata;

        studentoption = req.body.selectedanswer;
        if (teacheroption == studentoption) {
          answerflag = 1;
          quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
          totalcrtAns = quizzabledsessiondata.getStudentcrtAns(quizzabledsessionuniqID);
          totalcrtAns = totalcrtAns + 1;
          //resultarr[exerpagnum - 1] = true;
          quizzabledsessiondata.setStudentcrtAns(quizzabledsessionuniqID, totalcrtAns);
          //        resultarr = quizzabledsessiondata.getStudentcrtAns(quizzabledsessionuniqID);
          req.session.quizzabledsessiondata = quizzabledsessiondata;
          resolve("added");
        } else {
          answerflag = 0;
          quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
          totalwrngAns = quizzabledsessiondata.getStudentwrngAns(quizzabledsessionuniqID);
          //resultarr[exerpagnum - 1] = false;
          totalwrngAns = totalwrngAns + 1;
          quizzabledsessiondata.setStudentwngAns(quizzabledsessionuniqID, totalwrngAns);
          //          resultarr = quizzabledsessiondata.getStudentcrtAns(quizzabledsessionuniqID);
          req.session.quizzabledsessiondata = quizzabledsessiondata;
          resolve('added');
        }
      });
    };
    var callMyPromise_exerfillupsprelims = async () => {
      var result = await (myPromise_exerfillupsprelims());
      return result;
    };

    callMyPromise_exerfillupsprelims().then(function (result) {
      async function loadquestionsprelims() {
        let promise = new Promise((resolve, reject) => {
          if (exerpagnum < totalquesnum) {
            MongoClient.connect(url, function (err, db) {
              if (err) throw err;
              var dbo = db.db("KaviPLUS");
              myquery = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, teachername_fk: teachername };
              dbo.collection("exercisedetails").find(myquery).toArray(function (err, result) {
                if (err) throw err;
                teacheroption = result[exerpagnum].answeroption;
                var result_teacheroption = teacheroption.toString().replace(/-/g, "");
                quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
                quizzabledsessiondata.setCorrectANS(quizzabledsessionuniqID, result_teacheroption);
                req.session.quizzabledsessiondata = quizzabledsessiondata;
                exercisetype = result[exerpagnum].exercisetype;
                currentquesno = exerpagnum + 1;
                if (exercisetype == 0) {
                  teachsplit = teachername.split("@");
                  tempexername = stu_selexercise.replace(/\s/g, '_');
                  f1 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + ".wav";
                  f2 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt1" + ".wav";
                  f3 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt2" + ".wav";
                  f4 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt3" + ".wav";
                  f5 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt4" + ".wav";
                  console.log(f1);
                  res.render('groupA/studentexercisepageTTSprelims', { data: result[exerpagnum], currentquesno: currentquesno, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
                  resolve('done');
                } else if (exercisetype == 1) {
                  teachsplit = teachername.split("@");
                  tempexername = stu_selexercise.replace(/\s/g, '_');
                  f1 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + ".wav";
                  f2 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt1" + ".wav";
                  f3 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt2" + ".wav";
                  f4 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt3" + ".wav";
                  f5 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt4" + ".wav";
                  res.render('groupA/studentfillupspageTTSprelims', { data: result[exerpagnum], currentquesno: currentquesno, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
                  resolve('done');
                }
              });
            });
          } else {
            answercountflag = 0;
            const forLoop_fillupsprelims = async _ => {
              quizzabledsessionuniqID = req.sessionID;
              quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
              totalquestions = quizzabledsessiondata.getStudentexertotalQN(quizzabledsessionuniqID);
              totalrightans = quizzabledsessiondata.getStudentcrtAns(quizzabledsessionuniqID);
              //totalrightans = finalresultarr.filter(value => value === true).length;
              totalwrongans = quizzabledsessiondata.getStudentwrngAns(quizzabledsessionuniqID);
              //totalwrongans = totalquestions - totalrightans;
              stu_sellesson = quizzabledsessiondata.getStudentLN(quizzabledsessionuniqID);
              stu_selexercise = quizzabledsessiondata.getStudentEN(quizzabledsessionuniqID);
              studentBG = quizzabledsessiondata.getStudentBG(quizzabledsessionuniqID);
              studentSC = quizzabledsessiondata.getStudentSC(quizzabledsessionuniqID);
              studentTC = quizzabledsessiondata.getStudentTC(quizzabledsessionuniqID);
              studentTS = quizzabledsessiondata.getStudentTS(quizzabledsessionuniqID);
              studentOM = quizzabledsessiondata.getStudentOM(quizzabledsessionuniqID);
              temp_stuname = quizzabledsessiondata.getStudentUN(quizzabledsessionuniqID);
              username = quizzabledsessiondata.getStudentname(quizzabledsessionuniqID);
              schoolname = quizzabledsessiondata.getSchoolname(quizzabledsessionuniqID);
              timer = req.body.timer;
              console.log(timer);

              var newQuizzabled = new Quizzabled({
                studentregno: temp_stuname,
                name: username,
                group: stu_sellesson,
                schoolname: schoolname,
                totalQuestions: totalquestions,
                correctAns: totalrightans,
                wrongAns: totalwrongans,
                testcompletionstatus: "Completed",
                teachername_fk: teachername,
                time: timer
              });

              Quizzabled.createQuizzabled(newQuizzabled, function (err, quizzabled) {
                err
                  ? reject(err)
                  : resolve("added");
                console.log(quizzabled);

              });
              return ("done");
            };
            var callMyPromise_fillupsprelims = async () => {
              var result = await (forLoop_fillupsprelims());
              return result;
            };

            callMyPromise_fillupsprelims().then(function (result) {
              var testcompletion = "You have successfully completed the Test !";
              res.render('groupA/studentresultpageprelims', { testcompletion: testcompletion, studentname: temp_stuname, lessonname: stu_sellesson, exercisename: stu_selexercise, totalquestions: totalquestions, totalrightans: totalrightans, totalwrongans: totalwrongans, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
              //  resolve('done');
            });
          }
          // });
        });
      }
      loadquestionsprelims();
    });

  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }


});

router.post('/exitexeprelims', function (req, res) {
  answercountflag = 0;
  const exittest = async _ => {
    return new Promise((resolve, reject) => {
      quizzabledsessionuniqID = req.sessionID;
      quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
      totalrightans = quizzabledsessiondata.getStudentcrtAns(quizzabledsessionuniqID);
      totalwrongans = quizzabledsessiondata.getStudentwrngAns(quizzabledsessionuniqID);
      totalquestions = quizzabledsessiondata.getStudentexertotalQN(quizzabledsessionuniqID);
      stu_sellesson = quizzabledsessiondata.getStudentLN(quizzabledsessionuniqID);
      stu_selexercise = quizzabledsessiondata.getStudentEN(quizzabledsessionuniqID);
      studentBG = quizzabledsessiondata.getStudentBG(quizzabledsessionuniqID);
      studentSC = quizzabledsessiondata.getStudentSC(quizzabledsessionuniqID);
      studentTC = quizzabledsessiondata.getStudentTC(quizzabledsessionuniqID);
      studentTS = quizzabledsessiondata.getStudentTS(quizzabledsessionuniqID);
      studentOM = quizzabledsessiondata.getStudentOM(quizzabledsessionuniqID);
      temp_stuname = quizzabledsessiondata.getStudentUN(quizzabledsessionuniqID);
      username = quizzabledsessiondata.getStudentname(quizzabledsessionuniqID);
      schoolname = quizzabledsessiondata.getSchoolname(quizzabledsessionuniqID);
      timer = req.body.timer;
      var newQuizzabled = new Quizzabled({
        studentregno: temp_stuname,
        name: username,
        group: stu_sellesson,
        schoolname: schoolname,
        totalQuestions: totalquestions,
        correctAns: totalrightans,
        wrongAns: totalwrongans,
        testcompletionstatus: "Not Completed",
        teachername_fk: teachername,
        time: timer
      });

      Quizzabled.createQuizzabled(newQuizzabled, function (err, quizzabled) {
        err
          ? reject(err)
          : resolve("added");
        console.log(quizzabled);

      });
    });
    // return ("done");
  };
  var callMyPromise_exit = async () => {
    var result = await (exittest());
    return result;
  };

  callMyPromise_exit().then(function (result) {
    var testcompletion = "Time is UP";
    res.render('groupA/studentresultpageprelims', { testcompletion: testcompletion, studentname: temp_stuname, lessonname: stu_sellesson, exercisename: stu_selexercise, totalquestions: totalquestions, totalrightans: totalrightans, totalwrongans: totalwrongans, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
  });
});

router.post('/prevexefillupsprelims', function (req, res) {
  if (req.session.quizzabledsessiondata) {
    const retrieveprevsessiondataprelims = async _ => {

      prevexerflag = 1;
      exernextflag = 0;
      quizzabledsessionuniqID = req.sessionID;
      quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
      stu_sellesson = quizzabledsessiondata.getStudentLN(quizzabledsessionuniqID);
      stu_selexercise = quizzabledsessiondata.getStudentEN(quizzabledsessionuniqID);
      totalquesnum = quizzabledsessiondata.getStudentexertotalQN(quizzabledsessionuniqID);
      exerpagnum = quizzabledsessiondata.getStudentQN(quizzabledsessionuniqID);
      temp_stuname = quizzabledsessiondata.getStudentUN(quizzabledsessionuniqID);
      teachername = quizzabledsessiondata.getteacherUN(quizzabledsessionuniqID);
      studentOM = quizzabledsessiondata.getStudentOM(quizzabledsessionuniqID);
      studentBG = quizzabledsessiondata.getStudentBG(quizzabledsessionuniqID);
      studentSC = quizzabledsessiondata.getStudentSC(quizzabledsessionuniqID);
      studentTC = quizzabledsessiondata.getStudentTC(quizzabledsessionuniqID);
      studentTS = quizzabledsessiondata.getStudentTS(quizzabledsessionuniqID);
      tmpattemptcnt = quizzabledsessiondata.getStudentATMPT(quizzabledsessionuniqID);
      TTSstats = quizzabledsessiondata.getIndicTTS(quizzabledsessionuniqID);
      exerpagnum = exerpagnum - 1;
      quizzabledsessiondata.setStudentQN(quizzabledsessionuniqID, exerpagnum);
      req.session.quizzabledsessiondata = quizzabledsessiondata;
      if (exerpagnum == 0) {
        exerprevflag = 1;
        return ('done');
      } else {
        exerprevflag = 0;
      }
    }
    var callMyPromise_prevfillupsprelims = async () => {
      var result = await (retrieveprevsessiondataprelims());
      console.log("am called third");
      //   return result;
    };
    callMyPromise_prevfillupsprelims().then(function (result) {
      async function loadprevquestionpageprelims() {
        let promise = new Promise((resolve, reject) => {
          MongoClient.connect(url, function (err, db) {
            if (err) throw err;
            var dbo = db.db("KaviPLUS");
            // console.log(query);
            myquery = { "exercisename_fk": stu_selexercise, "lessonname_fk": stu_sellesson, "teachername_fk": teachername };
            dbo.collection("exercisedetails").find(myquery).toArray(function (err, result) {
              if (err) throw err;
              if (result.length > 0) {
                teacheroption = result[exerpagnum].answeroption;
                var result_teacheroption = teacheroption.toString().replace(/-/g, "");
                quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
                quizzabledsessiondata.setCorrectANS(quizzabledsessionuniqID, result_teacheroption);
                req.session.quizzabledsessiondata = quizzabledsessiondata;
                exercisetype = result[exerpagnum].exercisetype;
                if (exercisetype == 0) {
                  res.render('groupA/studentexercisepage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
                } else if (exercisetype == 1) {
                  teachsplit = teachername.split("@");
                  tempexername = stu_selexercise.replace(/\s/g, '_');
                  f1 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + ".wav";
                  f2 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt1" + ".wav";
                  f3 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt2" + ".wav";
                  f4 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt3" + ".wav";
                  f5 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt4" + ".wav";
                  res.render('groupA/studentfillupspageTTSprelims', { data: result[exerpagnum], exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
                  resolve('done');
                }
              }
              db.close();
            });
          });
        });

      }
      loadprevquestionpageprelims();
    })



  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/exitexefillups', function (req, res) {
  answercountflag = 0;
  const exittest = async _ => {
    return new Promise((resolve, reject) => {
      quizzabledsessionuniqID = req.sessionID;
      quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
      totalrightans = quizzabledsessiondata.getStudentcrtAns(quizzabledsessionuniqID);
      totalwrongans = quizzabledsessiondata.getStudentwrngAns(quizzabledsessionuniqID);
      totalquestions = quizzabledsessiondata.getStudentexertotalQN(quizzabledsessionuniqID);
      stu_sellesson = quizzabledsessiondata.getStudentLN(quizzabledsessionuniqID);
      stu_selexercise = quizzabledsessiondata.getStudentEN(quizzabledsessionuniqID);
      studentBG = quizzabledsessiondata.getStudentBG(quizzabledsessionuniqID);
      studentSC = quizzabledsessiondata.getStudentSC(quizzabledsessionuniqID);
      studentTC = quizzabledsessiondata.getStudentTC(quizzabledsessionuniqID);
      studentTS = quizzabledsessiondata.getStudentTS(quizzabledsessionuniqID);
      studentOM = quizzabledsessiondata.getStudentOM(quizzabledsessionuniqID);
      resolve('done');
    });
    // return ("done");
  };
  var callMyPromise_exit = async () => {
    var result = await (exittest());
    return result;
  };

  callMyPromise_exit().then(function (result) {
    var testcompletion = "Time is UP";
    res.render('groupA/studentresultpage', { testcompletion: testcompletion, studentname: temp_stuname, lessonname: stu_sellesson, exercisename: stu_selexercise, totalquestions: totalquestions, totalrightans: totalrightans, totalwrongans: totalwrongans, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
  });
});




module.exports = router;
