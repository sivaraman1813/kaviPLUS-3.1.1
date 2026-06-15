var express = require('express');
var router = express.Router();
var multer = require('multer');
var upload = multer({ dest: './uploads' });
var passport = require('passport');
var passport1 = require('passport');
var LocalStrategy = require('passport-local').Strategy;
var LocalStrategy1 = require('passport-local').Strategy;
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
var Token = require('../models/token');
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
var ivalue;
var pagnum;
var totalpagnum;
var totalquesnum;
var totalexerquesnum;
var exernextflag;
var nxtflag;
var totalPages;
var currentpg;
var remainingcont;
var contnxtflag;
var exercontnxtflag;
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
var totalwrong;
var teacherusername;
var teacherpass;
var del_teacherid;
var edit_teacherid;
var lessonsel_assign;
var stu_arr;
var assignedstudent_arr;
var tempvalue;
var assignflag;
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
var totalQN;
var lastpageflag;
var newteacherpass;
var lesson_existfalg = 0;
var exercise_attendflag = 0;
var query;
var myquery;
var myquery2;
var assignedflag;
var resprevflag;
var schoolarr = [];
let teachlist = [];
var schoollist = [];
var finalschoollist = [];
var schlname;
var qryschlname;
var deleteidarr;
let deletepgnumarr;
/* GET users listing. */
router.get('/', function (req, res, next) {
  res.send('respond with a resource');
  res.send(JSON.stringify(req.cookies))
});


router.get('/login', function (req, res, next) {
  res.render('signin');
});

router.get('/aboutkavi', function (req, res, next) {
  res.render('aboutkavi');
});

router.get('/aboutus', function (req, res, next) {
  res.render('aboutus');
});

router.get('/contactus', function (req, res, next) {
  res.render('contactus');
});

router.get('/viewreport', function (req, res, next) {
  MongoClient.connect(url, function (err, db) {
    if (err) throw err;
    var dbo = db.db("KaviPLUS");
    // var listofusers = dbo.collection("users").countDocuments();
    var listofteachers;
    var listofusers;
    var publiclistoflessons;
    var privlistoflessons
    var listofpages;
    var listofexercises;
    var listoflessons;

    let coll = dbo.collection('users');
    coll.count().then((count) => {
      listofusers = count;
    });
    let coll2 = dbo.collection('teacherlogins');
    coll2.count().then((count) => {
      listofteachers = count;
    });
    myquery = { "lesssonsharing": 1 };
    dbo.collection('lessonmasters').find(myquery).count().then((count) => {
      publiclistoflessons = count;
      console.log(publiclistoflessons);
    });

    myquery2 = { "lesssonsharing": 0 };
    dbo.collection('lessonmasters').find(myquery2).count().then((count) => {

      privlistoflessons = count;
      console.log(privlistoflessons);

    });

    dbo.collection("teacherlogins").distinct('school', function (err, result) {
      schoolarr = result;
      console.log(schoolarr);
      const forLoop2 = async _ => {
        teachlist = [];
        schoollist = [];
        finalschoollist = [];
        for (i = 0; i < schoolarr.length; i++) {
          if (schoolarr[i] != "Enability") {
            console.log(schoolarr[i]);
            schoollist.push(schoolarr[i].replace(/,/g, " "));
            var result1 = await myPromise3();
            console.log(result1);
            function myPromise3() {
              return new Promise((resolve, reject) => {
                dbo.collection('teacherlogins').aggregate([
                  { $match: { school: schoolarr[i] } },
                  {
                    $group:
                    {
                      _id: 0,
                      username: { $addToSet: '$username' },
                    }
                  }]).toArray(function (err, results) {
                    console.log(results);
                    dbo.collection('lessonmasters').find({ teachername_fk: { $in: results[0].username } }).count().then((count1) => {
                      err
                        ? reject(err)
                        : resolve("added");
                      console.log("listoflessons");
                      console.log(count1);
                      if (count1 > 0) {
                        teachlist.push(count1);
                        finalschoollist.push(schoolarr[i].replace(",", ""));
                      } else {
                        console.log("inside count else");
                        //count1 = 0;
                        //teachlist.push(count1);
                      }
                    });
                  });
              });
            };
          }
        }
        return ("done");
      }

      var callMyPromise2 = async () => {
        var result = await (forLoop2());
        console.log("end loop");
        res.render('viewchart', { data: listofusers, data1: listofteachers, data2: publiclistoflessons, data3: privlistoflessons, schoolarr: finalschoollist, teachlist: teachlist });

        return result;
      };

      callMyPromise2().then(function (result) {

      });

    });

  });

});

