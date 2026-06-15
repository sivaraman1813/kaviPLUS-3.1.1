var express = require('express');
var router = express.Router();
var multer = require('multer');
var upload = multer({dest: './uploads'});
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
var Teachersessiondata = require('../models/teachersessiondata');
var teachersessiondata;
var lessonid = 0;
var temp;
var pagenumber = 0;
var sellessonname;
var stu_sellesson;
var pagnum;
var totalpagnum;
var nxtflag;
var prevflag;
var totalPages;
var app = express();
var sessionid;
var studentuiqID;
var teachersessionuniqID;
var temp_teachername;
var teacherUN;
var cookieParser = require('cookie-parser');
var http = require('http')
var teachername;
var existquery;
var mysort = { pagenumber: 1 }; 
/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
  res.send(JSON.stringify(req.cookies))
});

router.get('/viewlessons', function(req, res, next) {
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
            db.close();
            });
        });
      };

      var callMyPromise_addpages = async () => {                    
        var result = await (myPromise_addpages());
        if(result.length>0){
          res.render('viewlessons', {data: result, teachname: teachname[0]});
          console.log(result);
          //db.close();
        }
        else{
          res.render('lessonalert2')
        }
        //anything here is executed after result is resolved
        return result;
     };
 
    callMyPromise_addpages().then(function(result) {
        //db.close();
     });
    });
  }else{
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/viewlessons', function(req, res){
  //console.log(req.body.sellesson);
if (req.session.teachersessiondata){
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  console.log(req.sessionID);
  stu_sellesson = req.body.categorysel;
  console.log(stu_sellesson);
  pagnum = 0;
  
  console.log(req.session.teachersessiondata);
  teachername = teachersessiondata.getTeacherUN(teachersessionuniqID);
    MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
      function myPromise1() {
        return new Promise((resolve, reject) => { 
        myquery={"lessonname_fk": stu_sellesson, "teachername_fk":teachername};
      
        dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function(err, result) {
          if (err) throw err;
          totalpagnum = result.length;
          teachersessiondata.setTeacherCL(teachersessionuniqID,stu_sellesson);
          teachersessiondata.setStudenttotalQN(teachersessionuniqID,totalpagnum);
          teachersessiondata.setTeacherPN(teachersessionuniqID,pagnum);
          req.session.teachersessiondata = teachersessiondata;
          if(totalpagnum-1 == pagnum){
            nxtflag = 0;
          }else{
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
          var layoutnumber = result[pagnum].layoutNo;
           console.log(result[pagnum]);
          if(layoutnumber == 1){
            //console.log(result[pagnum]);
            console.log("am here in results");
                console.log(nxtflag);
            res.render('viewlayout1', {data: result[pagnum], nxtflag: nxtflag, prevflag: prevflag});
          }else if(layoutnumber == 2){
             stuimgtemp = result[pagnum].imagepath;
             stutexttemp = result[pagnum].middletext;
             //console.log(imgtemp) ;
             stuimgsplit = stuimgtemp.split("|");
             stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            res.render('viewlayout2', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag});
          }else if(layoutnumber == 3){
             stuimgtemp = result[pagnum].imagepath;
             stutexttemp = result[pagnum].middletext;
             //console.log(imgtemp) ;
             stuimgsplit = stuimgtemp.split("|");
             stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            res.render('viewlayout3', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag, prevflag: prevflag});
          }else if(layoutnumber == 4){
             stuimgtemp = result[pagnum].imagepath;
             stutexttemp = result[pagnum].middletext;
             //console.log(imgtemp) ;
             stuimgsplit = stuimgtemp.split("|");
             stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            res.render('viewlayout4', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag});
          }else if(layoutnumber == 5){
             stuimgtemp = result[pagnum].imagepath;
             stutexttemp = result[pagnum].middletext;
             //console.log(imgtemp) ;
             stuimgsplit = stuimgtemp.split("|");
             stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            res.render('viewlayout5', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag, prevflag: prevflag});
          }else if(layoutnumber == 6){
             stuimgtemp = result[pagnum].imagepath;
             stutexttemp = result[pagnum].middletext;
             //console.log(imgtemp) ;
             stuimgsplit = stuimgtemp.split("|");
             stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            res.render('viewlayout6', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag, prevflag: prevflag});
          }else if(layoutnumber == 7){
             
            res.render('viewlayoutV1', {data: result[pagnum], nxtflag: nxtflag, prevflag: prevflag});
          }

        };

        

      callMyPromise().then(function(result) {
        
      });
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});


