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
var resultarr = [];
var finalresultarr = [];
router.post('/starttestgroupD', function (req, res, next) {
  console.log("am here");
  if (req.session.quizzabledsessiondata) {
    req.session.quizzabledsessiondata = null;
    console.log("am destroyed");

  }

  const initialize_values = async _ => {
    exerpagnum = 0;
    quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata ? req.session.quizzabledsessiondata : {});
    quizzabledsessionuniqID = req.sessionID;
    quizzabledsessiondata.add(quizzabledsessionuniqID, "", "grkasthuri@gmail.com", "groupC", 0, 0, "Multiple Choice", 0, 0, 1, "#a5e6e2", "#ffff00", "#000000", "25px", "", 0, 0, "", 1, "", 0);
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
                res.render('groupD/studentexercisepageTTSgroupD', { data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
              } else if (exercisetype == 1) {
                teachsplit = teachername.split("@");
                tteachsplit = teachername.split("@");
                tempexername = stu_selexercise.replace(/\s/g, '_');
                f1 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + ".wav";
                f2 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt1" + ".wav";
                f3 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt2" + ".wav";
                f4 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt3" + ".wav";
                f5 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt4" + ".wav";
                res.render('groupD/studentfillupspageTTSgroupD', { data: result[exerpagnum], currentquesno: currentquesno, exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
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


router.post('/nextexefillupsgroupD', function (req, res) {
  if (req.session.quizzabledsessiondata) {
    async function retrievevaluesfromsession() {
      let promise = new Promise((resolve, reject) => {
        console.log("zeroth");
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
          resolve('done');
        } else {
          answerflag = 0;
          resolve('done');
        }
      });
    }
    retrievevaluesfromsession()
    if (prevexerflag == 1) {
      async function loadprevquestion() {
        let promise = new Promise((resolve, reject) => {
          prevexerflag = 0;
          if (answerflag == 1) {
            quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
            resultarr[exerpagnum - 1] = true;
            quizzabledsessiondata.setStudentcrtAns(quizzabledsessionuniqID, resultarr);
            resultarr = quizzabledsessiondata.getStudentcrtAns(quizzabledsessionuniqID);
            req.session.quizzabledsessiondata = quizzabledsessiondata;
          } else {
            quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
            resultarr[exerpagnum - 1] = false;
            quizzabledsessiondata.setStudentcrtAns(quizzabledsessionuniqID, resultarr);
            resultarr = quizzabledsessiondata.getStudentcrtAns(quizzabledsessionuniqID);
            req.session.quizzabledsessiondata = quizzabledsessiondata;
          }
          MongoClient.connect(url, function (err, db) {
            if (err) throw err;
            var dbo = db.db("KaviPLUS");
            teachsplit = teachername.split("@");
            var newquery = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, teachername_fk: teachername };
            dbo.collection("exercisedetails").find(newquery).toArray(function (err, result) {
              if (err) throw err;
              teacheroption = result[exerpagnum].answeroption;
              exercisetype = result[exerpagnum].exercisetype;
              var result_teacheroption = teacheroption.toString().replace(/-/g, "");
              quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
              quizzabledsessiondata.setCorrectANS(quizzabledsessionuniqID, result_teacheroption);
              req.session.quizzabledsessiondata = quizzabledsessiondata;
              exercisetype = result[exerpagnum].exercisetype;
              currentquesno = exerpagnum + 1;
              if (exercisetype == 0) {
                tempexername = stu_selexercise.replace(/\s/g, '_');
                f1 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + ".wav";
                f2 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt1" + ".wav";
                f3 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt2" + ".wav";
                f4 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt3" + ".wav";
                f5 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt4" + ".wav";
                res.render('groupD/studentexercisepageTTSgroupD', { data: result[exerpagnum], currentquesno: currentquesno, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
                resolve('done');
              } else if (exercisetype == 1) {
                tempexername = stu_selexercise.replace(/\s/g, '_');
                f1 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + ".wav";
                f2 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt1" + ".wav";
                f3 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt2" + ".wav";
                f4 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt3" + ".wav";
                f5 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt4" + ".wav";
                res.render('groupD/studentfillupspageTTSgroupD', { data: result[exerpagnum], currentquesno: currentquesno, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
                resolve('done');
              }
            });
          });
        });
      }
      loadprevquestion();
    } else {
      function myPromise_exerfillups() {
        return new Promise((resolve, reject) => {
          if (answerflag == 1) {
            quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
            resultarr[exerpagnum - 1] = true;
            quizzabledsessiondata.setStudentcrtAns(quizzabledsessionuniqID, resultarr);
            resultarr = quizzabledsessiondata.getStudentcrtAns(quizzabledsessionuniqID);
            //var temparr = JSON.stringify(quizzabledsessiondata.getStudentcrtAns(quizzabledsessionuniqID));
            // resultarr = JSON.parse(temparr);
            req.session.quizzabledsessiondata = quizzabledsessiondata;
            resolve("added");
          } else {
            quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
            resultarr[exerpagnum - 1] = false;
            //console.log(JSON.stringify(resultarr));
            quizzabledsessiondata.setStudentcrtAns(quizzabledsessionuniqID, resultarr);
            resultarr = quizzabledsessiondata.getStudentcrtAns(quizzabledsessionuniqID);
            // resultarr = JSON.parse(temparr);
            req.session.quizzabledsessiondata = quizzabledsessiondata;
            console.log("inside result");
            resolve("added");
          }
        });
      };
      var callMyPromise_exerfillups = async () => {
        var result = await (myPromise_exerfillups());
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
                    res.render('groupD/studentexercisepageTTSgroupD', { data: result[exerpagnum], currentquesno: currentquesno, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
                    resolve('done');
                  } else if (exercisetype == 1) {
                    teachsplit = teachername.split("@");
                    tempexername = stu_selexercise.replace(/\s/g, '_');
                    f1 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + ".wav";
                    f2 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt1" + ".wav";
                    f3 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt2" + ".wav";
                    f4 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt3" + ".wav";
                    f5 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt4" + ".wav";
                    res.render('groupD/studentfillupspageTTSgroupD', { data: result[exerpagnum], currentquesno: currentquesno, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
                    resolve('done');
                  }
                });
              });
            } else {
              answercountflag = 0;
              const forLoop_fillups = async _ => {
                quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
                // totalrightans = quizzabledsessiondata.getStudentcrtAns(quizzabledsessionuniqID);
                //totalwrongans = quizzabledsessiondata.getStudentwrngAns(quizzabledsessionuniqID);
                totalquestions = quizzabledsessiondata.getStudentexertotalQN(quizzabledsessionuniqID);
                //  var storedArray = JSON.stringify(quizzabledsessiondata.getStudentcrtAns(quizzabledsessionuniqID));
                //      finalresultarr = JSON.parse(storedArray);
                finalresultarr = quizzabledsessiondata.getStudentcrtAns(quizzabledsessionuniqID);
                totalrightans = finalresultarr.filter(value => value === true).length;
                totalwrongans = totalquestions - totalrightans;

                return ("done");
              };
              var callMyPromise_fillups = async () => {
                var result = await (forLoop_fillups());
              };

              callMyPromise_fillups().then(function (result) {
                console.log(resultarr);
                console.log(resultarr.length);
                res.render('groupD/studentresultpagegroupD', { studentname: temp_stuname, lessonname: stu_sellesson, exercisename: stu_selexercise, totalquestions: totalquestions, totalrightans: totalrightans, totalwrongans: totalwrongans, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
                resolve('done');
              });
            }
            // });
          });
        }
        loadquestions();
      });
    }
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }

});

router.post('/prevexefillupsgroupD', function (req, res) {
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
                  res.render('groupD/studentexercisepageTTSgroupD', { data: result[exerpagnum], currentquesno: currentquesno, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
                } else if (exercisetype == 1) {
                  teachsplit = teachername.split("@");
                  tempexername = stu_selexercise.replace(/\s/g, '_');
                  f1 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + ".wav";
                  f2 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt1" + ".wav";
                  f3 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt2" + ".wav";
                  f4 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt3" + ".wav";
                  f5 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt4" + ".wav";
                  res.render('groupD/studentfillupspageTTSgroupD', { data: result[exerpagnum], currentquesno: currentquesno, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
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


router.post('/studentexitgroupD', function (req, res) {
  if (req.session.quizzabledsessiondata) {
    req.session.quizzabledsessiondata = null;
    console.log("am destroyed");

  }
  console.log("am inside quizzabled");
  return res.redirect('/groupD');
});



router.post('/exitprelimsgroupD', function (req, res) {
  if (req.session.quizzabledsessiondata) {
    req.session.quizzabledsessiondata = null;
    console.log("am destroyed");

  }
  console.log("am inside quizzabled");
  return res.redirect('/prelimsgroupD');
});


router.post('/prelimsstarttestgroupD', function (req, res, next) {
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
            console.log(student_group);
            quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata ? req.session.quizzabledsessiondata : {});
            quizzabledsessionuniqID = req.sessionID;
            quizzabledsessiondata.add(quizzabledsessionuniqID, student_regno, "grkasthuri@gmail.com", student_group, 0, 0, "Multiple Choice", 0, 0, 1, "#a5e6e2", "#ffff00", "#000000", "25px", "", 0, 0, "", 1, 0, 0);
            req.session.quizzabledsessiondata = quizzabledsessiondata;
            console.log("am ended first");
            resolve('done');
          } else {
            reject();
          }
        });
      });
    };

    var callMyPromise_login = async () => {
      var result = await (myPromise_login())
    };

    callMyPromise_login().then(function (result) {
      exerpagnum = 0;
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
          if (exercisetype == 0) {
            res.render('groupD/studentexercisepage', { data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
          } else if (exercisetype == 1) {
            teachsplit = teachername.split("@");
            //tteachsplit = teachername.split("@");
            //result[exerpagnum].questiontext = result[exerpagnum].questiontext.replace(/\\n/g, "\n");
            tempexername = stu_selexercise.replace(/\s/g, '_');
            f1 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + ".wav";
            f2 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt1" + ".wav";
            f3 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt2" + ".wav";
            f4 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt3" + ".wav";
            f5 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt4" + ".wav";
            res.render('groupD/studentfillupspageTTSprelims', { data: result[exerpagnum], exernextflag: exernextflag, exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });

          }

        }
      });
    });




  });
});