router.post('/bck_aboutus', function (req, res, next) {
  res.redirect('/');
});

router.post('/teacherregistration', function (req, res, next) {
  res.render('teachersignup');
});

router.get('/resendemailverification', function (req, res, next) {
  res.render('resendemailverification');
});

router.get('/resetpassword', function (req, res, next) {
  res.render('resetpassword');
});

router.post('/resetpassword', function (req, res, next) {
  async.waterfall([
    function (done) {
      crypto.randomBytes(20, function (err, buf) {
        var token = buf.toString('hex');
        done(err, token);
      });
    },

    function (token, done) {
      Teacherlogin.findOne({ username: req.body.email }, function (err, user) {
        if (!user) {
          req.flash('error', 'No account with that email address exists.');
          return res.render('resetpassword');
        }

        user.resetPasswordToken = token;
        user.resetPasswordExpires = Date.now() + 3600000; // 1 hour

        user.save(function (err) {
          done(err, token, user);
        });
      });
    },

    function (token, user, done) {
      var smtpTransport = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: 'enabilityfoundation24@gmail.com',
          pass: 'meplkiumreqbnwye',
          secure: true
        }
      });
      process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";

      var mailOptions = {
        to: user.username,
        from: 'enabilityfoundation24@gmail.com',
        subject: 'KaviPLUS Password Reset',
        text: 'You are receiving this because you (or someone else) have requested the reset of the password for your account.\n\n' +
          'Please click on the following link, or paste this into your browser to complete the process:\n\n' +
          'http://' + req.headers.host + '/teachers/reset/' + token + '\n\n' +
          'If you did not request this, please ignore this email and your password will remain unchanged.\n'
      };
      smtpTransport.sendMail(mailOptions, function (err) {
        req.flash('info', 'An e-mail has been sent to ' + user.username + ' with further instructions.');
        done(err, 'done');
      });
    }
  ], function (err) {
    if (err) return next(err);
    res.render('resetpassword');
  });
});

router.get('/reset/:token', function (req, res) {
  Teacherlogin.findOne({ resetPasswordToken: req.params.token, resetPasswordExpires: { $gt: Date.now() } }, function (err, user) {
    if (!user) {
      req.flash('error', 'Password reset token is invalid or has expired.');
      return res.render('resetpassword');
    }
    res.render('reset', {
      user: req.user
    });
  });
});

router.post('/reset/:token', function (req, res) {
  async.waterfall([
    function (done) {
      teacherpass = req.body.password;
      bcrypt.genSalt(10, function (err, salt) {
        bcrypt.hash(teacherpass, salt, function (err, hash) {
          newteacherpass = hash;

          console.log(teacherpass);
          console.log(newteacherpass);
          Teacherlogin.findOne({ resetPasswordToken: req.params.token, resetPasswordExpires: { $gt: Date.now() } }, function (err, user) {
            if (!user) {
              req.flash('error', 'Password reset token is invalid or has expired.');
              return res.redirect('resetpassword');
            }

            user.password = newteacherpass;
            user.resetPasswordToken = undefined;
            user.resetPasswordExpires = undefined;

            user.save(function (err) {
              // req.logIn(user, function(err) {
              console.log(user);
              done(err, user);
              // });
            });
          });
        });
      });

    },
    function (user, done) {
      var smtpTransport = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: 'enabilityfoundation24@gmail.com',
          pass: 'meplkiumreqbnwye',
          secure: true
        }
      });
      var mailOptions = {
        to: user.username,
        from: 'enabilityfoundation24@gmail.com',
        subject: 'KaviPLUS Your password has been changed',
        text: 'Hello,\n\n' +
          'This is a confirmation that the password for your account ' + user.username + ' has just been changed.\n'
      };
      smtpTransport.sendMail(mailOptions, function (err) {
        req.flash('success', 'Success! Your password has been changed.');
        done(err);
      });
    }
  ], function (err) {
    res.redirect('/');
  });
});

router.post('/back_password', function (req, res, next) {
  res.redirect('/');

});