router.post('/prevlayoutV1', function(req, res){
if (req.session.teachersessiondata){
  exerciseflag=0;
   teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  pagnum = teachersessiondata.getTeacherPN(teachersessionuniqID);
  stu_sellesson = teachersessiondata.getTeacherCL(teachersessionuniqID);
  totalpagnum = teachersessiondata.getStudenttotalQN(teachersessionuniqID);
  teachername = teachersessiondata.getTeacherUN(teachersessionuniqID);

 pagnum = pagnum - 1;
  teachersessiondata.setTeacherPN(teachersessionuniqID,pagnum);
      req.session.teachersessiondata = teachersessiondata;
      //console.log(req.session.teachersessiondata);
      console.log(req.session.teachersessiondata);
   if (pagnum == 0){
    prevflag = 1;
   }else{
    prevflag = 0;
   }
   nxtflag=1;
  MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    myquery={"lessonname_fk": stu_sellesson, "teachername_fk": teachername};
    dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function(err, result) {
      if (err) throw err;
      console.log(totalpagnum);
      if(result.length>0){
      var layoutnumber = result[pagnum].layoutNo;
      console.log(layoutnumber);
      if(layoutnumber == 1){
        console.log(result[pagnum]);
        res.render('viewlayout1', {data: result[pagnum], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 2){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout2', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 3){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout3', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 4){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout4', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 5){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout5', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 6){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout6', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 7){
         res.render('viewlayoutV1', {data: result[pagnum], nxtflag: nxtflag, prevflag: prevflag});
      }

     }
      db.close();
      });
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});


router.post('/prevlayout1', function(req, res){
if (req.session.teachersessiondata){
  exerciseflag=0;
   teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  pagnum = teachersessiondata.getTeacherPN(teachersessionuniqID);
  stu_sellesson = teachersessiondata.getTeacherCL(teachersessionuniqID);
  totalpagnum = teachersessiondata.getStudenttotalQN(teachersessionuniqID);
  teachername = teachersessiondata.getTeacherUN(teachersessionuniqID);

 pagnum = pagnum - 1;
  teachersessiondata.setTeacherPN(teachersessionuniqID,pagnum);
      req.session.teachersessiondata = teachersessiondata;
      //console.log(req.session.teachersessiondata);
      console.log(req.session.teachersessiondata);
   if (pagnum == 0){
    prevflag = 1;
   }else{
    prevflag = 0;
   }
   nxtflag=1;
  MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    myquery={"lessonname_fk": stu_sellesson, "teachername_fk": teachername};
    dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function(err, result) {
      if (err) throw err;
      console.log(totalpagnum);
      if(result.length>0){
      var layoutnumber = result[pagnum].layoutNo;
      console.log(layoutnumber);
      if(layoutnumber == 1){
        console.log(result[pagnum]);
        res.render('viewlayout1', {data: result[pagnum], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 2){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout2', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 3){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout3', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 4){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout4', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 5){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout5', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 6){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout6', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 7){
         res.render('viewlayoutV1', {data: result[pagnum], nxtflag: nxtflag, prevflag: prevflag});
      }

     }
      db.close();
      });
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/prevlayout2', function(req, res){
if (req.session.teachersessiondata){
  exerciseflag=0;
   teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  pagnum = teachersessiondata.getTeacherPN(teachersessionuniqID);
  stu_sellesson = teachersessiondata.getTeacherCL(teachersessionuniqID);
  totalpagnum = teachersessiondata.getStudenttotalQN(teachersessionuniqID);
  teachername = teachersessiondata.getTeacherUN(teachersessionuniqID);
 
 pagnum = pagnum - 1;
  teachersessiondata.setTeacherPN(teachersessionuniqID,pagnum);
      req.session.teachersessiondata = teachersessiondata;
      console.log(req.session.teachersessiondata);

   if (pagnum == 0){
    prevflag = 1;
   }else{
    prevflag = 0;
   }
   nxtflag=1;
  MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    myquery={"lessonname_fk": stu_sellesson, "teachername_fk": teachername};
    dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function(err, result) {
      if (err) throw err;
      console.log(totalpagnum);
      if(result.length>0){
      var layoutnumber = result[pagnum].layoutNo;
      console.log(layoutnumber);
      if(layoutnumber == 1){
        console.log(result[pagnum]);
        res.render('viewlayout1', {data: result[pagnum], prevflag: prevflag, nxtflag: nxtflag});
      }else if(layoutnumber == 2){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout2', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], prevflag: prevflag, nxtflag: nxtflag});
      }else if(layoutnumber == 3){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout3', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], prevflag: prevflag, nxtflag: nxtflag});
      }else if(layoutnumber == 4){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout4', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 5){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout5', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 6){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout6', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 7){
         res.render('viewlayoutV1', {data: result[pagnum], nxtflag: nxtflag, prevflag: prevflag});
      }

     }
      db.close();
      });
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/prevlayout3', function(req, res){
if (req.session.teachersessiondata){
  exerciseflag=0;
    teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  pagnum = teachersessiondata.getTeacherPN(teachersessionuniqID);
  stu_sellesson = teachersessiondata.getTeacherCL(teachersessionuniqID);
  totalpagnum = teachersessiondata.getStudenttotalQN(teachersessionuniqID);
  teachername = teachersessiondata.getTeacherUN(teachersessionuniqID);

 pagnum = pagnum - 1;
 if (pagnum == 0){
    prevflag = 1;
   }else{
    prevflag = 0;
   }
   nxtflag=1;
  teachersessiondata.setTeacherPN(teachersessionuniqID,pagnum);
      req.session.teachersessiondata = teachersessiondata;
      //console.log(req.session.teachersessiondata);
      console.log(req.session.teachersessiondata);
  MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    myquery={"lessonname_fk": stu_sellesson, "teachername_fk": teachername};
    dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function(err, result) {
      if (err) throw err;
      console.log(totalpagnum);
      if(result.length>0){
      var layoutnumber = result[pagnum].layoutNo;
      console.log(layoutnumber);
      if(layoutnumber == 1){
        console.log(result[pagnum]);
        res.render('viewlayout1', {data: result[pagnum], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 2){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout2', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 3){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout3', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 4){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout4', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 5){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout5', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 6){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout6', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 7){
         res.render('viewlayoutV1', {data: result[pagnum], nxtflag: nxtflag, prevflag: prevflag});
      }
     }
      db.close();
      });
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/prevlayout4', function(req, res){
if (req.session.teachersessiondata){
  exerciseflag=0;
   teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  pagnum = teachersessiondata.getTeacherPN(teachersessionuniqID);
  stu_sellesson = teachersessiondata.getTeacherCL(teachersessionuniqID);
  totalpagnum = teachersessiondata.getStudenttotalQN(teachersessionuniqID);
  teachername = teachersessiondata.getTeacherUN(teachersessionuniqID);

 pagnum = pagnum - 1;
  console.log(pagnum);
 if (pagnum == 0){
    prevflag = 1;
   }else{
    prevflag = 0;
   }
console.log(prevflag);
   nxtflag=1;
  teachersessiondata.setTeacherPN(teachersessionuniqID,pagnum);
      req.session.teachersessiondata = teachersessiondata;
      console.log(req.session.teachersessiondata);
  MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    myquery={"lessonname_fk": stu_sellesson, "teachername_fk": teachername};
    dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function(err, result) {
      if (err) throw err;
      console.log(totalpagnum);
      if(result.length>0){
      var layoutnumber = result[pagnum].layoutNo;
      console.log(layoutnumber);
      if(layoutnumber == 1){
        console.log(result[pagnum]);
        res.render('viewlayout1', {data: result[pagnum], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 2){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout2', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 3){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout3', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 4){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout4', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 5){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout5', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 6){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout6', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 7){
         res.render('viewlayoutV1', {data: result[pagnum], nxtflag: nxtflag, prevflag: prevflag});
      }
     }
      db.close();
      });
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/prevlayout5', function(req, res){
if (req.session.teachersessiondata){
  exerciseflag=0;
   teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  pagnum = teachersessiondata.getTeacherPN(teachersessionuniqID);
  stu_sellesson = teachersessiondata.getTeacherCL(teachersessionuniqID);
  totalpagnum = teachersessiondata.getStudenttotalQN(teachersessionuniqID);
  teachername = teachersessiondata.getTeacherUN(teachersessionuniqID);
 
 pagnum = pagnum - 1;
 if (pagnum == 0){
    prevflag = 1;
   }else{
    prevflag = 0;
   }
   nxtflag=1;
  teachersessiondata.setTeacherPN(teachersessionuniqID,pagnum);
      req.session.teachersessiondata = teachersessiondata;
      console.log(req.session.teachersessiondata);
  MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    myquery={"lessonname_fk": stu_sellesson, "teachername_fk": teachername};
    dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function(err, result) {
      if (err) throw err;
      console.log(totalpagnum);
      if(result.length>0){
      var layoutnumber = result[pagnum].layoutNo;
      console.log(layoutnumber);
      if(layoutnumber == 1){
        console.log(result[pagnum]);
        res.render('viewlayout1', {data: result[pagnum], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 2){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout2', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 3){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout3', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 4){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout4', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 5){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout5', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag, prevflag: prevflag,studentOM: studentOM, studentBG: studentBG, studentSC: studentSC, studentTC: studentTC, studentTS: studentTS});
      }else if(layoutnumber == 6){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout6', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 7){
         res.render('viewlayoutV1', {data: result[pagnum], nxtflag: nxtflag, prevflag: prevflag});
      }
     }
      db.close();
      });
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/prevlayout6', function(req, res){
if (req.session.teachersessiondata){
  exerciseflag=0;
    teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  pagnum = teachersessiondata.getTeacherPN(teachersessionuniqID);
  stu_sellesson = teachersessiondata.getTeacherCL(teachersessionuniqID);
  totalpagnum = teachersessiondata.getStudenttotalQN(teachersessionuniqID);
  teachername = teachersessiondata.getTeacherUN(teachersessionuniqID);
 
 pagnum = pagnum - 1;
 if (pagnum == 0){
    prevflag = 1;
   }else{
    prevflag = 0;
   }
   nxtflag=1;
  teachersessiondata.setTeacherPN(teachersessionuniqID,pagnum);
      req.session.teachersessiondata = teachersessiondata;
      console.log(req.session.teachersessiondata);
  MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    myquery={"lessonname_fk": stu_sellesson, "teachername_fk": teachername};
    dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function(err, result) {
      if (err) throw err;
      console.log(totalpagnum);
      if(result.length>0){
      var layoutnumber = result[pagnum].layoutNo;
      console.log(layoutnumber);
      if(layoutnumber == 1){
        console.log(result[pagnum]);
        res.render('viewlayout1', {data: result[pagnum], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 2){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout2', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 3){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout3', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 4){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout4', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 5){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout5', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 6){
         stuimgtemp = result[pagnum].imagepath;
         stutexttemp = result[pagnum].middletext;
         //console.log(imgtemp) ;
         stuimgsplit = stuimgtemp.split("|");
         stutextsplit = stutexttemp.split("|");
        console.log(result[pagnum]);
        res.render('viewlayout6', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag, prevflag: prevflag});
      }else if(layoutnumber == 7){
         res.render('viewlayoutV1', {data: result[pagnum], nxtflag: nxtflag, prevflag: prevflag});
      }
     }
      db.close();
      });
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/nextlayoutV1', function(req, res){
if (req.session.teachersessiondata){
     console.log("inside page2");
     teachersessionuniqID = req.sessionID;
     teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
     pagnum = teachersessiondata.getTeacherPN(teachersessionuniqID);
     stu_sellesson = teachersessiondata.getTeacherCL(teachersessionuniqID);
     totalpagnum = teachersessiondata.getStudenttotalQN(teachersessionuniqID);
     teachername = teachersessiondata.getTeacherUN(teachersessionuniqID);
     pagnum = pagnum + 1;
      teachersessiondata.setTeacherPN(teachersessionuniqID,pagnum);
      req.session.teachersessiondata = teachersessiondata;
      console.log(req.session.teachersessiondata);
    MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    myquery={"lessonname_fk": stu_sellesson, "teachername_fk": teachername};
    function myPromise_next1() {
      return new Promise((resolve, reject) => {
      if( totalpagnum-1 == pagnum){
            nxtflag = 0; 
        }
       else{
          nxtflag = 1; 
          
        }
        return resolve("done");
      });
    };

    var callMyPromise_next1 = async () => {          
      var result = await (myPromise_next1());
         function myPromise_next1a() {
          return new Promise((resolve, reject) => {
            dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function(err, result) {
            if (err) throw err;                
            return resolve(result);
            });
          });
        };

        var callMyPromise_next1a = async () => {          
          var result = await (myPromise_next1a());
          var layoutnumber = result[pagnum].layoutNo;
          console.log(layoutnumber);
          if(layoutnumber == 1){
            console.log(result[pagnum]);
            res.render('viewlayout1', {data: result[pagnum], nxtflag: nxtflag});
          }else if(layoutnumber == 2){
             stuimgtemp = result[pagnum].imagepath;
             stutexttemp = result[pagnum].middletext;
             stuimgsplit = stuimgtemp.split("|");
             stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            res.render('viewlayout2', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag});
          }else if(layoutnumber == 3){
             stuimgtemp = result[pagnum].imagepath;
             stutexttemp = result[pagnum].middletext;
             stuimgsplit = stuimgtemp.split("|");
             stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            res.render('viewlayout3', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag});
          }else if(layoutnumber == 4){
             stuimgtemp = result[pagnum].imagepath;
             stutexttemp = result[pagnum].middletext;
             //console.log(imgtemp) ;
             stuimgsplit = stuimgtemp.split("|");
             stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            res.render('viewlayout4', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag});
          }else if(layoutnumber == 5){
             stuimgtemp = result[pagnum].imagepath;
             stutexttemp = result[pagnum].middletext;
             //console.log(imgtemp) ;
             stuimgsplit = stuimgtemp.split("|");
             stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            res.render('viewlayout5', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag});
          }else if(layoutnumber == 6){
             stuimgtemp = result[pagnum].imagepath;
             stutexttemp = result[pagnum].middletext;
             //console.log(imgtemp) ;
             stuimgsplit = stuimgtemp.split("|");
             stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            res.render('viewlayout6', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag});
          }else if(layoutnumber == 7){
             res.render('viewlayoutV1', {data: result[pagnum], nxtflag: nxtflag});
          }
        };

        callMyPromise_next1a().then(function(result) {
        // console.log(layoutnumber);
        
        });
      };

      callMyPromise_next1().then(function(result) {
        
      });
    });
  
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/nextlayout1', function(req, res){
if (req.session.teachersessiondata){
     console.log("inside page2");
     teachersessionuniqID = req.sessionID;
     teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
     pagnum = teachersessiondata.getTeacherPN(teachersessionuniqID);
     stu_sellesson = teachersessiondata.getTeacherCL(teachersessionuniqID);
     totalpagnum = teachersessiondata.getStudenttotalQN(teachersessionuniqID);
     teachername = teachersessiondata.getTeacherUN(teachersessionuniqID);
     pagnum = pagnum + 1;
      teachersessiondata.setTeacherPN(teachersessionuniqID,pagnum);
      req.session.teachersessiondata = teachersessiondata;
      console.log(req.session.teachersessiondata);
    MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    myquery={"lessonname_fk": stu_sellesson, "teachername_fk": teachername};
    function myPromise_next1() {
      return new Promise((resolve, reject) => {
      if( totalpagnum-1 == pagnum){
            nxtflag = 0; 
        }
       else{
          nxtflag = 1; 
          
        }
        return resolve("done");
      });
    };

    var callMyPromise_next1 = async () => {          
      var result = await (myPromise_next1());
         function myPromise_next1a() {
          return new Promise((resolve, reject) => {
            dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function(err, result) {
            if (err) throw err;                
            return resolve(result);
            });
          });
        };

        var callMyPromise_next1a = async () => {          
          var result = await (myPromise_next1a());
          var layoutnumber = result[pagnum].layoutNo;
          console.log(layoutnumber);
          if(layoutnumber == 1){
            console.log(result[pagnum]);
            res.render('viewlayout1', {data: result[pagnum], nxtflag: nxtflag});
          }else if(layoutnumber == 2){
             stuimgtemp = result[pagnum].imagepath;
             stutexttemp = result[pagnum].middletext;
             stuimgsplit = stuimgtemp.split("|");
             stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            res.render('viewlayout2', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag});
          }else if(layoutnumber == 3){
             stuimgtemp = result[pagnum].imagepath;
             stutexttemp = result[pagnum].middletext;
             stuimgsplit = stuimgtemp.split("|");
             stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            res.render('viewlayout3', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag});
          }else if(layoutnumber == 4){
             stuimgtemp = result[pagnum].imagepath;
             stutexttemp = result[pagnum].middletext;
             //console.log(imgtemp) ;
             stuimgsplit = stuimgtemp.split("|");
             stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            res.render('viewlayout4', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag});
          }else if(layoutnumber == 5){
             stuimgtemp = result[pagnum].imagepath;
             stutexttemp = result[pagnum].middletext;
             //console.log(imgtemp) ;
             stuimgsplit = stuimgtemp.split("|");
             stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            res.render('viewlayout5', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag});
          }else if(layoutnumber == 6){
             stuimgtemp = result[pagnum].imagepath;
             stutexttemp = result[pagnum].middletext;
             //console.log(imgtemp) ;
             stuimgsplit = stuimgtemp.split("|");
             stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            res.render('viewlayout6', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag});
          }else if(layoutnumber == 7){
             res.render('viewlayoutV1', {data: result[pagnum], nxtflag: nxtflag});
          }
        };

        callMyPromise_next1a().then(function(result) {
        // console.log(layoutnumber);
        
        });
      };

      callMyPromise_next1().then(function(result) {
        
      });
    });
  
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/nextlayout2', function(req, res){
if (req.session.teachersessiondata){
  teachersessionuniqID = req.sessionID;
  console.log(req.sessionID);
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  pagnum = teachersessiondata.getTeacherPN(teachersessionuniqID);
  stu_sellesson = teachersessiondata.getTeacherCL(teachersessionuniqID);
  teachername = teachersessiondata.getTeacherUN(teachersessionuniqID);

  pagnum = pagnum + 1;
  totalpagnum = teachersessiondata.getStudenttotalQN(teachersessionuniqID);
  teachersessiondata.setTeacherPN(teachersessionuniqID,pagnum);
      req.session.teachersessiondata = teachersessiondata;
      //console.log(req.session.teachersessiondata);
      console.log(req.session.teachersessiondata);
    
      MongoClient.connect(url, function(err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");
      var dbs = db.db("KaviPLUS");
      myquery={"lessonname_fk": stu_sellesson, "teachername_fk": teachername};
      function myPromise_next2() {
        return new Promise((resolve, reject) => { 
         if( totalpagnum-1 == pagnum){
            console.log("inside");
            nxtflag = 0;
            return resolve("done");
          }else{
            nxtflag = 1;
            return resolve("done");
          } 
        });
      };

    var callMyPromise_next2 = async () => {          
      var result = await (myPromise_next2());
       function myPromise_next2a() {
        return new Promise((resolve, reject) => {
          dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function(err, result) {
            if (err) throw err;
            return resolve(result);   
            db.close();
            });
        });
      };

       var callMyPromise_next2a = async () => {          
          var result = await (myPromise_next2a());
            if(result.length>0){
            var layoutnumber = result[pagnum].layoutNo;
            console.log(layoutnumber);
            if(layoutnumber == 1){
              console.log(result[pagnum]);
              res.render('viewlayout1', {data: result[pagnum], nxtflag: nxtflag});
            }else if(layoutnumber == 2){
               stuimgtemp = result[pagnum].imagepath;
               stutexttemp = result[pagnum].middletext;
              // //console.log(imgtemp) ;
               stuimgsplit = stuimgtemp.split("|");
               stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              res.render('viewlayout2', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag});
            }else if(layoutnumber == 3){
               stuimgtemp = result[pagnum].imagepath;
               stutexttemp = result[pagnum].middletext;
               stuimgsplit = stuimgtemp.split("|");
               stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              res.render('viewlayout3', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag});
            }else if(layoutnumber == 4){
               stuimgtemp = result[pagnum].imagepath;
               stutexttemp = result[pagnum].middletext;
               stuimgsplit = stuimgtemp.split("|");
               stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              res.render('viewlayout4', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag});
            }else if(layoutnumber == 5){
               stuimgtemp = result[pagnum].imagepath;
               stutexttemp = result[pagnum].middletext;
               stuimgsplit = stuimgtemp.split("|");
               stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              res.render('viewlayout5', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag});
            }else if(layoutnumber == 6){
               stuimgtemp = result[pagnum].imagepath;
               stutexttemp = result[pagnum].middletext;
               stuimgsplit = stuimgtemp.split("|");
               stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              res.render('viewlayout6', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag});
            }else if(layoutnumber == 7){
               res.render('viewlayoutV1', {data: result[pagnum], nxtflag: nxtflag});
            }
           }

           
        };

        callMyPromise_next2a().then(function(result) {
          // console.log(layoutnumber);
          
          });
        
    };
    callMyPromise_next2().then(function(result) {
      // console.log(layoutnumber);
    
      });
    });
  
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/nextlayout3', function(req, res){
if (req.session.teachersessiondata){
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  pagnum = teachersessiondata.getTeacherPN(teachersessionuniqID);
  stu_sellesson = teachersessiondata.getTeacherCL(teachersessionuniqID);
  teachername = teachersessiondata.getTeacherUN(teachersessionuniqID);
   
  pagnum = pagnum + 1;
  totalpagnum = teachersessiondata.getStudenttotalQN(teachersessionuniqID);
  teachersessiondata.setTeacherPN(teachersessionuniqID,pagnum);
      req.session.teachersessiondata = teachersessiondata;
      console.log(req.session.teachersessiondata);
  
 
  MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    myquery={"lessonname_fk": stu_sellesson, "teachername_fk": teachername};
    function myPromise_next3() {
      return new Promise((resolve, reject) => { 
       if( totalpagnum-1 == pagnum){
          console.log("inside");
          nxtflag = 0;
          return resolve("done");
        }else{
          nxtflag = 1;
          return resolve("done");
        }
      });
    };

    var callMyPromise_next3 = async () => {          
      var result = await (myPromise_next3());
       function myPromise_next3a() {
        return new Promise((resolve, reject) => {
          dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function(err, result) {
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
            if(layoutnumber == 1){
              console.log(result[pagnum]);
              res.render('viewlayout1', {data: result[pagnum], nxtflag: nxtflag});
            }else if(layoutnumber == 2){
               stuimgtemp = result[pagnum].imagepath;
               stutexttemp = result[pagnum].middletext;
               //console.log(imgtemp) ;
               stuimgsplit = stuimgtemp.split("|");
               stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              res.render('viewlayout2', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag});
            }else if(layoutnumber == 3){
               stuimgtemp = result[pagnum].imagepath;
               stutexttemp = result[pagnum].middletext;
               //console.log(imgtemp) ;
               stuimgsplit = stuimgtemp.split("|");
               stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              res.render('viewlayout3', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag});
            }else if(layoutnumber == 4){
               stuimgtemp = result[pagnum].imagepath;
               stutexttemp = result[pagnum].middletext;
               //console.log(imgtemp) ;
               stuimgsplit = stuimgtemp.split("|");
               stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              res.render('viewlayout4', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag});
            }else if(layoutnumber == 5){
               stuimgtemp = result[pagnum].imagepath;
               stutexttemp = result[pagnum].middletext;
               //console.log(imgtemp) ;
               stuimgsplit = stuimgtemp.split("|");
               stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              res.render('viewlayout5', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag});
            }else if(layoutnumber == 6){
               stuimgtemp = result[pagnum].imagepath;
               stutexttemp = result[pagnum].middletext;
               //console.log(imgtemp) ;
               stuimgsplit = stuimgtemp.split("|");
               stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              res.render('viewlayout6', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag});
            }else if(layoutnumber == 7){
               res.render('viewlayoutV1', {data: result[pagnum], nxtflag: nxtflag, prevflag: prevflag});
            }
        };

         callMyPromise_next3a().then(function(result) {
        // console.log(layoutnumber);
        
          });
    };

     callMyPromise_next3().then(function(result) {
      // console.log(layoutnumber);
      
      });
    
    });
  
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/nextlayout4', function(req, res){
if (req.session.teachersessiondata){
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  pagnum = teachersessiondata.getTeacherPN(teachersessionuniqID);
  stu_sellesson = teachersessiondata.getTeacherCL(teachersessionuniqID);
  teachername = teachersessiondata.getTeacherUN(teachersessionuniqID);
   
  pagnum = pagnum + 1;
  totalpagnum = teachersessiondata.getStudenttotalQN(teachersessionuniqID);
  teachersessiondata.setTeacherPN(teachersessionuniqID,pagnum);
      req.session.teachersessiondata = teachersessiondata;
      //console.log(req.session.teachersessiondata);
      console.log(req.session.teachersessiondata);
 
     MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    myquery={"lessonname_fk": stu_sellesson, "teachername_fk": teachername};
    function myPromise_next4() {
      return new Promise((resolve, reject) => { 
       if( totalpagnum-1 == pagnum){
          console.log("inside");
           nxtflag = 0;
          return resolve("done");
        }else{
          nxtflag = 1;
          return resolve("done");
        }
     });
    };

    var callMyPromise_next4 = async () => {          
      var result = await (myPromise_next4());
       function myPromise_next4a() {
        return new Promise((resolve, reject) => {
            dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function(err, result) {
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
            if(layoutnumber == 1){
              console.log(result[pagnum]);
              res.render('viewlayout1', {data: result[pagnum], nxtflag: nxtflag});
            }else if(layoutnumber == 2){
               stuimgtemp = result[pagnum].imagepath;
               stutexttemp = result[pagnum].middletext;
               //console.log(imgtemp) ;
               stuimgsplit = stuimgtemp.split("|");
               stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              res.render('viewlayout2', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag});
            }else if(layoutnumber == 3){
               stuimgtemp = result[pagnum].imagepath;
               stutexttemp = result[pagnum].middletext;
               //console.log(imgtemp) ;
               stuimgsplit = stuimgtemp.split("|");
               stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              res.render('viewlayout3', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag});
            }else if(layoutnumber == 4){
               stuimgtemp = result[pagnum].imagepath;
               stutexttemp = result[pagnum].middletext;
               //console.log(imgtemp) ;
               stuimgsplit = stuimgtemp.split("|");
               stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              res.render('viewlayout4', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag});
            }else if(layoutnumber == 5){
               stuimgtemp = result[pagnum].imagepath;
               stutexttemp = result[pagnum].middletext;
               //console.log(imgtemp) ;
               stuimgsplit = stuimgtemp.split("|");
               stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              res.render('viewlayout5', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag});
            }else if(layoutnumber == 6){
               stuimgtemp = result[pagnum].imagepath;
               stutexttemp = result[pagnum].middletext;
               //console.log(imgtemp) ;
               stuimgsplit = stuimgtemp.split("|");
               stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              res.render('viewlayout6', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag});
            }else if(layoutnumber == 7){
               res.render('viewlayoutV1', {data: result[pagnum], nxtflag: nxtflag});
            }
        };

        callMyPromise_next4a().then(function(result) {
        // console.log(layoutnumber);
        
        });
    };

    callMyPromise_next4().then(function(result) {
      // console.log(layoutnumber);
      
    });
    
    });
  
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
 
});