router.post('/nextexefillupsprelims', function (req, res) {
  if (req.session.quizzabledsessiondata) {
    async function retrievevaluesfromsessionprelims() {
      let promise = new Promise((resolve, reject) => {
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
        } else {
          answerflag = 0;
        }
      });
    }
    retrievevaluesfromsessionprelims();
    if (prevexerflag == 1) {
      async function loadprevquestionprelims() {
        let promise = new Promise((resolve, reject) => {
          prevexerflag = 0;
          MongoClient.connect(url, function (err, db) {
            if (err) throw err;
            var dbo = db.db("KaviPLUS");
            teachsplit = teachername.split("@");
            var newquery = { exercisename_fk: stu_selexercise, lessonname_fk: stu_sellesson, teachername_fk: teachername };
            dbo.collection("exercisedetails").find(newquery).toArray(function (err, result) {
              if (err) throw err;
              teacheroption = result[exerpagnum].answeroption;
              exercisetype = result[exerpagnum].exercisetype;
              var result_teacheroption = teacheroption.toString().replace(/-/g, "");
              quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
              quizzabledsessiondata.setCorrectANS(quizzabledsessionuniqID, result_teacheroption);
              req.session.quizzabledsessiondata = quizzabledsessiondata;
              exercisetype = result[exerpagnum].exercisetype;
              tempexername = stu_selexercise.replace(/\s/g, '_');
              f1 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + ".wav";
              f2 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt1" + ".wav";
              f3 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt2" + ".wav";
              f4 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt3" + ".wav";
              f5 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt4" + ".wav";
              res.render('groupD/studentfillupspageTTSprelims', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
            });
          });
        });
      }
      loadprevquestionprelims();
    } else {
      function myPromise_prelimsexerfillups() {
        return new Promise((resolve, reject) => {
          if (answerflag == 1) {
            quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
            totalcrtAns = quizzabledsessiondata.getStudentcrtAns(quizzabledsessionuniqID);
            totalcrtAns = totalcrtAns + 1
            quizzabledsessiondata.setStudentcrtAns(quizzabledsessionuniqID, totalcrtAns);
            req.session.quizzabledsessiondata = quizzabledsessiondata;
            resolve("added");
          } else {
            quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
            totalwrngAns = quizzabledsessiondata.getStudentwrngAns(quizzabledsessionuniqID);
            totalwrngAns = totalwrngAns + 1
            quizzabledsessiondata.setStudentwngAns(quizzabledsessionuniqID, totalwrngAns);
            req.session.quizzabledsessiondata = quizzabledsessiondata;
            resolve("added");
          }
        });
      };
      var callMyPromise_prelimsexerfillups = async () => {
        var result = await (myPromise_prelimsexerfillups());
      };

      callMyPromise_prelimsexerfillups().then(function (result) {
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
                  console.log(result_teacheroption);
                  quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
                  quizzabledsessiondata.setCorrectANS(quizzabledsessionuniqID, result_teacheroption);
                  req.session.quizzabledsessiondata = quizzabledsessiondata;
                  exercisetype = result[exerpagnum].exercisetype;
                  if (exercisetype == 0) {
                    res.render('groupD/studentexercisepage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
                  } else if (exercisetype == 1) {
                    teachsplit = teachername.split("@");
                    tempexername = stu_selexercise.replace(/\s/g, '_');
                    f1 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + ".wav";
                    f2 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt1" + ".wav";
                    f3 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt2" + ".wav";
                    f4 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt3" + ".wav";
                    f5 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt4" + ".wav";
                    res.render('groupD/studentfillupspageTTSprelims', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
                    resolve('done');
                  }
                });
              });
            } else {
              answercountflag = 0;
              const resultprelimsfillups = async _ => {
                quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
                totalrightans = quizzabledsessiondata.getStudentcrtAns(quizzabledsessionuniqID);
                totalwrongans = quizzabledsessiondata.getStudentwrngAns(quizzabledsessionuniqID);
                totalquestions = quizzabledsessiondata.getStudentexertotalQN(quizzabledsessionuniqID);
                var newQuizzabled = new Quizzabled({
                  studentregno: temp_stuname,
                  group: stu_sellesson,
                  totalQuestions: totalquestions,
                  correctAns: totalrightans,
                  wrongAns: totalwrongans,
                  testcompletionstatus: "Completed",
                  teachername_fk: teachername
                });

                Quizzabled.createQuizzabled(newQuizzabled, function (err, quizzabled) {
                  console.log(quizzabled);

                });
                resolve("done");
              };
              var callMyPromise_prelimsfillups = async () => {
                var result = await (resultprelimsfillups());
              };

              callMyPromise_prelimsfillups().then(function (result) {
                var testcompletion = "You have successfully completed the Test !";
                res.render('groupD/studentresultpageprelims', { testcompletion: testcompletion, studentname: temp_stuname, lessonname: stu_sellesson, exercisename: stu_selexercise, totalquestions: totalquestions, totalrightans: totalrightans, totalwrongans: totalwrongans, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
              });
            }



            // });
          });
        }
        loadquestionsprelims();
      });
    }
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }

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
                  res.render('groupD/studentexercisepage', { data: result[exerpagnum], studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS });
                } else if (exercisetype == 1) {
                  teachsplit = teachername.split("@");
                  tempexername = stu_selexercise.replace(/\s/g, '_');
                  f1 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + ".wav";
                  f2 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt1" + ".wav";
                  f3 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt2" + ".wav";
                  f4 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt3" + ".wav";
                  f5 = teachsplit[0] + "_" + stu_sellesson + "_" + tempexername + "_" + "q" + (exerpagnum + 1) + "_" + "opt4" + ".wav";
                  res.render('groupD/studentfillupspageTTSprelims', { data: result[exerpagnum], exerprevflag: exerprevflag, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS, f1: f1, f2: f2, f3: f3, f4: f4, f5: f5 });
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

router.post('/exitexefillupsprelims', function (req, res) {
  answercountflag = 0;
  const exittest = async _ => {
    return new Promise((resolve, reject) => {
      quizzabledsessiondata = new Quizzabledsessiondata(req.session.quizzabledsessiondata);
      totalrightans = quizzabledsessiondata.getStudentcrtAns(quizzabledsessionuniqID);
      totalwrongans = quizzabledsessiondata.getStudentwrngAns(quizzabledsessionuniqID);
      totalquestions = quizzabledsessiondata.getStudentexertotalQN(quizzabledsessionuniqID);
      var newQuizzabled = new Quizzabled({
        studentregno: temp_stuname,
        group: stu_sellesson,
        totalQuestions: totalquestions,
        correctAns: totalrightans,
        wrongAns: totalwrongans,
        testcompletionstatus: "Completed",
        teachername_fk: teachername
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
    var testcompletion = "Time is UP";
    res.render('groupD/studentresultpageprelims', { testcompletion: testcompletion, studentname: temp_stuname, lessonname: stu_sellesson, exercisename: stu_selexercise, totalquestions: totalquestions, totalrightans: totalrightans, totalwrongans: totalwrongans, studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC });
    return result;
  };

  callMyPromise_exit().then(function (result) {

  });
});


module.exports = router;