router.post('/teacherbiodata', function (req, res, next) {
  console.log(req.body.teachername);
  var teachername = req.body.teachername;
  var teacheremail = req.body.teacheremail;
  var teacherpassword = req.body.teacherpassword;
  var teacherpassword2 = req.body.teacherpassword2;
  var teacherschool = req.body.teacherschool;


  // req.checkBody('teachername','Name field is required').notEmpty();
  // req.checkBody('teacheremail','Email field is required').notEmpty();
  req.checkBody('teacherpassword', 'Password field is required').notEmpty();
  req.checkBody('teacherpassword2', 'Passwords do not match').equals(req.body.teacherpassword);
  // req.checkBody('teacherschool','School field is required').notEmpty();


  var errors = req.validationErrors();

  if (errors) {
    res.render('teachersignup', {
      errors: errors
    });
  }
  else {


    MongoClient.connect(url, function (err, db) {
      if (err) throw err;
      var dbo = db.db("KaviPLUS");

      myquery = { username: teacheremail };
      dbo.collection("teacherlogins").find(myquery).toArray(function (err, result) {
        if (result != "") {
          console.log("Already Exists");
          req.flash('error', 'Choose different email, Already Exist');
          //next();
          res.render('teachersignup');
          db.close();
        } else {
          var newTeacherlogin = new Teacherlogin({
            name: teachername,
            username: teacheremail,
            password: teacherpassword,
            school: teacherschool
          });

          Teacherlogin.createTeacherlogin(newTeacherlogin, function (err, user) {
            if (err) throw err;

            var token = new Token({ _userId: user._id, token: crypto.randomBytes(16).toString('hex') });

            // Save the verification token
            token.save(function (err) {
              if (err) { return res.status(500).send({ msg: err.message }); }

              // Send the email
              var smtpTransport = nodemailer.createTransport({
                service: 'gmail',
                auth: {
                  user: 'enabilityfoundation24@gmail.com',
                  pass: 'meplkiumreqbnwye',
                  secure: true
                }
              });
              process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";

              var mailOptions = {
                to: user.username,
                from: 'enabilityfoundation24@gmail.com',
                subject: 'KaviPLUS validation link',
                text: 'Hello,\n\n' + 'Please verify your account by clicking the link: \nhttp:\/\/' + req.headers.host + '/teachers/verify/' + token.token + '.\n'
              };
              smtpTransport.sendMail(mailOptions, function (err) {
                if (err) {
                  console.log(err);
                }
                else {
                  req.flash('success', 'A verification email has been sent to ' + user.username + '.');
                  return res.redirect('/');
                }
                //done(err, 'done');
              });
              //req.flash('success', 'A verification email has been sent to ' + user.username + '.');
              //return res.redirect('/');
            });
            /* dbo.collection("teacherlogins").find({}).toArray(function(err, result) {
             if (err) throw err;
             //  req.flash('success', 'Successfully created Login');
                //req.flash('success', 'A verification email has been sent to ' + user.email + '.');
                
             // }
             db.close();
             });*/
          });

        }
      });
    });
  }
});

router.get('/emailverification/:token', function (req, res) {
  res.render('emailverification', {
    user: req.user
  });

});

router.post('/resendemailverification', function (req, res, next) {
  req.assert('email', 'Email is not valid').isEmail();
  req.assert('email', 'Email cannot be blank').notEmpty();
  req.sanitize('email').normalizeEmail({ remove_dots: false });

  // Check for validation errors    
  var errors = req.validationErrors();
  if (errors) return res.status(400).send(errors);

  Teacherlogin.findOne({ username: req.body.email }, function (err, user) {
    if (!user) return res.status(400).send({ msg: 'We were unable to find a user with that email.' });
    if (user.isVerified) return res.status(400).send({ msg: 'This account has already been verified. Please log in.' });

    // Create a verification token, save it, and send email
    var token = new Token({ _userId: user._id, token: crypto.randomBytes(16).toString('hex') });

    // Save the token
    token.save(function (err) {
      if (err) { return res.status(500).send({ msg: err.message }); }

      // Send the email
      var smtpTransport = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: 'enabilityfoundation24@gmail.com',
          pass: 'meplkiumreqbnwye',
          secure: true
        }
      });
      process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";

      var mailOptions = {
        to: user.username,
        from: 'enabilityfoundation24@gmail.com',
        subject: 'KaviPLUS validation link',
        text: 'Hello,\n\n' + 'Please verify your account by clicking the link: \nhttp:\/\/' + req.headers.host + '/teachers/verify/' + token.token + '.\n'
      };

      smtpTransport.sendMail(mailOptions, function (err) {
        if (err) {
          console.log(err);
        }
        else {
          req.flash('success', 'A verification email has been sent to ' + user.username + '.');
          return res.redirect('/');
        }
        //done(err,'done');

      });
      //req.flash('success', 'A verification email has been sent to ' + user.email + '.');
      //return res.redirect('/');
    });

  });
});
/**
* POST /confirmation
*/
router.get('/verify/:token', function (req, res, next) {

  // req.assert('email', 'Email is not valid').isEmail();
  // req.assert('email', 'Email cannot be blank').notEmpty();
  // req.assert('token', 'Token cannot be blank').notEmpty();
  // req.sanitize('email').normalizeEmail({ remove_dots: false });

  // Check for validation errors    
  // var errors = req.validationErrors();
  // if (errors) return res.status(400).send(errors);

  // Find a matching token
  Token.findOne({ token: req.params.token }, function (err, token) {
    console.log(token);

    if (!token) return res.status(400).send({ type: 'not-verified', msg: 'We were unable to find a valid token. Your token my have expired.' });

    // If we found a token, find a matching user
    Teacherlogin.findOne({ _id: token._userId }, function (err, user) {
      if (!user) return res.status(400).send({ msg: 'We were unable to find a user for this token.' });
      if (user.isVerified) return res.status(400).send({ type: 'already-verified', msg: 'This user has already been verified.' });

      // Verify and save the user
      user.isVerified = true;
      user.save(function (err) {
        if (err) { return res.status(500).send({ msg: err.message }); }
        //res.status(200).send("The account has been verified. Please log in.");
        req.flash('success', 'Your Account has been Verified. Please Login');
        return res.redirect('/');
      });
    });

  });
});