router.post('/nextlayout5', function(req, res){
if (req.session.teachersessiondata){
  teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  pagnum = teachersessiondata.getTeacherPN(teachersessionuniqID);
  stu_sellesson = teachersessiondata.getTeacherCL(teachersessionuniqID);
  teachername = teachersessiondata.getTeacherUN(teachersessionuniqID);
   
  pagnum = pagnum + 1;
  totalpagnum = teachersessiondata.getStudenttotalQN(teachersessionuniqID);
  teachersessiondata.setTeacherPN(teachersessionuniqID,pagnum);
      req.session.teachersessiondata = teachersessiondata;
      //console.log(req.session.teachersessiondata);
      console.log(req.session.teachersessiondata);
   
    MongoClient.connect(url, function(err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    myquery={"lessonname_fk": stu_sellesson, "teachername_fk": teachername};
    function myPromise_next5() {
      return new Promise((resolve, reject) => {
       if( totalpagnum-1 == pagnum){
          console.log("inside");
          nxtflag = 0;
         return resolve("done");
        }else{
          nxtflag = 1;
         return resolve("done");
        }
     });
    };
    var callMyPromise_next5 = async () => {          
      var result = await (myPromise_next5());
       function myPromise_next5a() {
        return new Promise((resolve, reject) => {
            dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function(err, result) {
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
            if(layoutnumber == 1){
              console.log(result[pagnum]);
              res.render('viewlayout1', {data: result[pagnum], nxtflag: nxtflag});
            }else if(layoutnumber == 2){
               stuimgtemp = result[pagnum].imagepath;
               stutexttemp = result[pagnum].middletext;
               //console.log(imgtemp) ;
               stuimgsplit = stuimgtemp.split("|");
               stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              res.render('viewlayout2', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag});
            }else if(layoutnumber == 3){
               stuimgtemp = result[pagnum].imagepath;
               stutexttemp = result[pagnum].middletext;
               //console.log(imgtemp) ;
               stuimgsplit = stuimgtemp.split("|");
               stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              res.render('viewlayout3', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag});
            }else if(layoutnumber == 4){
               stuimgtemp = result[pagnum].imagepath;
               stutexttemp = result[pagnum].middletext;
               //console.log(imgtemp) ;
               stuimgsplit = stuimgtemp.split("|");
               stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              res.render('viewlayout4', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag});
            }else if(layoutnumber == 5){
               stuimgtemp = result[pagnum].imagepath;
               stutexttemp = result[pagnum].middletext;
               //console.log(imgtemp) ;
               stuimgsplit = stuimgtemp.split("|");
               stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              res.render('viewlayout5', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag});
            }else if(layoutnumber == 6){
               stuimgtemp = result[pagnum].imagepath;
               stutexttemp = result[pagnum].middletext;
               //console.log(imgtemp) ;
               stuimgsplit = stuimgtemp.split("|");
               stutextsplit = stutexttemp.split("|");
              console.log(result[pagnum]);
              res.render('viewlayout6', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag});
            }else if(layoutnumber == 7){
               res.render('viewlayoutV1', {data: result[pagnum], nxtflag: nxtflag});
            }
        };

        callMyPromise_next5a().then(function(result) {
        // console.log(layoutnumber);
        
        });
      };

      callMyPromise_next5().then(function(result) {
        // console.log(layoutnumber);
        
      });
    
    });
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});

