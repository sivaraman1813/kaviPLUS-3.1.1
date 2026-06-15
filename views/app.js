var express = require('express');
var path = require('path');
var favicon = require('serve-favicon');
var logger = require('morgan');
var cookieParser = require('cookie-parser');
var bodyParser = require('body-parser');
var session = require('express-session');
var passport = require('passport');
var passport1 = require('passport');
var LocalStrategy = require('passport-local').Strategy;
var LocalStrategy2 = require('passport-local').Strategy;
var expressValidator = require('express-validator');
var multer = require('multer');
var upload = multer({ dest: './uploads' });
var flash = require('connect-flash');
var bcrypt = require('bcryptjs');
var mongo = require('mongodb');
var mongoose = require('mongoose');
var db = mongoose.connection;

var routes = require('./routes/index');
var users = require('./routes/users');
var teachers = require('./routes/teachers');
var students = require('./routes/students');
var managestudents = require('./routes/managestudents');
var managelessons = require('./routes/managelessons');
var viewlessons = require('./routes/viewlessons');
var assignlessons = require('./routes/assignlessons');
var manageexercises = require('./routes/manageexercises');
var sharelessons = require('./routes/sharelessons');
var importlessons = require('./routes/importlessons');
var quizzabled = require('./routes/quizzabled');
var quizzabledgroupB = require('./routes/quizzabledgroupB');
var quizzabledgroupC = require('./routes/quizzabledgroupC');
var quizzabledgroupD = require('./routes/quizzabledgroupD');
var app = express();
var fileUpload = require('express-fileupload');
var server = require('http').Server(express);
//const port = 3000;app.get('/', (req, res) => {        res.send('Hello World');});app.listen(port, () => console.log(`Example app listening on port ${port}!`));
const port = 80; app.listen(port, () => console.log(`Example app listening on port ${port}!`));



// view engine setup
app.set('views', [path.join(__dirname, 'views'), path.join(__dirname, 'views/teachers/'),
path.join(__dirname, 'views/teachers/managestudents/'), path.join(__dirname, 'views/teachers/managelessons/editdeletelessons/'),
path.join(__dirname, 'views/teachers/managelessons/addlessons/'), path.join(__dirname, 'views/teachers/managelessons/viewlessons/'), path.join(__dirname, 'views/teachers/galleryview/'),
path.join(__dirname, 'views/teachers/assignlessons/'), path.join(__dirname, 'views/teachers/manageexercises/'), path.join(__dirname, 'views/teachers/manageexercises/addexercises/'),
path.join(__dirname, 'views/teachers/sharelessons/'), path.join(__dirname, 'views/teachers/importlessons/'),
path.join(__dirname, 'views/teachers/signin/'), path.join(__dirname, 'views/teachers/manageexercises/editdeleteexercises/'), path.join(__dirname, 'views/quizzabled/'),
path.join(__dirname, 'views/quizzabled/groupA/'), path.join(__dirname, 'views/quizzabled/groupB/'), path.join(__dirname, 'views/quizzabled/groupD/'),
path.join(__dirname, 'views/quizzabled/groupC/'),]);
app.set('view engine', 'jade');

// uncomment after placing your favicon in /public
//app.use(favicon(path.join(__dirname, 'public', 'favicon.ico')));
app.use(logger('dev'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

// Handle Sessions
app.use(session({
  key: 'user_sid',
  secret: 'secret',
  saveUninitialized: true,
  resave: true
}));

// Passport
app.use(passport.initialize());
app.use(passport1.initialize());
app.use(passport.session());
app.use(passport1.session());

// Validator
app.use(expressValidator({
  errorFormatter: function (param, msg, value) {
    var namespace = param.split('.')
      , root = namespace.shift()
      , formParam = root;

    while (namespace.length) {
      formParam += '[' + namespace.shift() + ']';
    }
    return {
      param: formParam,
      msg: msg,
      value: value
    };
  }
}));

app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'src')));
app.use(express.static(path.join(__dirname, 'uploads')));

app.use(flash());
app.use(function (req, res, next) {
  res.locals.messages = require('express-messages')(req, res);
  next();
});



app.use('/', routes);
app.use('/users', users);
app.use('/teachers', teachers);
app.use('/teachers/managestudents', managestudents);
app.use('/teachers/managelessons', managelessons);
app.use('/teachers/assignlessons', assignlessons);
app.use('/teachers/manageexercises', manageexercises);
app.use('/teachers/sharelessons', sharelessons);
app.use('/teachers/importlessons', importlessons);
app.use('/teachers/viewlessons', viewlessons);
app.use('/students', students);
app.use('/quizzabled', quizzabled);
app.use('/quizzabled/groupA', quizzabled);
app.use('/quizzabledgroupB', quizzabledgroupB);
app.use('/quizzabled/groupB', quizzabledgroupB);
app.use('/quizzabledgroupC', quizzabledgroupC);
app.use('/quizzabled/groupC', quizzabledgroupC);
app.use('/quizzabledgroupD', quizzabledgroupD);
app.use('/quizzabled/groupD', quizzabledgroupD);


//app.post('/confirmation', userController.confirmationPost);
//app.post('/resend', userController.resendTokenPost);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  var err = new Error('Not Found');
  err.status = 404;
  req.flash('error', 'Operation Not Possible, Please Login again');
  res.redirect('/');
  //next(err);
});

/*app.use(function(req, res, next){
    res.status(404)
    req.flash('error', 'Operation Not Possible, Please Login again');
    res.redirect('/');
});*/
// error handlers

// development error handler
// will print stacktrace
if (app.get('env') === 'development') {
  app.use(function (err, req, res, next) {
    res.status(err.status || 500);
    res.render('error', {
      message: err.message,
      error: err
    });
  });
}

// production error handler
// no stacktraces leaked to user
app.use(function (err, req, res, next) {
  res.status(err.status || 500);
  res.render('error', {
    message: err.message,
    error: {}
  });
});

//app.use(fileUpload());

module.exports = app;