router.post('/login',
  passport1.authenticate('basic', { failureRedirect: '/', failureFlash: 'Invalid username or password' }),
  function (req, res) {
    //console.log(teacherlogin);
    if (req.session.teachersessiondata) {
      req.session.teachersessiondata = null;
      console.log("am destroyed");

    }

    Teacherlogin.findOne({ username: req.body.username }, function (err, user) {
      if (!user) return res.status(401).send({ msg: 'The email address ' + req.body.username + ' is not associated with any account. Double-check your email address and try again.' });

      // Make sure the user has been verified
      if (!user.isVerified) {
        req.flash('error', 'Your account has not been verified.');
        res.redirect('/');
        //return res.status(401).send({ type: 'not-verified', msg: 'Your account has not been verified.' }); 
      } else {
        temp_teacherusername = req.body.username;
        console.log(temp_teacherusername);
        console.log("i logged in");
        teachersessiondata = new Teachersessiondata(req.session.teachersessiondata ? req.session.teachersessiondata : {});
        teachersessionuniqID = req.sessionID;
        //studentsessiondata.generateArray();
        teachersessiondata.add(teachersessionuniqID, temp_teacherusername, 0, null, 0, null, 0, 0, null, 0, 0, 0);
        req.session.teachersessiondata = teachersessiondata;

        console.log("after login");
        // /var cookieid = getJSessionId();

        console.log(req.sessionID);
        console.log(req.session.teachersessiondata);
        //req.flash('success', 'You are now logged in');
        res.render('signin');
      }

    });

  });


passport1.serializeUser(function (teacherlogin, done) {
  done(null, teacherlogin.id);
});

passport1.deserializeUser(function (id, done) {
  Teacherlogin.getTeacherloginById(id, function (err, teacherlogin) {
    done(err, teacherlogin);
  });
});

passport1.use('basic', new LocalStrategy1(function (username, password, done) {
  Teacherlogin.getTeacherloginByUsername(username, function (err, teacherlogin) {
    if (err) throw err;
    if (!teacherlogin) {
      return done(null, false, { message: 'Unknown User' });
    }

    Teacherlogin.comparePassword(password, teacherlogin.password, function (err, isMatch) {
      if (err) return done(err);
      if (isMatch) {
        return done(null, teacherlogin);
      } else {
        return done(null, false, { message: 'Invalid Password' });
      }
    });
  });
}));



router.post('/signin', function (req, res, next) {
  if (req.session.teachersessiondata) {
    res.render('signin');
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

router.post('/back_teachersignup', function (req, res, next) {
  res.redirect('/');
});

router.get('/logout', function (req, res) {
  if (req.session.teachersessiondata) {
    req.session.teachersessiondata = null;
    console.log("am destroyed");
    return res.redirect('/');

  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }

});


router.post('/back_student', function (req, res, next) {
  if (req.session.teachersessiondata) {
    res.render('signin');
  } else {
    req.flash('error', 'Session Expired, Please Login again');
    res.redirect('/');
  }
});

module.exports = router;