router.post('/nextlayout6', function(req, res){
if (req.session.teachersessiondata){
 teachersessionuniqID = req.sessionID;
  teachersessiondata = new Teachersessiondata(req.session.teachersessiondata);
  pagnum = teachersessiondata.getTeacherPN(teachersessionuniqID);
  stu_sellesson = teachersessiondata.getTeacherCL(teachersessionuniqID);
  teachername = teachersessiondata.getTeacherUN(teachersessionuniqID);
  // studentOM = teachersessiondata.getStudentOM(teachersessionuniqID);
   //studentBG = teachersessiondata.getStudentBG(teachersessionuniqID);
   //studentSC = teachersessiondata.getStudentSC(teachersessionuniqID);
  // studentTC = teachersessiondata.getStudentTC(teachersessionuniqID);
   //studentTS = teachersessiondata.getStudentTS(teachersessionuniqID);
  pagnum = pagnum + 1;
  totalpagnum = teachersessiondata.getStudenttotalQN(teachersessionuniqID);
  teachersessiondata.setTeacherPN(teachersessionuniqID,pagnum);
      req.session.teachersessiondata = teachersessiondata;
      //console.log(req.session.teachersessiondata);
      console.log(req.session.teachersessiondata);
  
  
      MongoClient.connect(url, function(err, db) {
        if (err) throw err;
        var dbo = db.db("KaviPLUS");
        myquery={"lessonname_fk": stu_sellesson, "teachername_fk": teachername};
        function myPromise_next6() {
          return new Promise((resolve, reject) => {
           if( totalpagnum-1 == pagnum){
              console.log("inside");
              nxtflag = 0;
              return resolve("done");
            }else{
              nxtflag = 1;
              return resolve("done");
            }
          });
        };

       var callMyPromise_next6 = async () => {          
        var result = await (myPromise_next6());
         function myPromise_next6a() {
          return new Promise((resolve, reject) => {
              dbo.collection("pagedetails").find(myquery).sort(mysort).toArray(function(err, result) {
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
          if(layoutnumber == 1){
            console.log(result[pagnum]);
            res.render('viewlayout1', {data: result[pagnum], nxtflag: nxtflag});
          }else if(layoutnumber == 2){
             stuimgtemp = result[pagnum].imagepath;
             stutexttemp = result[pagnum].middletext;
             //console.log(imgtemp) ;
             stuimgsplit = stuimgtemp.split("|");
             stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            res.render('viewlayout2', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], nxtflag: nxtflag});
          }else if(layoutnumber == 3){
             stuimgtemp = result[pagnum].imagepath;
             stutexttemp = result[pagnum].middletext;
             //console.log(imgtemp) ;
             stuimgsplit = stuimgtemp.split("|");
             stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            res.render('viewlayout3', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], nxtflag: nxtflag});
          }else if(layoutnumber == 4){
             stuimgtemp = result[pagnum].imagepath;
             stutexttemp = result[pagnum].middletext;
            // //console.log(imgtemp) ;
             stuimgsplit = stuimgtemp.split("|");
             stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            res.render('viewlayout4', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], nxtflag: nxtflag});
          }else if(layoutnumber == 5){
             stuimgtemp = result[pagnum].imagepath;
             stutexttemp = result[pagnum].middletext;
             //console.log(imgtemp) ;
             stuimgsplit = stuimgtemp.split("|");
             stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            res.render('viewlayout5', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], nxtflag: nxtflag});
          }else if(layoutnumber == 6){
             stuimgtemp = result[pagnum].imagepath;
             stutexttemp = result[pagnum].middletext;
             //console.log(imgtemp) ;
             stuimgsplit = stuimgtemp.split("|");
             stutextsplit = stutexttemp.split("|");
            console.log(result[pagnum]);
            res.render('viewlayout6', {data: result[pagnum], stuimgsplit: stuimgsplit[0], stuimgsplit2: stuimgsplit[1], stuimgsplit3: stuimgsplit[2], stuimgsplit4: stuimgsplit[3], stuimgsplit5: stuimgsplit[4], stuimgsplit6: stuimgsplit[5], stutextsplit: stutextsplit[0], stutextsplit2: stutextsplit[1], stutextsplit3: stutextsplit[2], stutextsplit4: stutextsplit[3], stutextsplit5: stutextsplit[4], stutextsplit6: stutextsplit[5], nxtflag: nxtflag});
          }else if(layoutnumber == 7){
             res.render('viewlayoutV1', {data: result[pagnum], nxtflag: nxtflag});
          }
        };

        callMyPromise_next6a().then(function(result) {
        // console.log(layoutnumber);
        
        });
      };

      callMyPromise_next6().then(function(result) {
        // console.log(layoutnumber);
        
      });
    
        
    });
  
 }else{
  req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
 }
});


router.post('/exitlayoutV1', function(req, res){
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
            db.close();
            });
        });
      };

      var callMyPromise_addpages = async () => {                    
        var result = await (myPromise_addpages());
        if(result.length>0){
          res.render('viewlessons', {data: result, teachname: teachname[0]});
          console.log(result);
          //db.close();
        }
        else{
          res.render('lessonalert2')
        }
        //anything here is executed after result is resolved
        return result;
     };
 
    callMyPromise_addpages().then(function(result) {
        //db.close();
     });
    });
  }else{
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});


router.post('/exitlayout1', function(req, res){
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
            db.close();
            });
        });
      };

      var callMyPromise_addpages = async () => {                    
        var result = await (myPromise_addpages());
        if(result.length>0){
          res.render('viewlessons', {data: result, teachname: teachname[0]});
          console.log(result);
          //db.close();
        }
        else{
          res.render('lessonalert2')
        }
        //anything here is executed after result is resolved
        return result;
     };
 
    callMyPromise_addpages().then(function(result) {
        //db.close();
     });
    });
  }else{
    req.flash('success', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});



router.post('/viewlesson_back', function(req, res, next) {
  res.render('signin');
});

module.exports = router;
